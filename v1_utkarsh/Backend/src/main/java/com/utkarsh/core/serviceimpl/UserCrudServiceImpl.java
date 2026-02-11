package com.utkarsh.core.serviceimpl;

import java.util.Collections;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.BankDao;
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
	@Autowired
	PasswordEncoder passwordEncoder;
	@Autowired
	BankDao bankDao;
	@Override
	public List<User> getAllUsers() {
		return usercruddao.findAll();
	           
	}
	
	@Override
	public boolean registerUser(User user) {
	    String branchId = user.getCbranId();  
	    String bankId = user.getBankId();
	    
	    User sameUser = usercruddao.findSameUser(user.getCuserName(), user.getMobno());
	    User lastUser = usercruddao.findLastUserInBranch(branchId , bankId);

	    if (sameUser != null) return false;

	    int nextEmpNumber = 1;
       System.out.println(user.getCuserStat()+"----------------------");
	    if (user.getCuserStat() == null || user.getCuserStat().isBlank()) {
	        user.setCuserStat("L"); // Active
	    }

//	    if (lastUser != null) {
//	        String lastIdStr = String.format("%04d", lastUser.getCuserId());
//
//	        String numericPart = lastIdStr.substring(lastIdStr.length() - 2);
//	        nextEmpNumber = Integer.parseInt(numericPart) + 1;
//	    }

	
	    //String newIdStr = branchId + String.format("%02d", nextEmpNumber);
	    
	    if (lastUser != null) {
	        String lastIdStr = String.valueOf(lastUser.getCuserId());
	        
	        // Extract only the last 2 digits (employee number part)
	        String numericPart = lastIdStr.substring(lastIdStr.length() - 2);
	        nextEmpNumber = Integer.parseInt(numericPart) + 1;
	    }

	    // Extract last two digits of bankId as STRING (preserve leading zeros)
	    String bankIdLastTwo = bankId.length() >= 2 
	        ? bankId.substring(bankId.length() - 2) 
	        : String.format("%02d", Integer.parseInt(bankId));

	    // Extract last two digits of branchId as STRING (preserve leading zeros)
	    String branchIdLastTwo = branchId.length() >= 2 
	        ? branchId.substring(branchId.length() - 2) 
	        : String.format("%02d", Integer.parseInt(branchId));

	    // Construct: [bankId last 2] + [branchId last 2] + [2-digit employee number]
	    String newIdStr = bankIdLastTwo + branchIdLastTwo + String.format("%02d", nextEmpNumber);

	    System.out.println("bank-id: " + bankId + " branch-id: " + branchId + " new gen id: " + newIdStr);


	    
	    int newUserId = Integer.parseInt(newIdStr);
	    user.setCuserId(newUserId);
	    String hashed = passwordEncoder.encode(user.getCpassword());
	    user.setCpassword(hashed);

	    return usercruddao.save(user) != null;
	}

	
	
	@Override
	public User getByUserId(int userid) {
		User user = usercruddao.getByUserId(userid);
		
		if(user == null) {
			return null;
		}
		return user;
	}

	
	@Override
	public List<User> getByUserName(String username) {
	    List<User> users = usercruddao.getByUserName(username); // now returns a List<User>

	    if (users == null || users.isEmpty()) {
	        return Collections.emptyList();
	    }

	    return users;
	}


	@Override
	public UserDTO updateUser(UpdateUserDTO dto) {
		
	    User user = usercruddao.updateUserId(dto.getCuserId(),dto.getBankId(),dto.getBranchId());

	    if (user == null) {
	        return null;   
	    }
	    System.out.println(user.getCuserStat()+"----------------------");
	    if(dto.getCpassword()!=null) {
	    String hashed = passwordEncoder.encode(dto.getCpassword());
	    user.setCpassword(hashed);}
	    UserUpdateMapper.applyUpdates(user, dto);

	    User savedUser = usercruddao.save(user);

	    return UserDTOMapper.mapToUserDTO(savedUser);
	}

	
}
