package com.utkarsh.core.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.utkarsh.core.config.JwtUtil;
import com.utkarsh.core.dto.LoginRequestDto;
import com.utkarsh.core.dto.LoginResponseDto;
import com.utkarsh.core.model.User;
import com.utkarsh.core.service.AuthService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;


@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@RestController
@RequestMapping("/auth/v1")
public class AuthController {
	
	@Autowired
	AuthService authservice;
	
	  @Autowired
	  JwtUtil jwtUtil;

	@PostMapping("/login")
	public ResponseEntity<?> loginUser(@RequestBody LoginRequestDto login,HttpServletResponse response){
		User user= authservice.getUserDetails(login);
		if (user == null) {
	        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
	    }

	    String token = jwtUtil.generateToken(
	            user.getCuserId().toString(),
	            "ROLE_USER" // Or dynamic from user.getRole()
	    );
 
	    // ✅ Check if deviceId is already registered
	    if (user.getDeviceId() == null) {
	        // First login → store deviceId
	        user.setDeviceId(login.getDeviceId());
	        authservice.updateDeviceId(user.getCuserId(), login.getDeviceId());
	    } else {
	        // ✅ Device mismatch → block login
	        if (!user.getDeviceId().equals(login.getDeviceId())) {
	            return ResponseEntity.status(HttpStatus.FORBIDDEN)
	                    .body("Login blocked: This account is locked to another device.");
	        }
	    }
	    
	    // ✅ Create secure HTTP-only cookie
	    jakarta.servlet.http.Cookie cookie = new jakarta.servlet.http.Cookie("authToken", token);
	    cookie.setHttpOnly(true);     // ✅ JS cannot read it
	    cookie.setSecure(true);       // ✅ HTTPS only (keep true for production)
	    cookie.setPath("/");          // ✅ valid for whole backend
	    cookie.setMaxAge(24 * 60 * 60); // ✅ 1 day

	    response.addCookie(cookie);
	    
	    LoginResponseDto dto = new LoginResponseDto();
	    dto.setUserId(user.getCuserId());
	    dto.setUserName(user.getCuserName());
	    dto.setBankId(user.getCbankId());
	    dto.setBranchId(user.getCbranId());
	    dto.setPhoto(user.getPhoto());
	    return ResponseEntity.ok(dto);
	}
	
	@GetMapping("/me")
	public ResponseEntity<?> getLoggedInUser(HttpServletRequest request) {

	    String token = null;

	    // 🔹 Read token from HttpOnly cookie
	    if (request.getCookies() != null) {
	        for (Cookie cookie : request.getCookies()) {
	            if ("authToken".equals(cookie.getName())) {
	                token = cookie.getValue();
	                break;
	            }
	        }
	    }

	    // 🔹 No token → not logged in
	    if (token == null || !jwtUtil.validateToken(token)) {
	        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
	    }

	    // 🔹 Extract userId from token
	    String userId = jwtUtil.extractUsername(token);

	    User user = authservice.findByUserId(userId);
	    if (user == null) {
	        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
	    }

	    // 🔹 Return safe user info
	    LoginResponseDto dto = new LoginResponseDto();
	    dto.setUserId(user.getCuserId());
	    dto.setUserName(user.getCuserName());
	    dto.setBankId(user.getCbankId());
	    dto.setBranchId(user.getCbranId());
	    dto.setPhoto(user.getPhoto());

	    return ResponseEntity.ok(dto);
	}

	
	@PostMapping("/logout")
	public ResponseEntity<?> logoutUser(HttpServletResponse response) {

	    jakarta.servlet.http.Cookie cookie = new jakarta.servlet.http.Cookie("authToken", null);
	    cookie.setHttpOnly(true);
	    //cookie.setSecure(true); // for production uncomment it
	    cookie.setSecure(false);
	    cookie.setPath("/");
	    cookie.setMaxAge(0); // ✅ delete cookie

	    response.addCookie(cookie);

	    return ResponseEntity.ok("Logged out");
	}

	
	@PostMapping("/register")
	public String registerUser(@RequestBody User user) {
		boolean status = authservice.registerUser(user);
		if(status) return "user register successfully";
		else return "user register failed";
	}
}
