package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import com.utkarsh.core.model.CompanyPartners;

public interface CompanyPartnersDao extends JpaRepository<CompanyPartners, Integer> {

	void deleteByCustomerId(String customerId);
}
