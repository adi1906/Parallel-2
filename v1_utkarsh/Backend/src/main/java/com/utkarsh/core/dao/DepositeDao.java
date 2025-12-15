package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.Deposite;

@Repository
public interface DepositeDao extends JpaRepository<Deposite, String>{

}
