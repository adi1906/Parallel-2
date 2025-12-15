package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.Customer;
import com.utkarsh.core.model.CustomerOccupation;

@Repository
public interface CustomerOccupationDao extends JpaRepository<CustomerOccupation, Integer>{

	CustomerOccupation findByCustomer(Customer customer);

}
