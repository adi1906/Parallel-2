package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.utkarsh.core.model.CategoryMaster;

public interface CategoryMasterDao extends JpaRepository<CategoryMaster, String> {

}
