package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import com.utkarsh.core.model.CustomerKyc;

public interface CustomerKycDao extends JpaRepository<CustomerKyc, Integer> {

	void deleteByCustomerId(String customerId);
}
