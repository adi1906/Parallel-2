package com.utkarsh.core.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.utkarsh.core.dto.CustomerCreateDTO;
import com.utkarsh.core.dto.CustomerDTO;
import com.utkarsh.core.service.CustomerCrudService;
@RestController
@RequestMapping("/customers/v1")
public class CustomerCrudController {

	@Autowired 
	CustomerCrudService customercrudsevice;
	
	@PostMapping("/create")
	public ResponseEntity<String> createCustomer(@RequestBody CustomerCreateDTO dto) {
		boolean status = customercrudsevice.createCustomer(dto);
		if(status) return ResponseEntity.ok("Customer created successfully");

        return ResponseEntity.badRequest().body("Customer creation failed");
	}
	
	@DeleteMapping("/delete/{customerid}")
	public ResponseEntity<String > deleteCustomer(@PathVariable String customerid){
		boolean status = customercrudsevice.deleteCustomer(customerid);
		if(status) return ResponseEntity.ok("customer deleted successfully");
		return ResponseEntity.badRequest().body("customer does not found.");
	}
	
	@GetMapping("/customerfirstname/{firstname}")
	public ResponseEntity<List<CustomerDTO>> getCustomerFirstName(@PathVariable String firstname){
		List<CustomerDTO> customers = customercrudsevice.getCustomerFirstName(firstname);
		if(customers.isEmpty()) return ResponseEntity.noContent().build();
		return ResponseEntity.ok(customers);
	}
}
