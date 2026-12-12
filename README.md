# Samyak AI – Beyond Resume

### Discover the Person Behind the CV

**Samyak AI** is an AI-powered conversational portfolio that allows visitors to explore Samyak Mahadeo Kamble's background through natural conversation.

Instead of simply reading a traditional resume, visitors can ask questions about his education, technical skills, projects, and career interests and receive AI-generated responses through an interactive chat interface.

Built using **Java, Spring Boot, Spring AI, and OpenRouter**, the application combines backend development and AI integration to create a more interactive way of presenting a professional profile.

> **Note:** Samyak AI is an AI-powered representation of Samyak, not Samyak himself.

---

## 1. Project Overview

IMAGE : project-overview
![Project Overview](doc/images/01-project-overview.png)

Traditional resumes present professional information in a static format. Visitors can read the available details, but exploring further information or asking follow-up questions is not always convenient.

Samyak AI addresses this limitation by introducing a conversational approach to a personal portfolio.

A visitor can ask a question through the web interface. The application processes it through a Spring Boot backend, communicates with an AI model using Spring AI and OpenRouter, and displays the generated response.

The application also maintains conversation history, allowing visitors to ask follow-up questions without losing the context of their current conversation.

**The main idea:** Go beyond reading a resume and discover the person behind it through conversation.

## 2. Key Features

- **AI-Powered Conversations:** Ask questions about Samyak's education, skills, projects, and career interests using natural language.
- **Personalized AI Responses:** A custom system prompt guides the AI to respond as an AI representation of Samyak.
- **Conversation Memory:** Maintains previous messages so the AI can respond to follow-up questions with context.
- **Conversation Isolation:** Uses unique conversation IDs to keep separate conversations independent.
- **New Chat:** Allows visitors to start a fresh conversation.
- **Real-Time AI Response Streaming:** Uses Server-Sent Events (SSE) to deliver AI-generated responses progressively, improving the user's experience by displaying text as it arrives.
- **Automatic Memory Cleanup:** Removes conversations that have been inactive for 30 minutes.
- **Input Validation:** Rejects empty messages and messages exceeding 2,000 characters.
- **Centralized Exception Handling:** Provides structured error responses for validation, unexpected errors, and AI provider failures.
- **Responsive Chat Interface:** Provides a clean interface for desktop and mobile users.

## 3. Technology Stack

The application uses Java and Spring Boot for backend development, Spring AI for AI integration, and standard web technologies for the frontend.

| Technology | Purpose |
|---|---|
| Java 21 | Core backend programming language |
| Spring Boot | Building the backend application and REST APIs |
| Spring AI | Integrating the AI model with the Java application |
| OpenRouter | Providing access to the selected AI model |
| Maven | Dependency management and project build |
| Lombok | Reducing boilerplate code in Java classes |
| HTML5 | Structuring the chat interface |
| CSS3 | Styling and responsive layout |
| JavaScript | Handling user interactions and backend API communication |
| Postman | Testing REST API endpoints |
| Git & GitHub | Version control and source code hosting |

### Development Environment

- **IDE:** IntelliJ IDEA
- **Build Tool:** Maven Wrapper
- **API Testing:** Postman
- **Runtime:** Java 21

## 4. System Architecture
IMAGE: system-architecture
![System Architecture](doc/images/02-system-architecture.png)

Samyak AI follows a layered architecture in which the frontend, backend, AI integration, and conversation memory work together to process user requests.

The frontend communicates with the Spring Boot backend through REST APIs. The backend manages chat requests, retrieves conversation history, and uses Spring AI to communicate with the AI model through OpenRouter.

### Main Components

| Component | Responsibility |
|---|---|
| Frontend | Accepts user messages and displays AI responses. |
| ChatController | Receives and validates chat API requests. |
| ChatService | Coordinates the chat processing logic. |
| SamyakSystemPrompt | Provides instructions and profile information to the AI. |
| ConversationMemoryService | Stores and retrieves conversation history. |
| ChatClient | Communicates with the AI model through Spring AI. |
| OpenRouter | Provides access to the configured AI model. |
| GlobalExceptionHandler | Handles application errors and returns structured responses. |
| ConversationCleanupService | Periodically removes inactive conversations. |

### Architecture Overview

The frontend sends a message to the backend. The backend retrieves the conversation history and combines it with the system prompt before sending the request to the AI model.

The generated response is then returned to the frontend and displayed to the visitor.

