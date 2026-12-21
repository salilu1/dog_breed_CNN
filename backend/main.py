
from pathlib import Path

import numpy as np
import pandas as pd
import tensorflow as tf

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from io import BytesIO


# -----------------------------
# 1. Paths and configuration
# -----------------------------

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "models" / "mobilenetv2_dog_breed_finetuned.keras"

LABELS_PATH = (
    BASE_DIR.parent
    / "data"
    / "dog-breed-identification"
    / "labels.csv"
)

IMG_SIZE = 128


# -----------------------------
# 2. Load model and breed names
# -----------------------------

print("Loading MobileNetV2 model...")

model = tf.keras.models.load_model(MODEL_PATH)

labels_df = pd.read_csv(LABELS_PATH)

breeds = sorted(labels_df["breed"].unique())

print(f"Model loaded successfully. Total breeds: {len(breeds)}")


# -----------------------------
# 3. Initialize FastAPI
# -----------------------------

app = FastAPI(
    title="Dog Breed Classification API",
    description="Predict dog breeds using a fine-tuned MobileNetV2 model.",
    version="1.0.0"
)


# -----------------------------
# 4. Configure CORS
# -----------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://dog-breed-classifier-omega.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# 5. Health check endpoint
# -----------------------------

@app.get("/")
def home():
    return {
        "message": "Dog Breed Classification API is running",
        "model": "MobileNetV2",
        "total_breeds": len(breeds)
    }


# -----------------------------
# 6. Prediction endpoint
# -----------------------------

@app.post("/predict")
async def predict_breed(file: UploadFile = File(...)):

    if file.content_type not in ["image/jpeg", "image/png"]:
        raise HTTPException(
            status_code=400,
            detail="Only JPG and PNG images are supported."
        )

    try:
        image_bytes = await file.read()

        image = Image.open(BytesIO(image_bytes)).convert("RGB")

        image = image.resize((IMG_SIZE, IMG_SIZE))

        image_array = np.array(image, dtype=np.float32) / 255.0

        image_array = np.expand_dims(image_array, axis=0)

        # Model internally rescales [0, 1] to [-1, 1].
        predictions = model.predict(image_array, verbose=0)[0]

        top_indices = np.argsort(predictions)[-3:][::-1]

        top_predictions = [
            {
                "breed": breeds[int(index)],
                "confidence": round(float(predictions[index]) * 100, 2)
            }
            for index in top_indices
        ]

        return {
            "predicted_breed": top_predictions[0]["breed"],
            "confidence": top_predictions[0]["confidence"],
            "top_predictions": top_predictions
        }

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Image prediction failed: {str(error)}"
        )
