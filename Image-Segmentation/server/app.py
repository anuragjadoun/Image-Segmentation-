import os
import cv2
import numpy as np
import pytesseract
import base64
from flask import Flask, render_template, request, Response, redirect, url_for, jsonify
from flask_cors import CORS  # Import CORS for cross-origin support

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Allowed file extensions for upload
ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png', 'mp4', 'avi', 'mov'}

# Global variable to track webcam state
webcam_active = False

# Load the pre-trained object detection model
net = cv2.dnn.readNetFromTensorflow("dnn/frozen_inference_graph_coco.pb",
                                    "dnn/mask_rcnn_inception_v2_coco_2018_01_28.pbtxt")

# Load class names
with open("coco.names") as f:
    classNames = f.read().strip().split("\n")


# Helper function to check allowed file extensions
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


# Object detection for images
def detect_objects_image(image_path, short_dim=300):
    img = cv2.imread(image_path)
    if img is None:
        return None

    # Resize image to ensure the shortest dimension matches `short_dim`
    height, width, _ = img.shape
    if height < width:
        scale_factor = short_dim / (height / 1.5)
    else:
        scale_factor = short_dim / (width / 1.5)

    new_width = int(width * scale_factor)
    new_height = int(height * scale_factor)
    img = cv2.resize(img, (new_width, new_height))

    # Proceed with object detection
    blob = cv2.dnn.blobFromImage(img, swapRB=True)
    net.setInput(blob)

    boxes, masks = net.forward(["detection_out_final", "detection_masks"])
    detection_count = boxes.shape[2]
    
    # Store detection results
    detections = []

    # Loop through detections
    for i in range(detection_count):
        box = boxes[0, 0, i]
        class_id = int(box[1])
        score = box[2]
        if score < 0.5:
            continue

        x = int(box[3] * new_width)
        y = int(box[4] * new_height)
        x2 = int(box[5] * new_width)
        y2 = int(box[6] * new_height)
        
        # Add detection to results
        detections.append({
            'class': classNames[class_id],
            'confidence': float(round(score, 2)),
            'bbox': [x, y, x2, y2]
        })

        # Generate random color
        color = np.random.randint(0, 255, 3, dtype='uint8').tolist()
        cv2.rectangle(img, (x, y), (x2, y2), color, 2)
        cv2.putText(img, f"{classNames[class_id]} {round(score, 2)}", (x, y - 5),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)

    return img, detections


# Handwriting recognition using Tesseract OCR
def recognize_handwriting(image_path):
    img = cv2.imread(image_path)
    if img is None:
        return None, "Error: Could not read image."

    # Convert the image to grayscale
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # Preprocess for better OCR results
    gray = cv2.medianBlur(gray, 3)

    # Apply Tesseract OCR for text recognition
    text = pytesseract.image_to_string(gray, lang="eng")
    return img, text


# API Routes

# Route to serve home page
@app.route('/')
def index():
    return render_template('index.html')


# API endpoint for object detection
@app.route('/api/detect_objects', methods=['POST'])
def api_detect_objects():
    if 'image' not in request.files:
        return jsonify({'error': 'No file part'}), 400

    file = request.files['image']
    if file and allowed_file(file.filename):
        os.makedirs("uploads", exist_ok=True)
        filepath = os.path.join("uploads", file.filename)
        file.save(filepath)

        # Process the image for object detection
        processed_img, detections = detect_objects_image(filepath)
        if processed_img is None:
            return jsonify({'error': 'Could not process image'}), 400

        # Convert image to base64 for response
        _, buffer = cv2.imencode('.jpg', processed_img)
        img_str = base64.b64encode(buffer).decode('utf-8')
        
        # Return both the image and detection results
        return jsonify({
            'image': f'data:image/jpeg;base64,{img_str}',
            'detections': detections
        })

    return jsonify({'error': 'Invalid file format'}), 400


# API endpoint for handwriting recognition
@app.route('/api/recognize_handwriting', methods=['POST'])
def api_recognize_handwriting():
    if 'image' not in request.files:
        return jsonify({'error': 'No file part'}), 400

    file = request.files['image']
    if file and allowed_file(file.filename):
        os.makedirs("uploads", exist_ok=True)
        filepath = os.path.join("uploads", file.filename)
        file.save(filepath)

        # Recognize handwriting
        img, text = recognize_handwriting(filepath)
        if img is None:
            return jsonify({'error': 'Could not process handwriting'}), 400

        # Convert image to base64 for response
        _, buffer = cv2.imencode('.jpg', img)
        img_str = base64.b64encode(buffer).decode('utf-8')
        
        return jsonify({
            'image': f'data:image/jpeg;base64,{img_str}',
            'text': text
        })

    return jsonify({'error': 'Invalid file format'}), 400


# API endpoint to start webcam streaming session
@app.route('/api/start_webcam', methods=['POST'])
def api_start_webcam():
    global webcam_active
    webcam_active = True
    
    # Return URL for the webcam stream
    stream_url = url_for('webcam_feed', _external=True)
    return jsonify({
        'stream_url': stream_url,
        'status': 'active'
    })


