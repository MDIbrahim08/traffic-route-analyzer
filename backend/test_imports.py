import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'
try:
    from tensorflow.keras.models import load_model
    print("load_model imported OK")
    m = load_model('lstm_model.h5')
    print("Model loaded OK")
except Exception as e:
    print(f"Error: {e}")
