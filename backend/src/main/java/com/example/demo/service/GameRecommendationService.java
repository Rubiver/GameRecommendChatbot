package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.example.demo.dto.GameRecommendationRequest;
import com.example.demo.dto.GameRecommendationResponse;
import com.example.demo.dto.RecommendedGame;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.theokanning.openai.completion.chat.ChatCompletionRequest;
import com.theokanning.openai.completion.chat.ChatMessage;
import com.theokanning.openai.service.OpenAiService;

@Service
public class GameRecommendationService {
	
	private final OpenAiService openAiService;
	
	public GameRecommendationService(OpenAiService openAiService) {
		this.openAiService = openAiService;
	}
	
	public GameRecommendationResponse getRecommendations(GameRecommendationRequest request) {
		String promptText = buildRecommendationPrompt(request.getEnjoyedGameName(), request.getLikedAspects());
		
		// GPT 모델에 보낼 메시지 리스트 구성
        List<ChatMessage> messages = new ArrayList<>();
        messages.add(new ChatMessage("system", "당신은 사용자의 게임 취향을 정확하게 파악하여 최적의 게임을 추천해주는 전문 게임 큐레이터입니다. 한국어로 답변합니다.")); // 시스템 역할 설정
        messages.add(new ChatMessage("user", promptText)); // 사용자 질문 추가
        
     // ChatCompletionRequest 객체 생성 (다음 챕터에서 더 자세히 설명)
        ChatCompletionRequest chatCompletionRequest = ChatCompletionRequest.builder()
                .model("gpt-4o") // 추천 모델 (비용 고려)
                .messages(messages)
                .maxTokens(300) // 최대 응답 토큰 수 제한 (비용 절약)
                .temperature(0.7) // 창의성 조절 (0.0: 보수적, 1.0: 창의적)
                .build();

        try {
            // OpenAI API 호출
            com.theokanning.openai.completion.chat.ChatCompletionResult completionResult = openAiService.createChatCompletion(chatCompletionRequest);

            // GPT 응답 파싱
            if (completionResult != null && !completionResult.getChoices().isEmpty()) {
                String gptResponseContent = completionResult.getChoices().get(0).getMessage().getContent();
                System.out.println("GPT Raw Response: " + gptResponseContent); // 디버깅용
                
             // ⭐⭐⭐ 핵심 해결 로직: JSON 코드 블록 마크다운 제거 ⭐⭐⭐
                if (gptResponseContent.startsWith("```json")) {
                    // "```json" 라인 이후부터 시작
                    int startIndex = gptResponseContent.indexOf('\n');
                    if (startIndex != -1) {
                        gptResponseContent = gptResponseContent.substring(startIndex + 1).trim(); // 다음 줄부터 시작하고 앞뒤 공백 제거

                        // 마지막 "```" 찾아서 제거
                        int endIndex = gptResponseContent.lastIndexOf("```");
                        if (endIndex != -1) {
                            gptResponseContent = gptResponseContent.substring(0, endIndex).trim();
                        }
                    }
                }
                System.out.println("GPT Raw Response: " + gptResponseContent); // 디버깅용
                // JSON 문자열을 Java List<RecommendedGame> 객체로 변환
                // Jackson ObjectMapper를 직접 사용 (OpenAiService 라이브러리가 자동 파싱 못하는 복잡한 JSON 구조일 때)
                ObjectMapper objectMapper = new ObjectMapper();
                List<RecommendedGame> recommendedGames = objectMapper.readValue(
                    gptResponseContent,
                    new TypeReference<List<RecommendedGame>>() {} // List<RecommendedGame> 타입으로 파싱
                );

                return new GameRecommendationResponse(recommendedGames); // 최종 응답 DTO 반환
            }
        } catch (Exception e) {
            // OpenAI API 호출 중 오류 발생 시
            System.err.println("OpenAI API 호출 중 오류 발생: " + e.getMessage());
            // 적절한 에러 응답 DTO 반환 또는 예외 throw
            return new GameRecommendationResponse(new ArrayList<>(), "추천 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
        } 
        return new GameRecommendationResponse(new ArrayList<>(), "추천을 받을 수 없습니다.");

	}
	
	private String buildRecommendationPrompt(String gameName, String likedAspects) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("사용자가 '" + gameName + "' 게임을 매우 즐겼다고 합니다.");
        if (likedAspects != null && !likedAspects.trim().isEmpty()) {
            prompt.append(" 특히 '" + likedAspects + "' 점이 좋았다고 합니다.");
        }
        prompt.append(" 이 사용자가 좋아할 만한 유사한 게임 3가지를 추천해 주세요.\n");
        prompt.append("각 추천 게임에 대해 다음 정보를 포함하여 설명해 주세요:\n");
        prompt.append("- 게임 이름\n");
        prompt.append("- 간략한 소개 (50자 이내)\n");
        prompt.append("- '" + gameName + "'의 어떤 점과 유사한지 (50자 이내)\n");
        prompt.append("- 주요 장르 (예: 액션 RPG, 전략 시뮬레이션)\n");
        prompt.append("추천 결과는 다음 JSON 형식으로 응답해 주세요. 배열 안에 3개의 게임 객체가 포함되어야 합니다:\n");
        prompt.append("```json\n");
        prompt.append("[\n");
        prompt.append("  {\n");
        prompt.append("    \"name\": \"게임 이름1\",\n");
        prompt.append("    \"introduction\": \"간략한 소개1\",\n");
        prompt.append("    \"similarity\": \"유사한 점1\",\n");
        prompt.append("    \"genre\": \"주요 장르1\"\n");
        prompt.append("  },\n");
        prompt.append("  {\n");
        prompt.append("    \"name\": \"게임 이름2\",\n");
        prompt.append("    \"introduction\": \"간략한 소개2\",\n");
        prompt.append("    \"similarity\": \"유사한 점2\",\n");
        prompt.append("    \"genre\": \"주요 장르2\"\n");
        prompt.append("  },\n");
        prompt.append("  {\n");
        prompt.append("    \"name\": \"게임 이름3\",\n");
        prompt.append("    \"introduction\": \"간략한 소개3\",\n");
        prompt.append("    \"similarity\": \"유사한 점3\",\n");
        prompt.append("    \"genre\": \"주요 장르3\"\n");
        prompt.append("  }\n");
        prompt.append("]\n");
        return prompt.toString();
    }
}
