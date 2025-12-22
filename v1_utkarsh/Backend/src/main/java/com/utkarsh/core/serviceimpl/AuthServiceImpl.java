package com.utkarsh.core.serviceimpl;

import java.time.LocalDate;
import java.time.LocalTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.AuthDao;
import com.utkarsh.core.dao.UserLoginDetailsDao;
import com.utkarsh.core.dto.LoginRequestDto;
import com.utkarsh.core.model.User;
import com.utkarsh.core.model.UserLoginDetails;
import com.utkarsh.core.service.AuthService;

import jakarta.transaction.Transactional;

@Service
public class AuthServiceImpl implements AuthService {
	
	@Autowired
	AuthDao authdao;
	
	@Autowired
	PasswordEncoder passwordEncoder;
	
	@Autowired
	UserLoginDetailsDao userlogindetailsdao;
	
	@Override
	public User getUserDetails(LoginRequestDto login) {
		
		User user = authdao.getUserDetails(login.getCuserId());
	    if (user == null) {
	        return null;
	    }

	    boolean status = passwordEncoder.matches(login.getCpassword(), user.getCpassword());
	    if (!status) {
	        return null;
	    }

//	    if (user.getFingerprint() == null || login.getFingerprint() == null) {
//	        return false;
//	    }
//
//	    if (!user.getFingerprint().equals(login.getFingerprint())) {
//	        return false;
//	    }
	    
	    UserLoginDetails log = new UserLoginDetails();
	    log.setUserId(user.getCuserId().toString());
	    log.setUserName(user.getCuserName());
	    log.setBankId(user.getCbankId());
	    log.setBranchId(user.getCbranId());
//        log.setPassword(user.getCpassword());
	    log.setLoginDate(LocalDate.now());
	    log.setLoginTime(LocalTime.now().toString());
	    log.setLoginFlag("Y");
	    log.setLogoutFlag("N");

	    userlogindetailsdao.save(log);

	    return user;
	}
	
	@Override
	public User findByUserId(String userId) {
	    return authdao.getUserDetails(Integer.parseInt(userId));
	}

	
	@Override
	public boolean registerUser(User user) {
		    String branchId = user.getCbranId();  
		    User sameUser = authdao.findSameUser(user.getCuserName(),user.getMobno());
		    User lastUser = authdao.findLastUserInBranch(branchId);
		    if(sameUser!=null) return false;
		    int nextEmpNumber = 1;

		    if (lastUser != null) {
		        String lastIdStr = String.valueOf(lastUser.getCuserId()); 
		        int lastEmpNum = Integer.parseInt(lastIdStr.substring(branchId.length()));

		        nextEmpNumber = lastEmpNum + 1;
		    }

		    String newIdStr = branchId + String.format("%02d", nextEmpNumber);

		    int newUserId = Integer.parseInt(newIdStr);

		    user.setCuserId(newUserId);

		    String hashed = passwordEncoder.encode(user.getCpassword());
		    user.setCpassword(hashed);
		    return authdao.save(user) != null;
	}
	@Override
	@Transactional
	public void updateDeviceId(Integer cuserId, String deviceId) {
		authdao.updateDeviceId(cuserId, deviceId);
	}

}
