
// =================================
// GWEN AI - LOCAL CHAT DEMO
// =================================

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userMessage");
const sendButton = document.getElementById("sendMessage");

function addMessage(message, type) {

    const bubble = document.createElement("div");

    bubble.className =
        type === "user" ? "user-message" : "bot-message";

    bubble.textContent = message;

    chatBox.appendChild(bubble);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function getAIResponse(message) {

    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to Gwen's Universe! 🌌";
    }

    if (text.includes("your name")) {
        return "I'm gen I AI, a personal assistant demo created for Gwen's Universe! 🤖";
    }

    if (text.includes("gwen")) {
        return "Gwen is the creator of this digital universe. She loves coding, programming, and technology! 💜";
    }

    if (text.includes("dream")) {
        return "Gwen dreams of becoming a skilled programmer and creating her own artificial intelligence. 🚀";
    }

    if (text.includes("coding") || text.includes("programming")) {
        return "Coding is a way to turn ideas into reality. Keep practicing HTML, CSS, and JavaScript! 💻";
    }

    if (text.includes("help")) {
        return "Of course! You can ask me about Gwen, her dreams, coding, or this website. ✨";
    }

    if (text.includes("thank")) {
        return "You're welcome! Keep shining like a star! ⭐";
    }

    if (text.includes("bye")) {
        return "Goodbye! Thank you for visiting Gwen's Universe! 🌙";
    }

    return "That's an interesting question! I'm still learning. Try asking me about Gwen, coding, or her dreams. 💜";
}

function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user");

    userInput.value = "";

    setTimeout(function() {

        const response = getAIResponse(message);

        addMessage(response, "bot");

    }, 500);
}

sendButton.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
