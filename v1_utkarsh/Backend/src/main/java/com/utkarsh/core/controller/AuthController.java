package com.utkarsh.core.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.utkarsh.core.dto.LoginRequestDto;
import com.utkarsh.core.model.User;
import com.utkarsh.core.service.AuthService;


@RestController
@RequestMapping("/auth/v1")
public class AuthController {
	
	@Autowired
	AuthService authservice;

	@PostMapping("/login")
	public String loginUser(@RequestBody LoginRequestDto login){
		boolean status= authservice.getUserDetails(login);
		if(status) return "user is valid";
		else return "user is not valid";
	}
	
	@PostMapping("/register")
	public String registerUser(@RequestBody User user) {
		boolean status = authservice.registerUser(user);
		if(status) return "user register successfully";
		else return "user register failed";
	}
}
