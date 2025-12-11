package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.Customer;
import com.utkarsh.core.model.CustomerContact;

@Repository
public interface CustomerContactDao extends JpaRepository<CustomerContact, Long> {

	CustomerContact findByCustomer(Customer customer);

}
