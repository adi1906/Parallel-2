package com.utkarsh.core.service;

import java.util.List;

import com.utkarsh.core.dto.UpdateUserDTO;
import com.utkarsh.core.dto.UserDTO;

public interface UserCrudService {

	List<UserDTO> getAllUsers();

	UserDTO getByUserId(int userid);

	UserDTO getByUserName(String username);

	UserDTO updateUser(int userid, UpdateUserDTO dto);

	boolean deleteUser(int userid);

}
