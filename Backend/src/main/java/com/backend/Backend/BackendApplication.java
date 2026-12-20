package com.backend.Backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import io.github.cdimascio.dotenv.Dotenv;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		System.out.println(System.getProperty("user.dir"));
		Dotenv dotenv = Dotenv.configure().directory("./backend").ignoreIfMissing().load();

        System.setProperty("DB_HOST", dotenv.get("DB_HOST", "localhost"));
        System.setProperty("DB_PORT", dotenv.get("DB_PORT", "3306"));
        System.setProperty("DB_NAME", dotenv.get("DB_NAME", "saraprototipado"));
        System.setProperty("DB_USER", dotenv.get("DB_USER", "root"));
        System.setProperty("DB_PASSWORD", dotenv.get("DB_PASSWORD", "root"));

        SpringApplication.run(BackendApplication.class, args);
	}
}