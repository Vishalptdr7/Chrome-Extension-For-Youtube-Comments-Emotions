// Check backend connection status
async function checkConnection() {
  const statusCard = document.getElementById("statusCard");
  const statusIndicator = document.getElementById("statusIndicator");
  const statusTitle = document.getElementById("statusTitle");
  const statusDescription = document.getElementById("statusDescription");

  try {
    const response = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "test" }),
    });

    if (response.ok) {
      statusCard.className = "status-card active";
      statusTitle.textContent = "Connected";
      statusDescription.textContent = "Backend server is running";
    } else {
      throw new Error("Server error");
    }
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
