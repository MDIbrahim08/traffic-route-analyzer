import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // First figure out volume using the FastAPI backend
    const volumeResp = await fetch('http://127.0.0.1:8001/predict/volume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        weather: body.weather === 'Rainy' ? 1.0 : body.weather === 'Foggy' ? 0.5 : 0.0,
        incidents: Number(body.incidents) || 0,
        isWeekend: body.isWeekend ? 1.0 : 0.0,
      }),
    });
    
    let predictedVolume = 50000;
    if (volumeResp.ok) {
      const volData = await volumeResp.json();
      predictedVolume = volData.predictedVolume;
    }

    // Now fetch category using predicted volume
    const catResp = await fetch('http://127.0.0.1:8001/predict/category', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ volume: predictedVolume }),
    });

    if (!catResp.ok) {
      throw new Error(`FastAPI responded with status: ${catResp.status}`);
    }

    const data = await catResp.json();

    return NextResponse.json({ 
      category: data.category, 
      confidence: data.confidence 
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ category: "Medium Traffic", confidence: 75, error: "Using mock, backend unreachable" });
  }
}
