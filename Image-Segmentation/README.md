
# 🧠 Image Segmentation – Flask + React App

This is a full-stack AI-based web application built with **Flask (backend)** and **React (frontend)**. It enables users to:
- Detect objects in **images**, **videos**, and **real-time webcam streams**
- Perform **handwriting recognition** using Tesseract OCR

---

## 📸 Features

### 🔍 Object Detection
- Detect multiple objects in uploaded **images**
- Stream and detect objects from **uploaded videos**
- Real-time object detection from **webcam**

### ✍️ Handwriting Recognition
- Upload handwritten images and extract text using **Tesseract OCR**

### 🧠 Model Info
- Uses **Mask R-CNN** with COCO-trained weights (`frozen_inference_graph_coco.pb`)
- Detects over **90+ COCO classes** (e.g. person, car, bottle)

---

## 🛠 Tech Stack

| Layer     | Technologies                          |
|-----------|----------------------------------------|
| Frontend  | React.js, Tailwind CSS, React Router   |
| Backend   | Flask, OpenCV, PyTesseract             |
| AI Models | TensorFlow Mask R-CNN COCO Model       |
| Utilities | Flask-CORS, Base64, Numpy, CV2         |

---

## 📂 Project Structure

```
project-root/
│
├── server/
│   ├── app.py                       # Flask backend with APIs
│   ├── dnn/                         # Pre-trained Mask R-CNN model files
│   ├── coco.names                  # COCO classes
│   └── uploads/                    # Temp uploaded files
│
├── client/
│   ├── src/
│   │   ├── components/             # React Components
│   │   ├── App.jsx                 # Routes setup
│   │   └── index.js
│
├── README.md
└── requirements.txt
```

---

## 🚀 Getting Started

### 📌 Prerequisites

- Python 3.8+
- Node.js & npm
- pip (Python package installer)
- Tesseract OCR installed (for handwriting recognition)

### 🧠 Model Files

Download these files and place them in the `dnn/` directory:

- [`frozen_inference_graph_coco.pb`](http://download.tensorflow.org/models/object_detection/mask_rcnn_inception_v2_coco_2018_01_28.tar.gz)
- [`mask_rcnn_inception_v2_coco_2018_01_28.pbtxt`](https://github.com/opencv/opencv_extra/blob/master/testdata/dnn/mask_rcnn_inception_v2_coco_2018_01_28.pbtxt)

---

## ⚙️ Backend Setup (Flask)

```bash
cd backend
pip install -r requirements.txt
python app.py
```

> The backend will run on `http://localhost:5000`

---

## 💻 Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

> The frontend will run on `http://localhost:3000`

---

## 🖼️ API Endpoints

| Route                        | Method | Description                         |
|-----------------------------|--------|-------------------------------------|
| `/api/detect_objects`       | POST   | Detect objects from an image file   |
| `/api/recognize_handwriting`| POST   | Extract handwritten text from image |
| `/api/start_webcam`         | POST   | Start webcam streaming              |
| `/api/stop_webcam`          | POST   | Stop webcam streaming               |
| `/api/upload_video`         | POST   | Upload and process video            |
| `/api/webcam_status`        | GET    | Check webcam stream status          |

---

## 📦 Dependencies

```text
Flask
flask-cors
numpy
opencv-python
pytesseract
```

Install Tesseract:
```bash
# Ubuntu
sudo apt install tesseract-ocr

# Windows
Download installer: https://github.com/tesseract-ocr/tesseract
```

---

## 🙌 Credits

- [COCO Dataset](https://cocodataset.org/)
- [Mask R-CNN TensorFlow](https://github.com/matterport/Mask_RCNN)
- [OpenCV DNN Module](https://docs.opencv.org/4.x/d6/d0f/group__dnn.html)

---

## 📜 License

This project is open-source and free to use for learning, educational, and demo purposes.
