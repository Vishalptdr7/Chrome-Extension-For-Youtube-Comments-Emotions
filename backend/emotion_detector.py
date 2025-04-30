from transformers import pipeline
import warnings
from functools import lru_cache

warnings.filterwarnings("ignore")

class EmotionDetector:
    def __init__(self):
        self.model = pipeline(
            "text-classification",
            model="bhadresh-savani/bert-base-uncased-emotion",
            device=-1,  # CPU
            return_all_scores=True  # This model uses different output format
        )

    @lru_cache(maxsize=500)
    def detect_emotion(self, text):
        try:
            results = self.model(text[:512])[0]  # Get first (and only) result
            # The model returns all scores in a single list
            top_emotion = max(results, key=lambda x: x['score'])
            return {
                'top_emotion': top_emotion['label'],
                'all_emotions': results
            }
        except Exception as e:
            return {'error': str(e)}