Conversation memory is maintained separately for each conversation ID.

## 5. Application Workflow

IMAGE : application-workflow
![Application Workflow](doc/images/03-application-workflow.png)
The application follows a request-response workflow whenever a visitor sends a message.

### How It Works

1. **User Input:** The visitor enters a message in the chat interface.
2. **API Request:** JavaScript sends the message and conversation ID to the `/api/chat` endpoint using an HTTP POST request.
3. **Request Validation:** ChatController validates the incoming request.
4. **Conversation Identification:** ChatService uses the supplied conversation ID or generates a new UUID when starting a conversation.
5. **Retrieve History:** ConversationMemoryService retrieves the previous messages associated with that conversation.
6. **AI Request:** ChatService combines the system prompt, conversation history, and new user message, then sends them through Spring AI to OpenRouter.
7. **Generate Response:** The configured AI model processes the request and generates a response.
8. **Store Conversation:** After receiving a valid response, the application stores the user message and AI response in conversation memory.
9. **Return Response:** ChatService returns the conversation ID and AI response through ChatController.
10. **Display Response:** JavaScript displays the generated response in the chat interface.

### Conversation Continuity

The frontend stores the conversation ID returned by the backend and reuses it for subsequent messages.

This allows the backend to retrieve the correct conversation history and maintain context across multiple messages.

Clicking **New Chat** resets the conversation ID. The next message therefore starts a new conversation.

### Error Handling

If request validation fails, the application returns a `400 Bad Request` response.

If communication with the AI provider fails or the provider returns an empty response, the application returns a `502 Bad Gateway` response.

Unexpected application errors are handled centrally and returned as a `500 Internal Server Error` response.

## 6. Project Structure

The project follows a package-based structure to separate controllers, services, configuration, data transfer objects, conversation memory, and exception handling.

```text
samyak-ai/
│
├── src/
│   ├── main/
│   │   ├── java/com/samyak/samyakai/
│   │   │   │
│   │   │   ├── config/
│   │   │   │   └── AIConfig.java
│   │   │   │
│   │   │   ├── controller/
│   │   │   │   ├── ChatController.java
│   │   │   │   └── HealthController.java
│   │   │   │
│   │   │   ├── dto/
│   │   │   │   ├── request/
│   │   │   │   │   └── ChatRequest.java
│   │   │   │   └── response/
│   │   │   │       ├── ChatResponse.java
│   │   │   │       └── ApiErrorResponse.java
│   │   │   │
│   │   │   ├── exception/
│   │   │   │   ├── AiProviderException.java
│   │   │   │   └── GlobalExceptionHandler.java
│   │   │   │
│   │   │   ├── memory/
│   │   │   │   ├── Conversation.java
│   │   │   │   ├── ConversationMemoryService.java
│   │   │   │   └── ConversationCleanupService.java
│   │   │   │
│   │   │   ├── prompt/
│   │   │   │   └── SamyakSystemPrompt.java
│   │   │   │
│   │   │   ├── service/
│   │   │   │   └── ChatService.java
│   │   │   │
│   │   │   └── SamyakAiApplication.java
│   │   │
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── style.css
│   │       │   └── script.js
│   │       │
│   │       └── application.properties
│   │
│   └── test/
│       └── java/com/samyak/samyakai/
│
├── doc/
│   └── images/
│
├── .gitignore
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

### Package Responsibilities

| Package / Class | Responsibility |
|---|---|
| `config` | Configures the Spring AI ChatClient bean. |
| `controller` | Handles incoming REST API requests. |
| `dto` | Defines request and response data structures. |
| `exception` | Handles application-specific and global exceptions. |
| `memory` | Manages conversation history and inactive conversation cleanup. |
| `prompt` | Contains the personalized AI system prompt. |
| `service` | Implements the main chat processing logic. |
| `SamyakAiApplication` | Main entry point of the Spring Boot application. |
| `static` | Contains the HTML, CSS, and JavaScript frontend. |
| `application.properties` | Stores application and AI provider configuration. |

This separation keeps the application organized and makes individual components easier to maintain and modify.

## 7. AI Integration and Prompt Engineering

IMAGE : ai-integration
![AI Integration](doc/images/04-ai-integration.png)

Samyak AI uses **Spring AI** to integrate an external AI model into the Spring Boot application.

Instead of directly handling HTTP requests to an AI provider, the application uses Spring AI's `ChatClient` abstraction to communicate with the model.

### How AI Integration Works

The AI integration involves three main components:

| Component | Responsibility |
|---|---|
| Spring AI | Provides the abstraction for interacting with AI models from the Java application. |
| ChatClient | Builds and sends prompts containing system instructions, conversation history, and the current user message. |
| OpenRouter | Provides access to the configured AI model through an API. |

The application uses the OpenAI-compatible API configuration supported by Spring AI to connect to OpenRouter.

### Configuration

The AI provider settings are maintained in `application.properties`.

```properties
spring.ai.openai.base-url=https://openrouter.ai/api/v1
spring.ai.openai.api-key=${OPENROUTER_API_KEY}
spring.ai.openai.chat.options.model=nvidia/nemotron-3-ultra-550b-a55b:free
```

The API key is read from the `OPENROUTER_API_KEY` environment variable instead of being stored directly in the source code.

The model name is configurable, allowing another compatible model to be selected through application configuration.

### ChatClient Configuration

`AIConfig.java` defines a Spring-managed `ChatClient` bean.

```java
@Bean
public ChatClient chatClient(ChatClient.Builder builder) {
    return builder.build();
}
```

Spring Boot and Spring AI provide the builder through auto-configuration, while the application defines the configured ChatClient bean for use in its service layer.

### Personalized System Prompt

The class `SamyakSystemPrompt.java` contains the instructions and profile information used to guide the AI model.

The system prompt defines:

- **Role:** Respond as an AI-powered representation of Samyak.
- **Profile Information:** Use the supplied educational background, technical skills, projects, and career interests.
- **Response Behaviour:** Communicate naturally and answer in a conversational manner.
- **Accuracy Rules:** Do not invent personal information, skills, achievements, or work experience.
- **Transparency:** Clearly identify as an AI representation when asked.

The system prompt helps the model generate responses that are relevant to the purpose of the portfolio rather than behaving like a generic chatbot.

### Sending a Prompt to the AI

`ChatService.java` uses the ChatClient to send the system prompt, previous conversation messages, and the latest user message.

```java
reply = chatClient.prompt()
        .system(SamyakSystemPrompt.PROMPT)
        .messages(history)
        .user(request.getMessage())
        .call()
        .content();