# API endpoint to stop webcam streaming
@app.route('/api/stop_webcam', methods=['POST'])
def api_stop_webcam():
    global webcam_active
    webcam_active = False
    
    return jsonify({
        'status': 'inactive'
    })


# API endpoint to get webcam status
@app.route('/api/webcam_status', methods=['GET'])
def api_webcam_status():
    global webcam_active
    
    return jsonify({
        'active': webcam_active
    })


# API endpoint to upload and process video
@app.route('/api/upload_video', methods=['POST'])
def api_upload_video():
    if 'video' not in request.files:
        return jsonify({'error': 'No file part'}), 400

    file = request.files['video']
    if file and allowed_file(file.filename):
        os.makedirs("uploads", exist_ok=True)
        filepath = os.path.join("uploads", file.filename)
        file.save(filepath)
        
        # Return the URL to the video stream
        stream_url = url_for('video_feed', video_path=filepath, _external=True)
        return jsonify({
            'stream_url': stream_url
        })

    return jsonify({'error': 'Invalid file format'}), 400


# These routes remain unchanged for streaming
@app.route('/video_feed/<path:video_path>')
def video_feed(video_path):
    return Response(generate_video(video_path), mimetype='multipart/x-mixed-replace; boundary=frame')


@app.route('/webcam')
def webcam_feed():
    return Response(generate_webcam(), mimetype='multipart/x-mixed-replace; boundary=frame')


# Generate frames functions (updated to check active status)
def generate_webcam():
    global webcam_active
    cap = cv2.VideoCapture(0)

    if not cap.isOpened():
        raise RuntimeError("Could not open webcam.")

    try:
        while True:
            # Check if webcam is still active
            if not webcam_active:
                # Release the webcam when not active
                cap.release()
                
                # Create a blank frame when webcam is off
                frame = np.zeros((480, 640, 3), dtype=np.uint8)
                cv2.putText(frame, "Webcam is OFF", (220, 240), 
                            cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
                
                # Encode the frame as JPEG
                _, buffer = cv2.imencode('.jpg', frame)
                
                # Yield the frame in the required format
                yield (b'--frame\r\n'
                       b'Content-Type: image/jpeg\r\n\r\n' + buffer.tobytes() + b'\r\n')
                
                # Sleep to reduce resource usage while webcam is off
                import time
                time.sleep(0.5)
                
                # Check if webcam is turned back on
                if webcam_active:
                    # Reopen the webcam if it's been turned back on
                    cap = cv2.VideoCapture(0)
                    if not cap.isOpened():
                        raise RuntimeError("Could not reopen webcam.")
                
                continue
            
            success, frame = cap.read()
            if not success:
                break

            # Perform object detection on the frame
            height, width, _ = frame.shape
            blob = cv2.dnn.blobFromImage(frame, swapRB=True)
            net.setInput(blob)

            boxes, masks = net.forward(["detection_out_final", "detection_masks"])
            detection_count = boxes.shape[2]

            # Loop through detections
            for i in range(detection_count):
                box = boxes[0, 0, i]
                class_id = int(box[1])
                score = box[2]
                if score < 0.5:
                    continue

                x = int(box[3] * width)
                y = int(box[4] * height)
                x2 = int(box[5] * width)
                y2 = int(box[6] * height)

                # Draw the bounding box
                color = np.random.randint(0, 255, 3, dtype='uint8').tolist()
                cv2.rectangle(frame, (x, y), (x2, y2), color, 2)
                cv2.putText(frame, f"{classNames[class_id]} {round(score, 2)}", (x, y - 5),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)

            # Encode the frame as JPEG
            _, buffer = cv2.imencode('.jpg', frame)

            # Yield the frame in the required format
            yield (b'--frame\r\n'
                   b'Content-Type: image/jpeg\r\n\r\n' + buffer.tobytes() + b'\r\n')
    finally:
        cap.release()


def generate_video(video_path):
    cap = cv2.VideoCapture(video_path)

    if not cap.isOpened():
        raise RuntimeError(f"Could not open video: {video_path}")

    while True:
        success, frame = cap.read()
        if not success:
            break

        # Perform object detection on the frame
        height, width, _ = frame.shape
        blob = cv2.dnn.blobFromImage(frame, swapRB=True)
        net.setInput(blob)

        boxes, masks = net.forward(["detection_out_final", "detection_masks"])
        detection_count = boxes.shape[2]

        # Loop through detections
        for i in range(detection_count):
            box = boxes[0, 0, i]
            class_id = int(box[1])
            score = box[2]
            if score < 0.5:
                continue

            x = int(box[3] * width)
            y = int(box[4] * height)
            x2 = int(box[5] * width)
            y2 = int(box[6] * height)

            # Draw the bounding box
            color = np.random.randint(0, 255, 3, dtype='uint8').tolist()
            cv2.rectangle(frame, (x, y), (x2, y2), color, 2)
            cv2.putText(frame, f"{classNames[class_id]} {round(score, 2)}", (x, y - 5),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)

        # Encode the frame as JPEG
        _, buffer = cv2.imencode('.jpg', frame)

        # Yield the frame in the required format
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + buffer.tobytes() + b'\r\n')

    cap.release()


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)