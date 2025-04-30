// Emotion-to-emoji and color mapping
// When processing the API response:
// const topEmotion = data.top_emotion.toLowerCase();
const emotionConfig = {
    'anger': '😠',
    'fear': '😨',
    'joy': '😊',
    'love': '❤️',
    'sadness': '😢',
    'surprise': '😲'
};
// Analyze comment using Flask API with BERT model
async function analyzeComment(text) {
  try {
      const response = await fetch('http://localhost:5000/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: text.substring(0, 500) })  // limit to 500 chars
      });
      const data = await response.json();
      return data.top_emotion?.toLowerCase();
  } catch (error) {
      console.error('Emotion analysis failed:', error);
      return null;
  }
}

function addEmotionBadge(comment, emotion) {
  const emojiMap = {
      'anger': '😠', 
      'fear': '😨',
      'joy': '😊',
      'love': '❤️',
      'sadness': '😢',
      'surprise': '😲'
  };
  
  const existing = comment.parentNode.querySelector('.emotion-badge');
  if (existing) existing.remove();

  const badge = document.createElement('span');
  badge.className = 'emotion-badge';
  badge.textContent = emojiMap[emotion] || '❓';
  badge.title = `Emotion: ${emotion}`;
  
  // Apply color coding
  const colorMap = {
      'anger': '#ff6b6b',
      'fear': '#636e72',
      'joy': '#f8e45c',
      'love': '#ff7675',
      'sadness': '#74b9ff',
      'surprise': '#a29bfe'
  };
  badge.style.backgroundColor = colorMap[emotion] || '#dfe6e9';
  
  comment.parentNode.insertBefore(badge, comment.nextSibling);
  
  // Debug output
  console.log(`Added badge for ${emotion}:`, badge.textContent);
}

// Process all visible comments
function processComments() {
  const comments = document.querySelectorAll('#content-text, ytd-comment-thread-renderer #content-text');

  comments.forEach(async (comment) => {
      if (comment.dataset.emotionAnalyzed) return;
      comment.dataset.emotionAnalyzed = 'true';

      const emotion = await analyzeComment(comment.innerText.trim());
      if (emotion) {
          addEmotionBadge(comment, emotion);
      }
  });
}

// Initial run
if (document.body) processComments();

// Trigger on YouTube navigation (single-page app behavior)
document.addEventListener('yt-navigate-finish', processComments);

// Observe dynamically added comments
new MutationObserver(processComments).observe(document.body, {
  childList: true,
  subtree: true
});