```

The generated text is extracted from the AI response and returned to the application.

The application also checks for an empty response before storing the conversation messages.

### Important Note

The AI model generates responses based on the supplied prompt, conversation history, and its learned capabilities. A system prompt guides the model's behaviour but does not guarantee that every generated statement will be factually correct.

## 8. Conversation Memory Management
IMAGE: conversation-memory
![Conversation Memory](doc/images/05-conversation-memory.png)

Samyak AI maintains conversation history so visitors can ask follow-up questions without repeating information from earlier messages.

Since AI models do not automatically remember previous API requests, the application manages conversation history and sends relevant previous messages along with each new request.

### How Conversation Memory Works

The application uses two main classes:

| Class | Responsibility |
|---|---|
| `Conversation` | Represents an individual conversation and stores its messages and last activity time. |
| `ConversationMemoryService` | Creates conversations, stores messages, and retrieves conversation history. |

A unique **conversation ID** identifies each conversation.

When a visitor starts a new conversation, the backend generates a UUID if no conversation ID is provided. For subsequent messages, the frontend sends the same ID so the backend can retrieve the correct history.

### Message History Management

The application stores user and assistant messages in a conversation-specific message list.

For each new request:

1. The backend identifies the conversation using its ID.
2. Previous messages are retrieved from conversation memory.
3. The latest messages are supplied to the AI model as context.
4. After a successful AI response, the new user message and assistant response are stored.

To control memory usage, the application sends only the **10 most recent messages** to the AI model.

### Conversation Isolation

Each conversation ID is associated with its own conversation history.

For example:

- Conversation A contains its own messages.
- Conversation B contains a separate set of messages.
- Messages from one conversation are not intentionally shared with another.

This allows multiple visitors to interact with the chatbot independently.

### Automatic Memory Cleanup

The application uses `ConversationCleanupService` to remove inactive conversations automatically.

The cleanup mechanism works as follows:

- A scheduled task runs every **5 minutes**.
- Conversations inactive for more than **30 minutes** are eligible for removal.
- The cleanup service removes expired conversations from memory.

This helps prevent inactive conversation data from accumulating indefinitely.

### Storage Approach and Limitation

Conversation history is stored in application memory using Java collections and a `ConcurrentHashMap`.

**Important limitations:**

- Conversation history is temporary and is not stored in a database.
- Restarting the application clears all existing conversations.
- Conversation memory is maintained by the running application instance.
- Only the 10 most recent messages are included in the AI request, although older messages may remain in memory until the conversation expires.

This approach keeps the current application simple without requiring a separate database for conversation storage.
## 9. REST API Documentation

Samyak AI provides REST API endpoints to handle chat requests and check application availability.
## 9. REST API Documentation

Samyak AI provides REST API endpoints to handle chat requests and check application availability.

### 9.1 Chat API

**Endpoint:** `/api/chat`

**HTTP Method:** `POST`

**Request Content-Type:** `application/json`

**Response Content-Type:** `text/event-stream`

This endpoint accepts a visitor's message, processes it using the AI model, and streams the generated response progressively using Server-Sent Events (SSE).

**Request Body**

```json
{
  "conversationId": null,
  "message": "Hello! Who are you?"
}
```

| Field | Type | Description |
|---|---|---|
| `conversationId` | String / null | Identifies an existing conversation. Use `null` to start a new conversation. |
| `message` | String | The visitor's message. Cannot be empty and must not exceed 2,000 characters. |

**Successful Response – 200 OK (`text/event-stream`)**

The response is delivered progressively as a stream of Server-Sent Events rather than as a single JSON object.

| Property | Details |
|---|---|
| **Method** | `POST` |
| **Endpoint** | `/api/chat` |
| **Content-Type** | `text/event-stream` |
| **Response Header** | `X-Conversation-Id` (UUID assigned to the conversation) |
| **Response Body** | Server-Sent Events (`data: ...`) containing progressive response chunks |

For subsequent messages, send the `X-Conversation-Id` value in the `conversationId` field of the request body to continue the same conversation.

**Error Responses**

| HTTP Status | Meaning | When It Occurs |
|---|---|---|
| `400 Bad Request` | Invalid request | Message is empty or exceeds 2,000 characters. |
| `502 Bad Gateway` | AI provider failure | The AI provider fails or returns an empty response. |
| `500 Internal Server Error` | Unexpected application error | An unexpected error occurs while processing the request. |

Error responses follow a common structure:

```json
{
  "status": 502,
  "error": "Bad Gateway",
  "message": "The AI service could not process your request. Please try again later.",
  "path": "/api/chat"
}
```

### 9.2 Health Check API

**Endpoint:** `/api/health`

**HTTP Method:** `GET`

This endpoint checks whether the Spring Boot application is running.

**Successful Response – 200 OK**

```text
Application is running
```

### 9.3 API Testing

The endpoints can be tested using Postman or any REST API client.

For chat requests, send a `POST` request to:

```text
http://localhost:8080/api/chat
```

IMAGE - chat-api-response
![Chat API Response](doc/images/06-chat-api-response.png)

For the health check, send a `GET` request to:

```text
http://localhost:8080/api/health
```

IMAGE - health-api-response
![Health API Response](doc/images/07-health-api-response.png)```

