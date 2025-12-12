package com.utkarsh.core.service;

import com.utkarsh.core.dto.LoginRequestDto;
import com.utkarsh.core.model.User;

public interface AuthService {

	boolean getUserDetails(LoginRequestDto login);

	boolean registerUser(User user);

}
