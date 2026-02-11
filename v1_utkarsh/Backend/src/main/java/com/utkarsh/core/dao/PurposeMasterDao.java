package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.utkarsh.core.model.PurposeMaster;

public interface PurposeMasterDao extends JpaRepository<PurposeMaster, String> {
	

}
