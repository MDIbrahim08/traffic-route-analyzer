import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Fetch from FastAPI backend
    const response = await fetch('http://127.0.0.1:8001/predict/volume', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // Pass the fields we have in body
      body: JSON.stringify({
        weather: body.weather === 'Rainy' ? 1.0 : body.weather === 'Foggy' ? 0.5 : 0.0, // example mapping
        incidents: Number(body.incidents) || 0,
        isWeekend: body.isWeekend ? 1.0 : 0.0,
      }),
    });

    if (!response.ok) {
      throw new Error(`FastAPI responded with status: ${response.status}`);
    }

    const data = await response.json();

    return NextResponse.json({ 
      predictedVolume: data.predictedVolume, 
      confidence: data.confidence 
    });
  } catch (error) {
    console.error(error);
    // Fallback to mock logic if FastAPI is down during testing
    const base = 40000;
    const body = await req.json().catch(() => ({}));
    const predictedVolume = Math.round(base + (body.incidents || 0) * 2000 + Math.random() * 5000);
    return NextResponse.json({ predictedVolume, confidence: 85, error: "Using mock, backend unreachable" });
  }
}
