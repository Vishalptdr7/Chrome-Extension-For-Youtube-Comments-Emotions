from flask import Flask, request, jsonify
from flask_cors import CORS
from emotion_detector import EmotionDetector

app = Flask(__name__)
CORS(app)
detector = EmotionDetector()

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.get_json()
    text = data.get('text', '')
    if not text:
        return jsonify({'error': 'No text provided'}), 400
    return jsonify(detector.detect_emotion(text))

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)