package com.example.demo.config;

import com.theokanning.openai.service.OpenAiService;

import java.time.Duration;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenAIConfig {
	
	@Value("${openai.api-key}")
	private String openaiApiKey;
	
	@Value("${openai.timeout}")
	private Integer openaiTimeout;
	
	@Bean
	public OpenAiService openAiService() {
		return new OpenAiService(openaiApiKey, Duration.ofSeconds(openaiTimeout));
	}
}
