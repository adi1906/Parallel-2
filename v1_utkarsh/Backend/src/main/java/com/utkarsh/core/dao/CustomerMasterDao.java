package com.utkarsh.core.dao;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.utkarsh.core.model.CustomerMaster;

public interface CustomerMasterDao extends JpaRepository<CustomerMaster, String> {

	List<CustomerMaster> findByFirstNameContainingIgnoreCase(String firstName);

	List<CustomerMaster> findByLastNameContainingIgnoreCase(String lastName);

	CustomerMaster findTopByOrderByCustomerIdDesc();

	Optional<CustomerMaster> findByCustomerId(String customerId);
}
