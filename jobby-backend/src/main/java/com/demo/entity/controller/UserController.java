package com.demo.entity.controller;

import com.demo.entity.repo.UserRepo;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.LoginRequest;
import com.demo.dto.LoginResponse;
import com.demo.dto.RegistrationResponse;
import com.demo.entity.User;
import com.demo.service.UserService;

@RestController
public class UserController {

	
	private final UserRepo userRepo;
	private final UserService userService;
	
	public UserController(UserService userService, UserRepo userRepo) {
		this.userService = userService;
		this.userRepo = userRepo;
	}
	
	
	@PostMapping("/register")
	public RegistrationResponse registerUser(@RequestBody User user) {
		return userService.registerUser(user);
	}
	
	@PostMapping("/login")
	public LoginResponse loginUser(@RequestBody LoginRequest loginreq) {
		return userService.loginUser(loginreq);
	}
	
	@GetMapping("/me")
	public User getCurrentuser(Authentication authentication) {
		String mail = authentication.getName();
		return userRepo.findByMail(mail)
				.orElseThrow(() -> new RuntimeException("User not found"));
	}
}
