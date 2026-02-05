package com.utkarsh.core.service;

import org.jspecify.annotations.Nullable;
import org.springframework.http.ResponseEntity;

import com.utkarsh.core.dto.DepositDetailsDto;

public interface RequiredDetailsService {


	@Nullable
	DepositDetailsDto allRequiredDetails(String glcode);

	@Nullable
	String searchByCustomerId(String customerId);

	ResponseEntity<String> getAccountNumber(String bankId, String branchId, String glCode);
}
