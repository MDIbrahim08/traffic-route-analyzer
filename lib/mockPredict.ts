// 🔌 MODEL INTEGRATION: replace this with actual model call
// TODO: Replace with actual API call to rf_regressor.pkl via FastAPI
export function mockPredictVolume(inputs: any): { predictedVolume: number; confidence: number } {
  const base = 40000;
  const weatherMultiplier = inputs.weather === 'Rainy' ? 1.3 : inputs.weather === 'Foggy' ? 1.15 : 1.0;
  const incidentAdd = inputs.incidents * 2000;
  const weekendReduction = inputs.isWeekend ? 0.7 : 1.0;
  
  const predictedVolume = Math.round(base * weatherMultiplier * weekendReduction + incidentAdd + Math.random() * 5000);
  const confidence = Math.round(80 + Math.random() * 15); // mock confidence 80-95%
  
  return { predictedVolume, confidence };
}

// 🔌 MODEL INTEGRATION: replace this with actual model call
// TODO: Replace with ANN model via ann_classifier.h5
export function mockPredictCategory(volume: number): { category: string; confidence: number } {
  let category = '';
  if (volume < 30000) category = 'Low Traffic';
  else if (volume < 70000) category = 'Medium Traffic';
  else category = 'High Traffic';
  
  const confidence = Math.round(60 + Math.random() * 35); // mock confidence 60-95%
  return { category, confidence };
}
