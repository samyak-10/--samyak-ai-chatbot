
const chatForm = document.getElementById("chat-form");
const messageInput = document.getElementById("message-input");
const chatMessages = document.getElementById("chat-messages");
const sendButton = document.getElementById("send-button");
const newChatButton = document.getElementById("new-chat-button");
const typingIndicator = document.getElementById("typing-indicator");

// Current conversation ID
let conversationId = null;

// Add a message to the chat window
function addMessage(message, sender) {

    const messageElement = document.createElement("div");
    messageElement.classList.add("message");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar");
    avatar.textContent = sender === "user" ? "Y" : "S";

    const content = document.createElement("div");
    content.classList.add("message-content");

    const name = document.createElement("div");
    name.classList.add("message-name");
    name.textContent = sender === "user" ? "You" : "Samyak AI";

    const bubble = document.createElement("div");
    bubble.classList.add("message-bubble");
    bubble.textContent = message;

    content.appendChild(name);
    content.appendChild(bubble);

    messageElement.appendChild(avatar);
    messageElement.appendChild(content);

    messageElement.classList.add(
        sender === "user" ? "user-message" : "assistant-message"
    );

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send message to Spring Boot backend
async function sendMessage(message) {

    try {

        sendButton.disabled = true;
        messageInput.disabled = true;
        typingIndicator.hidden = false;

        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                conversationId: conversationId,
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to process your request."
            );
        }

        // Save conversation ID returned by backend
        conversationId = data.conversationId;

        addMessage(data.reply, "assistant");

    } catch (error) {

        console.error("Chat error:", error);

        addMessage(
            error.message || "Something went wrong. Please try again.",
            "assistant"
        );

    } finally {

        typingIndicator.hidden = true;
        sendButton.disabled = false;
        messageInput.disabled = false;
        messageInput.focus();
    }
}

// Handle message submission
chatForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const message = messageInput.value.trim();

    if (!message) {
        return;
    }

    addMessage(message, "user");

    messageInput.value = "";

    await sendMessage(message);
});

// Start a new conversation
newChatButton.addEventListener("click", function () {

    conversationId = null;

    chatMessages.innerHTML = "";

    addMessage(
        "Hello! I'm here to help you discover more about Samyak. What would you like to know?",
        "assistant"
    );

    messageInput.focus();
});
