package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.Customer;
import com.utkarsh.core.model.CustomerGuardian;

@Repository
public interface CustomerGuardianDao extends JpaRepository<CustomerGuardian, Long>{

	CustomerGuardian findByCustomer(Customer customer);

}
