
package com.samyak.samyakai.service;

import com.samyak.samyakai.dto.request.ChatRequest;
import com.samyak.samyakai.exception.AiProviderException;
import com.samyak.samyakai.memory.ConversationMemoryService;
import com.samyak.samyakai.prompt.SamyakSystemPrompt;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final ChatClient chatClient;
    private final ConversationMemoryService conversationMemoryService;

    public Flux<String> chatStream(ChatRequest request, String conversationId) {

        // Retrieve previous conversation messages
        List<Message> history =
                conversationMemoryService.getConversationHistory(conversationId);

        // Temporarily collect all incoming response chunks
        StringBuilder fullReply = new StringBuilder();

        // Request a streaming response from the AI provider
        Flux<String> aiStream = Flux.defer(() ->
                chatClient.prompt()
                        .system(SamyakSystemPrompt.PROMPT)
                        .messages(history)
                        .user(request.getMessage())
                        .stream()
                        .content()
        );

        return aiStream

                // Collect chunks while forwarding them to the client
                .doOnNext(fullReply::append)

                // Save the complete conversation after streaming finishes
                .concatWith(Mono.defer(() -> {

                    String reply = fullReply.toString();

                    if (reply.isBlank()) {
                        return Mono.error(
                                new AiProviderException(
                                        "AI provider returned an empty response",
                                        null
                                )
                        );
                    }

                    // Store messages only after a successful response
                    conversationMemoryService.addMessage(
                            conversationId,
                            new UserMessage(request.getMessage())
                    );

                    conversationMemoryService.addMessage(
                            conversationId,
                            new AssistantMessage(reply)
                    );

                    return Mono.<String>empty();
                }))

                // Handle AI provider errors
                .onErrorMap(exception -> {
                    if (exception instanceof AiProviderException) {
                        return exception;
                    }

                    return new AiProviderException(
                            "Failed to communicate with AI provider",
                            exception
                    );
                });
    }
}
