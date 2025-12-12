package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.Customer;
import com.utkarsh.core.model.CustomerCompany;

@Repository
public interface CustomerCompanyDao extends JpaRepository<CustomerCompany, Long>{

	CustomerCompany findByCustomer(Customer customer);

}
