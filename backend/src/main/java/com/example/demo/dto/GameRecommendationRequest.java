package com.example.demo.dto;

import lombok.Data;

@Data
public class GameRecommendationRequest {
	private String enjoyedGameName;  //즐긴 게임 이름
	private String likedAspects;  // 어떤점이 좋았는지
	private String platform; //어느 플랫폼
	private String genre; //장르
}