## 10. Installation and Setup

Follow these steps to download and run Samyak AI on your local machine.

### Prerequisites

Make sure the following tools are installed:

| Requirement | Purpose |
|---|---|
| Java 21 | Runs the Spring Boot application. |
| Git | Clones the project repository. |
| OpenRouter API Key | Allows the application to access the configured AI model. |

Maven does not need to be installed separately because the project includes the Maven Wrapper.

### Step 1: Clone the Repository

Open a terminal and execute:

```bash
git clone https://github.com/samyak-10/--samyak-ai-chatbot.git
```

Move into the project directory:

```bash
cd --samyak-ai-chatbot
```

### Step 2: Configure the OpenRouter API Key

The application reads the API key from an environment variable named `OPENROUTER_API_KEY`.

For Windows PowerShell, execute:

```powershell
$env:OPENROUTER_API_KEY="your_openrouter_api_key"
```

Replace `your_openrouter_api_key` with your actual OpenRouter API key.

**Important:** Set the environment variable in the same terminal session from which you run the application. Never hard-code your actual API key in the source code or commit it to GitHub.

### Step 3: Build and Test the Project

Execute:

```powershell
.\mvnw.cmd clean test
```

This command cleans the previous build output, compiles the project, and runs the available automated tests.

### Step 4: Run the Application

