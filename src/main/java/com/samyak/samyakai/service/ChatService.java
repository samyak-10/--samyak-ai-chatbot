
package com.samyak.samyakai.service;

import com.samyak.samyakai.dto.request.ChatRequest;
import com.samyak.samyakai.dto.response.ChatResponse;
import com.samyak.samyakai.exception.AiProviderException;
import com.samyak.samyakai.memory.ConversationMemoryService;
import com.samyak.samyakai.prompt.SamyakSystemPrompt;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final ChatClient chatClient;
    private final ConversationMemoryService conversationMemoryService;

    public ChatResponse chat(ChatRequest request) {

        String conversationId = request.getConversationId();

        if (conversationId == null || conversationId.isBlank()) {
            conversationId = UUID.randomUUID().toString();
        }

        // Retrieve previous conversation messages
        List<Message> history =
                conversationMemoryService.getConversationHistory(conversationId);

        // Communicate with AI provider
        String reply;

        try {
            reply = chatClient.prompt()
                    .system(SamyakSystemPrompt.PROMPT)
                    .messages(history)
                    .user(request.getMessage())
                    .call()
                    .content();

        } catch (Exception exception) {
            throw new AiProviderException(
                    "Failed to communicate with AI provider",
                    exception
            );
        }
        // Validate AI response
        if (reply == null || reply.isBlank()) {
            throw new AiProviderException(
                    "AI provider returned an empty response",
                    null
            );
        }

        // Store messages only after a successful AI response
        conversationMemoryService.addMessage(
                conversationId,
                new UserMessage(request.getMessage())
        );

        conversationMemoryService.addMessage(
                conversationId,
                new AssistantMessage(reply)
        );

        return new ChatResponse(conversationId, reply);
    }
}
