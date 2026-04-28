export const mockTrendData = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  const isWeekend = date.getDay() === 0 || date.getDay() === 6;
  return {
    date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    volume: Math.round(50000 + (Math.random() * 10000) - (isWeekend ? 15000 : 0))
  };
});

export const mockCongestionData = [
  { area: "Silk Board", volume: 85000 },
  { area: "KR Puram", volume: 72000 },
  { area: "Hebbal", volume: 68000 },
  { area: "Electronic City", volume: 65000 },
  { area: "Marathahalli", volume: 61000 },
  { area: "Whitefield", volume: 55000 },
  { area: "Koramangala", volume: 48000 },
  { area: "Indiranagar", volume: 45000 },
  { area: "MG Road", volume: 42000 },
  { area: "Bannerghatta Rd", volume: 38000 }
];

export const mockWeatherData = [
  { weather: "Clear", 'Silk Board': 82000, 'KR Puram': 68000, 'Hebbal': 65000 },
  { weather: "Rainy", 'Silk Board': 110000, 'KR Puram': 95000, 'Hebbal': 88000 },
  { weather: "Foggy", 'Silk Board': 95000, 'KR Puram': 82000, 'Hebbal': 75000 },
  { weather: "Cloudy", 'Silk Board': 85000, 'KR Puram': 71000, 'Hebbal': 67000 },
];

export const mockClusterData = Array.from({ length: 30 }, () => {
  let cluster = Math.floor(Math.random() * 3);
  let speed, volume;
  if (cluster === 0) {
    speed = Math.random() * 15 + 5; 
    volume = Math.random() * 40000 + 60000;
  } else if (cluster === 1) {
    speed = Math.random() * 20 + 20;
    volume = Math.random() * 30000 + 30000;
  } else {
    speed = Math.random() * 20 + 40;
    volume = Math.random() * 20000 + 10000;
  }
  return { speed, volume, cluster: ["Congested", "Moderate", "Free Flow"][cluster] };
});

export const mockForecastData = [
  { day: 'Day 1', predicted: 48200, average: 50000 },
  { day: 'Day 2', predicted: 51000, average: 50000 },
  { day: 'Day 3', predicted: 53400, average: 50000 },
  { day: 'Day 4', predicted: 56800, average: 50000 },
  { day: 'Day 5', predicted: 59200, average: 50000 },
  { day: 'Day 6', predicted: 61000, average: 50000 },
  { day: 'Day 7', predicted: 63500, average: 50000 },
];
