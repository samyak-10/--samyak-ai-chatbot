
package com.samyak.samyakai.controller;

import com.samyak.samyakai.dto.request.ChatRequest;
import com.samyak.samyakai.dto.response.ChatResponse;
import com.samyak.samyakai.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    @PostMapping
    public ResponseEntity<ChatResponse> chat(@Valid @RequestBody ChatRequest request) {

        ChatResponse response = chatService.chat(request);

        return ResponseEntity.ok(response);
    }
}
