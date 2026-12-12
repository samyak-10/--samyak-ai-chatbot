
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

    return bubble;
}

// Send message and receive the AI response as a stream
async function sendMessage(message) {

    let assistantBubble = null;
    let receivedResponse = false;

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

        // Handle errors returned before streaming begins
        if (!response.ok) {

            const data = await response.json();

            throw new Error(
                data.message || "Unable to process your request."
            );
        }

        // Read the conversation ID from the response header
        conversationId = response.headers.get("X-Conversation-Id");

        if (!response.body) {
            throw new Error("Your browser does not support response streaming.");
        }

        // Create one empty assistant message bubble
        assistantBubble = addMessage("", "assistant");

        // Read incoming bytes from the response
        const reader = response.body.getReader();

        // Convert incoming bytes into readable text
        const decoder = new TextDecoder("utf-8");

        // Temporarily store incomplete SSE events
        let buffer = "";

        // Process one complete SSE event
        function processEvent(eventText) {

            let eventName = "message";
            const dataLines = [];

            for (const line of eventText.split("\n")) {

                if (line.startsWith("event:")) {
                    eventName = line.substring(6).trim();
                }

                if (line.startsWith("data:")) {
                    dataLines.push(line.substring(5).replace(/^ /, ""));
                }
            }

            if (dataLines.length === 0) {
                return;
            }

            const chunk = dataLines.join("\n");

            // Handle an error event if the backend sends one
            if (eventName === "error") {
                throw new Error(chunk);
            }

            receivedResponse = true;

            // Hide the typing indicator when the first chunk arrives
            typingIndicator.hidden = true;

            // Append the new chunk to the existing message
            assistantBubble.textContent += chunk;

            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        // Continuously read the response stream
        while (true) {

            const { value, done } = await reader.read();

            if (done) {
                break;
            }

            // Decode the incoming bytes
            buffer += decoder.decode(value, { stream: true });

            // SSE events are separated by a blank line
            const events = buffer.split(/\r?\n\r?\n/);

            // Keep the incomplete event for the next read
            buffer = events.pop();

            // Process all complete events
            for (const eventText of events) {
                processEvent(eventText);
            }
        }

        // Process any remaining decoded text
        buffer += decoder.decode();

        if (buffer.trim()) {
            processEvent(buffer);
        }

        if (!receivedResponse) {
            throw new Error("The AI provider returned an empty response.");
        }

    } catch (error) {

        console.error("Chat error:", error);

        const errorMessage =
            error.message || "Something went wrong. Please try again.";

        if (assistantBubble && receivedResponse) {

            assistantBubble.textContent += "\n\n" + errorMessage;

        } else {

            addMessage(errorMessage, "assistant");
        }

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
