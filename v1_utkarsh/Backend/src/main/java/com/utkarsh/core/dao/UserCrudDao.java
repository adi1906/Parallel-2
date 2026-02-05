package com.utkarsh.core.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.User;
import com.utkarsh.core.modelseralizable.UserId;

@Repository
public interface UserCrudDao extends JpaRepository<User, UserId> {

	@Query(value = "select * from pass where cuser_id =:userid",nativeQuery = true)
	User getByUserId(@Param("userid") int userid);
	
	@Query(value="SELECT * FROM pass  WHERE cuser_name =:username",nativeQuery = true)
	List<User> getByUserName( String username);
	
	@Query(value = "SELECT * FROM pass WHERE cbran_id = :branchId and bank_id= :bankId ORDER BY cuser_id DESC LIMIT 1" , nativeQuery = true)
	User findLastUserInBranch(String branchId , String bankId);
	
	@Query(value = "SELECT * FROM pass WHERE cuser_name = :cuserName AND mobno = :mobno" , nativeQuery = true)
	User findSameUser(String cuserName, String mobno);

	@Query(value = "select * from pass where cuser_id =:cuserId and cbran_id =:branchId and cbank_id =:bankId",nativeQuery = true)
	User updateUserId(@Param("cuserId") Integer cuserId,@Param("bankId") String bankId,@Param("branchId") String branchId);

}
