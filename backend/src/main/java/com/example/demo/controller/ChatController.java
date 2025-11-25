package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.ChatRequest;
import com.example.demo.dto.ChatResponse;
import com.example.demo.service.OpenAIChatService;

@RestController
@RequestMapping("/api")
public class ChatController {
	private final OpenAIChatService openAIChatService;	
	
	public ChatController(OpenAIChatService openAIChatService) {
		this.openAIChatService = openAIChatService;
	}
	
	@GetMapping("/test")
	public ResponseEntity<String> test(){
		return ResponseEntity.ok("test");
	}
	
	 @PostMapping("/chat") // POST 요청 처리
	 public ResponseEntity<ChatResponse> chat(@RequestBody ChatRequest request) {
		System.out.println("응답 확인");
        String answer = openAIChatService.getChatCompletion(request.getQuestion());
        ChatResponse response = new ChatResponse(answer);
        return ResponseEntity.ok(response); // HTTP 200 OK와 함께 응답 반환
	 }
}
