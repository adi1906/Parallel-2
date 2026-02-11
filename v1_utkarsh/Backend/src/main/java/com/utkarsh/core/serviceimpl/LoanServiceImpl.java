package com.utkarsh.core.serviceimpl;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.CategoryMasterDao;
import com.utkarsh.core.dao.DepositInterestRateDao;
import com.utkarsh.core.dao.GlParamDao;
import com.utkarsh.core.dao.LoanMasterDao;
import com.utkarsh.core.dao.PriorityMasterDao;
import com.utkarsh.core.dao.PurposeMasterDao;
import com.utkarsh.core.dao.SecurityMasterDao;
import com.utkarsh.core.dto.GeneralLedgerCodeDto;
import com.utkarsh.core.dto.LoanOtherInfoDto;
import com.utkarsh.core.model.CategoryMaster;
import com.utkarsh.core.model.PriorityMaster;
import com.utkarsh.core.model.PurposeMaster;
import com.utkarsh.core.model.SecurityMaster;
import com.utkarsh.core.service.LoanService;

@Service
public class LoanServiceImpl implements LoanService {

	@Autowired
	LoanMasterDao loanMasterDao;
	@Autowired
	DepositInterestRateDao depositInterestRateDao;
	@Autowired
	PurposeMasterDao purposeMasterDao;
	@Autowired
	SecurityMasterDao securityMasterDao;
	@Autowired
	PriorityMasterDao priorityMasterDao;
	@Autowired
	CategoryMasterDao categoryMasterDao;
	@Autowired
	GlParamDao glParamDao;
	@Override
	public BigDecimal getInterestRate(String glCode, Integer forTime, String amount, String dayOrMonth) {

		if ("D".equalsIgnoreCase(dayOrMonth)) {
			return depositInterestRateDao.getLoanInterestRate(glCode, forTime, "D", amount);
		}

		if ("M".equalsIgnoreCase(dayOrMonth)) {

			BigDecimal interestRate = depositInterestRateDao.getLoanInterestRate(glCode, forTime, "M", amount);

			if (interestRate != null) {
				return interestRate;
			}

			int days = forTime * 30;

			return depositInterestRateDao.getLoanInterestRate(glCode, days, "D", amount);
		}

		return BigDecimal.ZERO;
	}

	@Override
	public @Nullable List<PurposeMaster> getPurposeDetails() {
		return purposeMasterDao.findAll();
	}

	@Override
	public @Nullable List<SecurityMaster> getSecurityDetails() {
		return securityMasterDao.findAll();
	}

	@Override
	public @Nullable LoanOtherInfoDto getLoanOtherDetails() {
		List<SecurityMaster> securities = securityMasterDao.findAll();
		List<PurposeMaster>  purposes = purposeMasterDao.findAll();
		List<PriorityMaster> priorities = priorityMasterDao.findAll();
		List<CategoryMaster> categories = categoryMasterDao.findAll();
		List<GeneralLedgerCodeDto> ledgerDto = glParamDao.fetchLedgerDetails("23").stream().map(e -> {
			GeneralLedgerCodeDto dto = new GeneralLedgerCodeDto();
			dto.setGlcode((String) e[0]);
			dto.setGlname((String) e[1]);
			dto.setShortcode((String) e[2]);
			return dto;
		}).collect(Collectors.toList());
		LoanOtherInfoDto dto = new LoanOtherInfoDto();
		dto.setSecurities(securities);
		dto.setPurposes(purposes);
		dto.setCategory(categories);
		dto.setPriority(priorities);
		dto.setGldetails(ledgerDto);
		return dto;
	}

}
