package com.utkarsh.core.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.utkarsh.core.dto.AddressDto;
import com.utkarsh.core.dto.CompanyCreateRequestDTO;
import com.utkarsh.core.dto.CompanyFullViewDto;
import com.utkarsh.core.dto.CustomerCreateRequest;
import com.utkarsh.core.dto.CustomerFullViewDto;
import com.utkarsh.core.dto.CustomerUpdateRequest;
import com.utkarsh.core.service.CustomerCrudService;

@RestController
@RequestMapping("/customers/v1")
public class CustomerCrudController {

	@Autowired
	CustomerCrudService customercrudsevice;

	// CREATE CUSTOMER
	@PostMapping("/create/individual")
	public ResponseEntity<?> createIndividualCustomer(@RequestBody CustomerCreateRequest request) {
		return ResponseEntity.ok(customercrudsevice.createIndividualCustomer(request));
	}

	@PostMapping("/create/company")
	public ResponseEntity<?> createCompanyCustomer(@RequestBody CompanyCreateRequestDTO request) {

		return ResponseEntity.ok(customercrudsevice.createCompanyCustomer(request));
	}

	// UPDATE CUSTOMER
	@PatchMapping("/update/{customerId}")
	public ResponseEntity<?> updateCustomer(@PathVariable String customerId,
			@RequestBody CustomerUpdateRequest request) {

		return ResponseEntity.ok(Map.of("message",customercrudsevice.updateCustomer(customerId, request) ));
	}

	// GET CUSTOMER BY ID
	@GetMapping("/{customerId}")
	public ResponseEntity<?> getCustomer(@PathVariable String customerId) {
		return ResponseEntity.ok(customercrudsevice.getCustomer(customerId));
	}

	// GET ALL CUSTOMERS
	@GetMapping("")
	public ResponseEntity<?> getAllCustomers() {
		return ResponseEntity.ok(customercrudsevice.getAllCustomers());
	}

	// SEARCH BY FIRST NAME
	@GetMapping("/firstname/{firstName}")
	public ResponseEntity<?> searchByFirstName(@PathVariable String firstName) {
		return ResponseEntity.ok(customercrudsevice.searchByFirstName(firstName));
	}

	// SEARCH BY LAST NAME
	@GetMapping("/lastname/{lastName}")
	public ResponseEntity<?> searchByLastName(@PathVariable String lastName) {
		return ResponseEntity.ok(customercrudsevice.searchByLastName(lastName));
	}

	@GetMapping("/fullCustomer/{customerId}")
	public ResponseEntity<CustomerFullViewDto> getFullCustomer(@PathVariable String customerId) {
//    	CustomerFullViewDto ct= customercrudsevice.getFullCustomer(customerId);
//    	System.out.println(ct.getAssets());
		return ResponseEntity.ok(customercrudsevice.getFullCustomer(customerId));
	}

	// GET ALL COMPANYS
	@GetMapping("/fullCompany")
	public ResponseEntity<?> getAllCompanys() {

		return ResponseEntity.ok(customercrudsevice.getAllCompanys());
	}
	
	@GetMapping("/fullCompany/{customerId}")
	public ResponseEntity<CompanyFullViewDto> getFullCompanyData(@PathVariable String customerId)
	{
		return ResponseEntity.ok(customercrudsevice.getFullCompanyData(customerId));
	}
	
	@GetMapping("/address")
	public ResponseEntity<AddressDto> getAllAddress()
	{
		return ResponseEntity.ok(customercrudsevice.getAllAddress());
	}
	
	
}
