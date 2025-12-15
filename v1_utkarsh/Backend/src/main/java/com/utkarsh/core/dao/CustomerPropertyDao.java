package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.Customer;
import com.utkarsh.core.model.CustomerProperty;

@Repository
public interface CustomerPropertyDao extends JpaRepository<CustomerProperty, Long>{

	CustomerProperty findByCustomer(Customer customer);

}
