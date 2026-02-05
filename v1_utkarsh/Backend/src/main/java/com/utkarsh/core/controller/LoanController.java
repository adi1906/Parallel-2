package com.utkarsh.core.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.utkarsh.core.service.LoanService;

@RestController
@RequestMapping("/loan/v1")
public class LoanController {

	@Autowired
	LoanService loanService;
	
	
	
}
