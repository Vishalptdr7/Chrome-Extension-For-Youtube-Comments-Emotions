// Emotion-to-emoji and color mapping
const emotionConfig = {
  anger: { emoji: "😠", color: "#ff6b6b" },
  fear: { emoji: "😨", color: "#636e72" },
  joy: { emoji: "😊", color: "#f8e45c" },
  love: { emoji: "❤️", color: "#ff7675" },
  sadness: { emoji: "😢", color: "#74b9ff" },
  surprise: { emoji: "😲", color: "#a29bfe" },
};

// Analyze comment using Flask API
async function analyzeComment(text) {
  try {
    const response = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text.substring(0, 500) }), // limit to 500 chars
    });

    if (!response.ok) {
      console.error("API Error:", response.status);
      return null;
    }

    const data = await response.json();
    return data.top_emotion?.toLowerCase() || null;
  } catch (error) {
    console.error("Emotion analysis failed:", error);
    return null;
  }
}

// Add emotion badge
function addEmotionBadge(comment, emotion) {
  if (!emotionConfig[emotion]) emotion = null;

  const existing = comment.parentNode.querySelector(".emotion-badge");
  if (existing) existing.remove();

  const badge = document.createElement("span");
  badge.className = "emotion-badge";

  if (emotion) {
    badge.textContent = emotionConfig[emotion].emoji;
    badge.style.backgroundColor = emotionConfig[emotion].color;
    badge.title = `Emotion: ${emotion}`;
  } else {
    badge.textContent = "❓";
    badge.style.backgroundColor = "#dfe6e9";
    badge.title = `Emotion: Unknown`;
  }

  comment.parentNode.insertBefore(badge, comment.nextSibling);

  console.log(`Added badge for ${emotion}:`, badge.textContent);
}

// Process all visible comments
async function processComments() {
  const comments = document.querySelectorAll("#content-text");

  comments.forEach(async (comment) => {
    if (!comment) return;
    if (!comment.innerText.trim()) return;

    if (comment.dataset.emotionAnalyzed === "true") return;
    comment.dataset.emotionAnalyzed = "true";

    const emotion = await analyzeComment(comment.innerText.trim());
    addEmotionBadge(comment, emotion);
  });
}

// Initial scan
if (document.body) processComments();

// Handle YouTube SPA navigation
document.addEventListener("yt-navigate-finish", () => {
  setTimeout(processComments, 500);
});

// Observe dynamic comment loading
const observer = new MutationObserver(() => {
  processComments();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
