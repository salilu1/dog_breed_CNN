# Dog Breed Classification Using Deep Learning

An end-to-end AI-powered dog breed classification application built with TensorFlow, MobileNetV2, FastAPI, and Next.js. The application allows users to upload a dog image and receive the predicted breed, confidence score, and top three predictions across 120 dog breeds.

## Live Demo

- **Web Application:** https://dog-breed-classifier-omega.vercel.app/
- **Backend API:** https://dog-breed-cnn.onrender.com/
- **API Documentation:** https://dog-breed-cnn.onrender.com/docs

## Project Overview

This project uses deep learning and transfer learning to identify dog breeds from images.

A fine-tuned MobileNetV2 model performs image classification. The model is served through a FastAPI backend, while a Next.js frontend provides an interactive interface for uploading images and viewing predictions.

The application supports classification across 120 different dog breeds.
## Application Screenshots

### Home Page
![Dog Breed Classifier Home Page](screenshots/home.png)

### Prediction Result
![Dog Breed Prediction Result](screenshots/prediction-result.png)

### Top 3 Predictions
![Top 3 Dog Breed Predictions](screenshots/top-predictions.png)

## Features

- Upload JPG and PNG dog images.
- Preview images before classification.
- Predict dog breeds using a fine-tuned MobileNetV2 model.
- Display the predicted breed and confidence score.
- Show the top three breed predictions.
- Loading indicators during prediction.
- Error handling for unsupported images and API failures.
- Clear and reset uploaded images.
- Responsive web interface.
- Publicly deployed frontend and backend.

## Technology Stack

### Machine Learning
- Python
- TensorFlow / Keras
- MobileNetV2
- NumPy
- Pandas
- Pillow

### Backend
- FastAPI
- Uvicorn
- Python

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting
- GitHub – Source code and version control

## Machine Learning Model

### Dataset

The project uses the Kaggle Dog Breed Identification dataset.

- 120 dog breeds
- 10,222 labeled training images
- Stratified training and validation split
- 8,177 training images
- 2,045 validation images

### Model Development

The model development process included:

1. Dataset exploration and visualization.
2. Image preprocessing and resizing.
3. Development of baseline CNN architectures.
4. Transfer learning using MobileNetV2.
5. Fine-tuning the pretrained model.
6. Model evaluation using classification metrics and a confusion matrix.

### Model Configuration

| Parameter | Value |
|---|---|
| Architecture | MobileNetV2 |
| Input image size | 128 × 128 |
| Input channels | 3 (RGB) |
| Number of classes | 120 |
| Learning approach | Transfer learning and fine-tuning |
| Model format | Keras (.keras) |

### Model Performance

The final saved fine-tuned model achieved the following validation results:

| Metric | Score |
|---|---:|
| Accuracy | 73.20% |
| Macro Precision | 73.60% |
| Macro Recall | 72.78% |
| Macro F1-score | 72.61% |

These results were obtained on the held-out validation dataset.

## Application Architecture

The application follows a frontend-backend architecture.

1. The user uploads a dog image through the Next.js interface.
2. The frontend sends the image to the FastAPI prediction endpoint.
3. FastAPI preprocesses the image and passes it to the trained MobileNetV2 model.
4. The model generates class probabilities for 120 dog breeds.
5. FastAPI returns the top three predictions and confidence scores.
6. The frontend displays the prediction results.

```text
                  User
                   |
                   v
          Next.js Frontend
             (Vercel)
                   |
             Image Upload
                   |
                   v
           FastAPI Backend
              (Render)
                   |
          Image Preprocessing
                   |
                   v
          Fine-tuned MobileNetV2
                   |
          Classification Results
                   |
                   v
          Top 3 Predictions
                   |
                   v
           Next.js Frontend
                   |
                   v
             User Results
```

## Project Structure

```text
dog_breed_CNN/
│
├── backend/
│   ├── main.py
│   └── models/
│       └── mobilenetv2_dog_breed_finetuned.keras
│
├── data/
│   └── dog-breed-identification/
│       ├── labels.csv
│       ├── train/
│       ├── test/
│       └── sample_submission.csv
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── 01_dataset_exploration.ipynb
├── 02_transfer_learning_mobilenetv2.ipynb
├── requirements.txt
└── README.md
```

## Run Locally

### Prerequisites

- Python
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/salilu1/dog_breed_CNN.git
cd dog_breed_CNN
```

### 2. Set up the Python backend

Create and activate a virtual environment:

```bash
python -m venv .venv
```

On Windows:

```bash
.venv\Scripts\activate
```

On Linux/macOS:

```bash
source .venv/bin/activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server from the project root:

```bash
python -m uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

Backend URL:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

### 3. Set up the Next.js frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env.local` file inside the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

## API Reference

### Health Check

**Endpoint:** `GET /`

Returns API status and model information.

### Predict Dog Breed

**Endpoint:** `POST /predict`

Accepts an image file using multipart form data.

**Supported formats:** JPG and PNG.

Example response:

```json
{
  "predicted_breed": "german_shepherd",
  "confidence": 99.14,
  "top_predictions": [
    {
      "breed": "german_shepherd",
      "confidence": 99.14
    },
    {
      "breed": "airedale",
      "confidence": 0.72
    },
    {
      "breed": "malinois",
      "confidence": 0.11
    }
  ]
}
```

## Limitations

- The model's predictions are based on its training data and learned visual patterns.
- Similar-looking dog breeds may occasionally be confused.
- Confidence scores represent model output probabilities and should not be interpreted as guaranteed correctness.
- The free backend hosting service may sleep after inactivity, causing the first request to take longer.

## Future Improvements

- Improve classification performance through additional fine-tuning and experimentation.
- Add more detailed breed information.
- Improve prediction explainability using visualization techniques.
- Optimize inference performance.
- Add automated model evaluation and testing.

## Author

**Saleamlak Takele Mandefro**

- GitHub: https://github.com/salilu1

---

If you find this project useful, feel free to explore the repository and try the live application.