package com.utkarsh.core.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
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
	
	@GetMapping("")
	public ResponseEntity<List<CustomerDTO>> getCustomers(){
		List<CustomerDTO> customers = customercrudsevice.getCustomers();
		if(customers.isEmpty()) return ResponseEntity.noContent().build();
		return ResponseEntity.ok(customers);
	}
	
	@PostMapping("/create")
	public ResponseEntity<String> createCustomer(@RequestBody CustomerCreateDTO dto) {
		boolean status = customercrudsevice.createCustomer(dto);
		if(status) return ResponseEntity.ok("Customer created successfully");

        return ResponseEntity.badRequest().body("Customer creation failed");
	}
	
	@GetMapping("/customerfirstname/{firstname}")
	public ResponseEntity<List<CustomerDTO>> getCustomerFirstName(@PathVariable String firstname){
		List<CustomerDTO> customers = customercrudsevice.getCustomerFirstName(firstname);
		if(customers.isEmpty()) return ResponseEntity.noContent().build();
		return ResponseEntity.ok(customers);
	}
	
	@GetMapping("/customerlastname/{lastname}")
	public ResponseEntity<List<CustomerDTO>> getCustomerLastName(@PathVariable String lastname){
		List<CustomerDTO> customers = customercrudsevice.getCustomerLastName(lastname);
		if(customers.isEmpty()) return ResponseEntity.noContent().build();
		return ResponseEntity.ok(customers);
	}
	
	@GetMapping("/customerid/{customerid}")
	public ResponseEntity<CustomerDTO> getCustomerId(@PathVariable String customerid){
		CustomerDTO customer = customercrudsevice.getCustomerId(customerid);
		if(customer!=null)return ResponseEntity.ok(customer);
		return ResponseEntity.noContent().build();
	}
	
	@DeleteMapping("/delete/{customerid}")
	public ResponseEntity<String > deleteCustomer(@PathVariable String customerid){
		boolean status = customercrudsevice.deleteCustomer(customerid);
		if(status) return ResponseEntity.ok("customer deleted successfully");
		return ResponseEntity.badRequest().body("customer does not found.");
	}
	
	@PatchMapping("/update")
	public ResponseEntity<String> updateCustomer(@RequestBody CustomerCreateDTO dto){
		boolean status = customercrudsevice.updateCustomer(dto);
		if(status) return ResponseEntity.ok("Updated successfully");
		else return ResponseEntity.ok("Customer does not exists");
	}
}
