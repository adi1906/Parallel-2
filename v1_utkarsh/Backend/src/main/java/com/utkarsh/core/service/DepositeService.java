package com.utkarsh.core.service;



import java.time.LocalDate;

import org.jspecify.annotations.Nullable;

import com.utkarsh.core.dto.DepositDetailsDto;
import com.utkarsh.core.dto.PersonalInfoDto;

public interface DepositeService {

	@Nullable
	DepositDetailsDto allRequiredDetails();

	@Nullable
	String searchByCustomerId(String customerId);

	@Nullable
	PersonalInfoDto searchAddress(String customerId);

	@Nullable
	LocalDate getStartDate(String branchId);

}
