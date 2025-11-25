package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

import com.example.demo.dto.RecommendedGame;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GameRecommendationResponse {

	private List<RecommendedGame> recommendations;
	private String errorMessage;
	
	public GameRecommendationResponse(List<RecommendedGame> recommendations) {
		this.recommendations = recommendations;
		this.errorMessage = null;
	}
}