Execute:

```powershell
.\mvnw.cmd spring-boot:run
```

Wait until Spring Boot finishes starting successfully.

### Step 5: Open the Application

Open your browser and visit:

```text
http://localhost:8080
```

The Samyak AI chat interface should appear.

You can also check the application health using:

```text
http://localhost:8080/api/health
```

A successful response confirms that the application is running.

### Important Notes

- Keep the terminal open while using the application.
- The OpenRouter API key must be configured before starting the application.
- The API key is required for AI-powered chat functionality.
- Conversation history is stored in application memory and is cleared when the application restarts.
- The selected AI model must be available through your OpenRouter account.

## 11. Application Screenshots

The following screenshots demonstrate the working interface and key features of Samyak AI.

### Chat Interface

The main interface allows visitors to interact with the AI-powered portfolio through a conversational chat window.

![Samyak AI Chat Interface](doc/images/08-chat-interface.png)

### AI Conversation

The chatbot responds to questions about Samyak's background, technical skills, projects, and career interests.

![AI Conversation](doc/images/09-ai-conversation.png)

### Conversation Continuity

The application maintains conversation context, allowing visitors to ask follow-up questions within the same conversation.

![Conversation Continuity](doc/images/10-conversation-continuity.png)

### Starting a New Chat

Visitors can use the New Chat option to begin a separate conversation without carrying forward the previous conversation ID.

![New Chat](doc/images/11-new-chat.png)


## 12. Limitations and Future Improvements

### Current Limitations

The current version of Samyak AI provides a working AI-powered conversational portfolio. However, it has a few limitations:

- **In-Memory Conversation Storage:** Conversation history is stored in application memory and is lost when the application restarts.
- **Single Application Instance:** Conversation memory is maintained by the running application instance and is not shared across multiple instances.
- **Limited Conversation Context:** Only the 10 most recent messages are included in each AI request.
- **AI Response Accuracy:** Responses depend on the configured AI model and supplied system prompt. AI-generated information may not always be accurate.
- **External AI Dependency:** Chat functionality requires an available OpenRouter service, a valid API key, and an accessible AI model.
- **No User Authentication:** Visitors can use the chat interface without creating an account or logging in.

### Future Improvements

The following enhancements can be considered for future versions:

- **Persistent Conversation Storage:** Integrate a database to retain conversation history across application restarts.
- **Redis Integration:** Use Redis for scalable conversation memory and faster access to active sessions.
- **User Authentication:** Introduce authentication to support personalized user experiences.
- **Improved AI Responses:** Refine the system prompt and profile information to improve response relevance and accuracy.
- **Rate Limiting:** Protect the chat API against excessive requests.
- **Deployment:** Deploy the application to a cloud platform so visitors can access it online.
- **Automated Testing:** Expand unit and integration test coverage for important application components.

## 13. Real-Time AI Response Streaming
![Real-Time AI Response Streaming Architecture](doc/images/12-real-time-streaming-architecture.png)
Samyak AI uses **Server-Sent Events (SSE)** to stream AI-generated responses from the backend to the frontend.

Instead of waiting for the AI provider to generate the complete response, the application receives smaller chunks and forwards them to the browser as they arrive.

### How Streaming Works

1. The frontend sends the user's message to the Spring Boot backend using the Fetch API.
2. The `ChatController` exposes the streaming endpoint using `text/event-stream`.
3. The `ChatService` uses Spring AI's `.stream().content()` method to receive response chunks from the AI provider.
4. Reactor's `Flux<String>` represents the continuous stream of response chunks.
5. Each chunk is converted into a Server-Sent Event and sent to the frontend.
6. JavaScript reads the incoming response using `ReadableStream` and `TextDecoder`.
7. The frontend appends each received chunk to the same AI message bubble.
8. After the complete response is generated, the backend stores the full assistant response in conversation memory.

### Technologies Used

- **Server-Sent Events (SSE):** Delivers response events over an HTTP connection.
- **Spring AI Streaming:** Requests incremental responses from the AI provider.
- **Project Reactor Flux:** Represents a stream of response data.
- **JavaScript ReadableStream:** Reads incoming response data progressively.
- **TextDecoder:** Converts incoming bytes into readable text.

### Benefits

- Displays AI responses progressively instead of waiting for the complete answer.
- Improves perceived response speed.
- Provides a more interactive conversational experience.
- Maintains conversation continuity by storing the completed response in memory.