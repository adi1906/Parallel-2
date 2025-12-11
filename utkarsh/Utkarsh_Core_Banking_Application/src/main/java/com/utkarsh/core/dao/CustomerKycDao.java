package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.Customer;
import com.utkarsh.core.model.CustomerKyc;

@Repository
public interface CustomerKycDao extends JpaRepository<CustomerKyc , Long> {

	CustomerKyc findByCustomer(Customer customer);

}
