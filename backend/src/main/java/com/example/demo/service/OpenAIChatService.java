package com.example.demo.service;
import com.theokanning.openai.completion.chat.ChatCompletionRequest;
import com.theokanning.openai.completion.chat.ChatMessage;
import com.theokanning.openai.completion.chat.ChatMessageRole;
import com.theokanning.openai.service.OpenAiService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class OpenAIChatService {
	
	private final OpenAiService openAiService;
	
	@Value("${openai.model}")
	private String model;
	
	public OpenAIChatService(OpenAiService openAiService) {
		this.openAiService = openAiService;
	}
	
	public String getChatCompletion(String userQuestion) {
		
		// 메시지 리스트 생성 (시스템 메시지 및 사용자 질문 포함)
        List<ChatMessage> messages = new ArrayList<>();
        // 시스템 메시지: 챗봇의 역할 정의 (선택 사항)
        messages.add(new ChatMessage(ChatMessageRole.SYSTEM.value(), "You are a helpful assistant."));
        // 사용자 질문 추가
        messages.add(new ChatMessage(ChatMessageRole.USER.value(), userQuestion));

        // ChatCompletionRequest 객체 생성
        ChatCompletionRequest chatCompletionRequest = ChatCompletionRequest.builder()
                .model(model) // 사용할 모델 지정
                .messages(messages) // 메시지 리스트
                .maxTokens(100) // 응답 최대 토큰 수
                .temperature(0.7) // 응답의 다양성 (0.0~1.0, 0.7이 일반적)
                .build();

        // OpenAI API 호출 및 응답 받기
        try {
            return openAiService.createChatCompletion(chatCompletionRequest)
                    .getChoices()
                    .get(0)
                    .getMessage()
                    .getContent();
        } catch (Exception e) {
            e.printStackTrace();
            return "OpenAI API 호출 중 오류가 발생했습니다: " + e.getMessage();
        }
	}
	
	

}
