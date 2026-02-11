package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.utkarsh.core.model.SecurityMaster;

public interface SecurityMasterDao extends JpaRepository<SecurityMaster, String> {
	
}
