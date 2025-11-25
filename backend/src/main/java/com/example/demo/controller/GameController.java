package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.ChatRequest;
import com.example.demo.dto.ChatResponse;
import com.example.demo.dto.GameRecommendationRequest;
import com.example.demo.dto.GameRecommendationResponse;
import com.example.demo.service.GameRecommendationService;
import com.example.demo.service.OpenAIChatService;



@RestController
@RequestMapping("/api")
public class GameController {

    private final GameRecommendationService recommendationService;
    
    public GameController(GameRecommendationService recommendationService) {
    	this.recommendationService = recommendationService;
    }
	
	@PostMapping("/game") // POST 요청 처리
    public ResponseEntity<GameRecommendationResponse> getGameRecommendations(@RequestBody GameRecommendationRequest request) {
        // request 객체에서 enjoyedGameName과 likedAspects 값을 추출하여 서비스 로직으로 전달
        System.out.println("받은 게임: " + request.getEnjoyedGameName());
        System.out.println("좋았던 점: " + request.getLikedAspects());

        // 서비스 계층 호출 (다음 챕터에서 설명)
        GameRecommendationResponse response = recommendationService.getRecommendations(request);

        return ResponseEntity.ok(response);
    }
}
