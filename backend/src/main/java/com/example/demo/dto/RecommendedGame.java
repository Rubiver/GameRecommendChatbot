package com.example.demo.dto;

import lombok.Data;

@Data
public class RecommendedGame {
	private String name;
	private String introduction;
	private String similarity;
	private String genre;
}
