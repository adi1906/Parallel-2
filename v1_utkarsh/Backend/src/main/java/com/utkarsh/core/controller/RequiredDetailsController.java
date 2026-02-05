package com.utkarsh.core.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.utkarsh.core.dto.DepositDetailsDto;
import com.utkarsh.core.service.RequiredDetailsService;

@RestController
@RequestMapping("/reqdetails/v1")
public class RequiredDetailsController {

	@Autowired
	RequiredDetailsService requiredDetailsService;
	
	@GetMapping("/alldetails")
	public ResponseEntity<DepositDetailsDto> allRequiredDetails(@RequestParam String glcode) {
		return ResponseEntity.ok(requiredDetailsService.allRequiredDetails(glcode));
	}

	@GetMapping("/share")
	public ResponseEntity<String> searchCustomersShare(@RequestParam String customerId) {

		return ResponseEntity.ok(requiredDetailsService.searchByCustomerId(customerId));
	}
	
	@GetMapping("/accountnumber")
	public ResponseEntity<String> getAccountNumber(@RequestParam String bankId ,@RequestParam String branchId, @RequestParam String glCode){
		return requiredDetailsService.getAccountNumber(bankId,branchId,glCode);
	}

}
