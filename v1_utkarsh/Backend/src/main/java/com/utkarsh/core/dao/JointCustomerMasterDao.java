package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.utkarsh.core.model.JointCustomerMaster;
import com.utkarsh.core.modelseralizable.JointCustomerMasterId;

public interface JointCustomerMasterDao extends JpaRepository<JointCustomerMaster, JointCustomerMasterId>{

}
