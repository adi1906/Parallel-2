package com.utkarsh.core.controller;

import java.math.BigDecimal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.utkarsh.core.dto.LoanOtherInfoDto;
import com.utkarsh.core.service.LoanService;

@RestController
@RequestMapping("/loan/v1")
public class LoanController {

	@Autowired
	LoanService loanService;
	
	@GetMapping("/interest")
	public ResponseEntity<BigDecimal> getInterestRate(
			@RequestParam String dayOrMonth,
			@RequestParam String glCode,
			@RequestParam String amount,
			@RequestParam Integer forTime) {
		return ResponseEntity.ok(loanService.getInterestRate(glCode,forTime,amount,dayOrMonth));
	}
	@GetMapping("/otherinfo")
	public ResponseEntity<LoanOtherInfoDto> getLoanOtherDetails(){
	 return ResponseEntity.ok(loanService.getLoanOtherDetails());
	}
}
