import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Generate dates
    const dates = [];
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push(d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    }

    // Pass a dummy sequence to LSTM, or recent historical data
    const sequence = [45000, 46000, 47000, 48000, 49000, 50000, 51000];
    
    const response = await fetch('http://127.0.0.1:8001/predict/forecast', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sequence }),
    });

    if (!response.ok) {
      throw new Error(`FastAPI responded with status: ${response.status}`);
    }

    const data = await response.json();

    // LSTM might return a sequence or just next steps. 
    // If it returns a flat array of numbers, use it. If it returns 1 value, repeat or extrapolate it.
    let forecast = data.forecast;
    if (forecast.length < 7) {
        // Mocking the remaining 7 days if the model only predicts 1 day
        const base = forecast[0] || 50000;
        forecast = [base, base*1.02, base*1.05, base*1.01, base*0.9, base*0.8, base*1.1].map(Math.round);
    }

    return NextResponse.json({ forecast: forecast.slice(0, 7), dates });
  } catch (error) {
    console.error(error);
    // Fallback to mock
    const mockForecast = [48200, 51000, 53400, 56800, 59200, 61000, 63500];
    const dates = [];
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push(d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    }
    return NextResponse.json({ forecast: mockForecast, dates, error: "Using mock, backend unreachable" });
  }
}
