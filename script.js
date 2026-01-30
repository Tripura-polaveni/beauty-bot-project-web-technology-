const chatMessages = document.getElementById("chatMessages");

function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();
  if (message === "") return;

  addMessage("user", message);
  input.value = "";
  input.focus();

  setTimeout(() => handleBotResponse(message.toLowerCase()), 500);
}

function addMessage(sender, text) {
  const msg = document.createElement("div");
  msg.className = sender;
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addButton(text, onclick) {
  const button = document.createElement("button");
  button.className = "option-btn";
  button.textContent = text;
  button.onclick = onclick;
  chatMessages.appendChild(button);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleBotResponse(input) {
  if (input.includes("hi")) {
    addMessage("bot", "Hi! What would you like help with?");
    addButton("💡 Skincare Tips", () => showSubOptions("skincare"));
    addButton("💄 Makeup Routine", () => showSubOptions("makeup"));
    addButton("📘 Skincare Guide", () => showSubOptions("guide"));
    addButton("🛍 Product Suggestion", () => showSubOptions("product"));
  } else {
    addMessage("bot", "Try saying 'hi' to start!");
  }
}

function showSubOptions(type) {
  if (type === "skincare") {
    addMessage("bot", "Choose a routine:");
    addButton("🌞 Morning Routine", () => addMessage("bot", "🌞 Morning: Cleanse, tone, moisturize, and apply sunscreen."));
    addButton("🌙 Night Routine", () => addMessage("bot", "🌙 Night: Remove makeup, double cleanse, apply serum and night cream."));
  } else if (type === "makeup") {
    addMessage("bot", "Choose a makeup look:");
    addButton("💄 Daily Look", () => addMessage("bot", "💄 Daily: BB cream, mascara, lip balm."));
    addButton("🎉 Party Look", () => addMessage("bot", "🎉 Party: Primer, foundation, bold eyeshadow, highlighter, lipstick."));
  } else if (type === "guide") {
    addMessage("bot", "Choose skin type:");
    addButton("🛢 Oily Skin", () => addMessage("bot", "🛢 Oily: Foaming cleanser, salicylic acid toner, oil-free moisturizer."));
    addButton("💧 Dry Skin", () => addMessage("bot", "💧 Dry: Hydrating cleanser, hyaluronic acid serum, rich moisturizer."));
  } else if (type === "product") {
    addMessage("bot", "Choose your budget:");
    addButton("💸 Budget-Friendly", () => addMessage("bot", "💸 Try: Pond's Gel Moisturizer, Himalaya Face Wash, Lakmé Sunscreen."));
    addButton("💎 Premium Products", () => addMessage("bot", "💎 Try: Clinique Moisture Surge, The Ordinary Niacinamide, Laneige Lip Mask."));
  }
}

document.getElementById("userInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});
