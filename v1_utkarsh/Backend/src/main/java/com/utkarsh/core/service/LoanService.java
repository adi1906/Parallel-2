package com.utkarsh.core.service;

import java.math.BigDecimal;
import java.util.List;

import org.jspecify.annotations.Nullable;

import com.utkarsh.core.dto.LoanOtherInfoDto;
import com.utkarsh.core.model.PurposeMaster;
import com.utkarsh.core.model.SecurityMaster;

public interface LoanService {

	@Nullable
	BigDecimal getInterestRate(String glCode, Integer forTime, String amount, String dayOrMonth);

	@Nullable
	List<PurposeMaster> getPurposeDetails();
	@Nullable
	List<SecurityMaster> getSecurityDetails();

	@Nullable
	LoanOtherInfoDto getLoanOtherDetails();

}
