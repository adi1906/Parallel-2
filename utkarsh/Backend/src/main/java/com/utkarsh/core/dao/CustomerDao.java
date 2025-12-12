package com.utkarsh.core.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.utkarsh.core.model.Customer;


@Repository
public interface CustomerDao extends JpaRepository<Customer, String>  {

	@Query(value = "select * from customer where customer_id =:customerid",nativeQuery = true)
	Customer findCustomer(@Param("customerid") String customerid);

	 List<Customer> findByFirstName(String firstname);

	 List<Customer> findByLastName(String lastname);
}
