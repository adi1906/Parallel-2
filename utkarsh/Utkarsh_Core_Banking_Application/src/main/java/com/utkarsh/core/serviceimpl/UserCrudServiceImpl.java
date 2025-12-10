package com.utkarsh.core.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.UserCrudDao;
import com.utkarsh.core.dto.UpdateUserDTO;
import com.utkarsh.core.dto.UserDTO;
import com.utkarsh.core.mapper.UserDTOMapper;
import com.utkarsh.core.mapper.UserUpdateMapper;
import com.utkarsh.core.model.User;
import com.utkarsh.core.service.UserCrudService;

@Service
public class UserCrudServiceImpl implements UserCrudService{

	@Autowired
	UserCrudDao usercruddao;

	@Override
	public List<UserDTO> getAllUsers() {
		return usercruddao.findAll()
	            .stream()
	            .map(UserDTOMapper::mapToUserDTO)
	            .toList();
	}

	@Override
	public UserDTO getByUserId(int userid) {
		User user = usercruddao.getByUserId(userid);
		
		if(user == null) {
			return null;
		}
		return UserDTOMapper.mapToUserDTO(user);
	}

	@Override
	public UserDTO getByUserName(String username) {
        User user = usercruddao.getByUserName(username);
		
		if(user == null) {
			return null;
		}
		return UserDTOMapper.mapToUserDTO(user);
	}

	@Override
	public UserDTO updateUser(int userid, UpdateUserDTO dto) {
		
	    User user = usercruddao.getByUserId(userid);

	    if (user == null) {
	        return null;   
	    }
	    UserUpdateMapper.applyUpdates(user, dto);

	    User savedUser = usercruddao.save(user);

	    return UserDTOMapper.mapToUserDTO(savedUser);
	}

	@Override
	public boolean deleteUser(int userid) {
		
		User user = usercruddao.getByUserId(userid);

	    if (user == null) {
	        return false;   
	    }
		 usercruddao.delete(user);
		 return true;
	}
}
