package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import com.utkarsh.core.model.CompanyCustomerDetails;

public interface CompanyCustomerDetailsDao extends JpaRepository<CompanyCustomerDetails, String> {

	CompanyCustomerDetails findTopByOrderByCustomerIdDesc();
	
	CompanyCustomerDetails findByCustomerId(String customerId);
}
