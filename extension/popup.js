// Utility: fetch with timeout (to prevent hanging)
async function fetchWithTimeout(url, options = {}, timeout = 5000) {
  return Promise.race([
    fetch(url, options),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Request timeout")), timeout)
    ),
  ]);
}

// Check backend connection status
async function checkConnection() {
  const statusCard = document.getElementById("statusCard");
  const statusTitle = document.getElementById("statusTitle");
  const statusDescription = document.getElementById("statusDescription");

  if (!statusCard || !statusTitle || !statusDescription) return; // Safety check

  try {
    const response = await fetchWithTimeout("http://localhost:5000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "connection_test" }),
    });

    if (response.ok) {
      statusCard.className = "status-card active";
      statusTitle.textContent = "Connected";
      statusDescription.textContent = "Backend server is running";
      return;
    }

    throw new Error("Server error");
  } catch (error) {
    statusCard.className = "status-card error";
    statusTitle.textContent = "Disconnected";
    statusDescription.textContent =
      "Unable to reach backend server. Please start the Flask server.";
  }
}

// Check connection when popup opens
document.addEventListener("DOMContentLoaded", () => {
  checkConnection();

  // Recheck connection every 5 seconds
  setInterval(checkConnection, 5000);
});
