from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import joblib
import numpy as np
from tensorflow.keras.models import load_model
import os
import warnings

warnings.filterwarnings('ignore')

app = FastAPI(title="Traffic AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for models
rf_regressor = None
scaler = None
ann_classifier = None
lstm_model = None

@app.on_event("startup")
def load_models():
    global rf_regressor, scaler, ann_classifier, lstm_model
    base_dir = os.path.dirname(os.path.abspath(__file__))
    
    try:
        rf_regressor = joblib.load(os.path.join(base_dir, 'rf_regressor.pkl'))
        print("Loaded RF Regressor successfully")
    except Exception as e:
        print(f"Failed to load RF Regressor: {e}")

    try:
        scaler = joblib.load(os.path.join(base_dir, 'scaler.pkl'))
        print("Loaded Scaler successfully")
    except Exception as e:
        print(f"Failed to load Scaler: {e}")

    try:
        ann_classifier = load_model(os.path.join(base_dir, 'ann_classifier.h5'))
        print("Loaded ANN Classifier successfully")
    except Exception as e:
        print(f"Failed to load ANN Classifier: {e}")

    try:
        lstm_model = load_model(os.path.join(base_dir, 'lstm_model.h5'))
        print("Loaded LSTM Model successfully")
    except Exception as e:
        print(f"Failed to load LSTM Model: {e}")

class PredictVolumeRequest(BaseModel):
    # Depending on the RF model, you might need specific features. Adjust as needed.
    weather: float = 0.0
    incidents: float = 0.0
    isWeekend: float = 0.0
    # Or just pass an array of features:
    features: List[float] = None

class PredictCategoryRequest(BaseModel):
    volume: float

class ForecastRequest(BaseModel):
    sequence: List[float]

@app.get("/")
def read_root():
    return {"status": "Backend is running"}

@app.post("/predict/volume")
def predict_volume(req: PredictVolumeRequest):
    if rf_regressor is None:
        raise HTTPException(status_code=500, detail="RF Regressor not loaded")
    try:
        # If the frontend passes a raw features array:
        if req.features is not None:
            data = np.array([req.features])
        else:
            # Fallback if the frontend sends specific fields
            data = np.array([[req.weather, req.incidents, req.isWeekend]])
            
        prediction = rf_regressor.predict(data)[0]
        return {"predictedVolume": float(prediction), "confidence": 85.0} # Mocked confidence
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/predict/category")
def predict_category(req: PredictCategoryRequest):
    if ann_classifier is None or scaler is None:
        raise HTTPException(status_code=500, detail="ANN or Scaler not loaded")
    try:
        # Scale the volume
        scaled_vol = scaler.transform([[req.volume]])
        
        # Predict class probabilities
        pred = ann_classifier.predict(scaled_vol)
        class_idx = np.argmax(pred[0])
        confidence = float(np.max(pred[0])) * 100
        
        # Adjust these categories based on your actual ANN classes
        categories = ["Low Traffic", "Medium Traffic", "High Traffic"]
        category = categories[class_idx] if class_idx < len(categories) else str(class_idx)
        
        return {"category": category, "confidence": confidence}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/predict/forecast")
def predict_forecast(req: ForecastRequest):
    if lstm_model is None:
        raise HTTPException(status_code=500, detail="LSTM model not loaded")
    try:
        # Assume LSTM expects shape (1, sequence_length, features)
        data = np.array([req.sequence]).reshape(1, len(req.sequence), 1)
        pred = lstm_model.predict(data)[0]
        
        return {"forecast": pred.tolist()}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
