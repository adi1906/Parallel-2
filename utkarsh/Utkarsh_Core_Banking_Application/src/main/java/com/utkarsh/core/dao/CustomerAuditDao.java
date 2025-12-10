package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.CustomerAudit;

@Repository
public interface CustomerAuditDao extends JpaRepository<CustomerAudit, Long>{

}
