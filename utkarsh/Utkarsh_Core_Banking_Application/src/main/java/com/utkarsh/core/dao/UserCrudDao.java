package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.User;
import com.utkarsh.core.modelseralizable.UserId;

@Repository
public interface UserCrudDao extends JpaRepository<User, UserId> {

	@Query(value = "select * from pass where cuser_id =:userid",nativeQuery = true)
	User getByUserId(int userid);

	
	@Query(value = "select * from pass where cuser_name =:username",nativeQuery = true)
	User getByUserName(String username);
}
