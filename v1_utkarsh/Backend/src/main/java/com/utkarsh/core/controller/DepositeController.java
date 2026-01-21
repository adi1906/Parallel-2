package com.utkarsh.core.controller;


import java.time.LocalDate;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.utkarsh.core.dto.DepositDetailsDto;
import com.utkarsh.core.dto.PersonalInfoDto;
import com.utkarsh.core.service.DepositeService;

@RestController
@RequestMapping("/deposite/v1")
public class DepositeController {

	@Autowired
	DepositeService depositeservice;

	@GetMapping("/alldetails")
	public ResponseEntity<DepositDetailsDto> allRequiredDetails() {
		return ResponseEntity.ok(depositeservice.allRequiredDetails());
	}

	@GetMapping("/share")
	public ResponseEntity<String> searchCustomersShare(@RequestParam String customerId) {

		return ResponseEntity.ok(depositeservice.searchByCustomerId(customerId));
	}
	
	@GetMapping("/address")
	public ResponseEntity<PersonalInfoDto> searchCustomerAddress(@RequestParam String customerId){
		return ResponseEntity.ok(depositeservice.searchAddress(customerId));
	}

	@GetMapping("/startdate")
	public ResponseEntity<LocalDate> getStartDate(@RequestParam String branchId){
		return ResponseEntity.ok(depositeservice.getStartDate(branchId));
	}
}
