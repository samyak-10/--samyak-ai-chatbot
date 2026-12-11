package com.samyak.samyakai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class SamyakAiApplication {

	public static void main(String[] args) {
		SpringApplication.run(SamyakAiApplication.class, args);
	}
}