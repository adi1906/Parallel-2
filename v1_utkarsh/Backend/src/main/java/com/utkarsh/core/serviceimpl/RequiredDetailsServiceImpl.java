package com.utkarsh.core.serviceimpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.AgentMasterDao;
import com.utkarsh.core.dao.DirectorMasterDao;
import com.utkarsh.core.dao.GlParamDao;
import com.utkarsh.core.dao.ShareMasterDao;
import com.utkarsh.core.dto.AgentDto;
import com.utkarsh.core.dto.DepositDetailsDto;
import com.utkarsh.core.dto.DirectorDto;
import com.utkarsh.core.dto.GeneralLedgerCodeDto;
import com.utkarsh.core.service.RequiredDetailsService;

@Service
public class RequiredDetailsServiceImpl implements RequiredDetailsService {

	@Autowired
	GlParamDao glParamDao;
	@Autowired
	AgentMasterDao agentMasterDao;
	@Autowired
	DirectorMasterDao directorMasterDao;
	@Autowired
	ShareMasterDao shareMasterDao;
	
	@Override
	public DepositDetailsDto allRequiredDetails(String glcode) {
		DepositDetailsDto depositDto = new DepositDetailsDto();
		List<GeneralLedgerCodeDto> ledgerDto = glParamDao.fetchLedgerDetails(glcode).stream().map(e -> {
			GeneralLedgerCodeDto dto = new GeneralLedgerCodeDto();
			dto.setGlcode((String) e[0]);
			dto.setGlname((String) e[1]);
			dto.setShortcode((String) e[2]);
			return dto;
		}).collect(Collectors.toList());

		List<AgentDto> agentDto = agentMasterDao.fetchAgentDetails().stream().map(e -> {
			AgentDto dto = new AgentDto();
			dto.setAgentName((String) e[0]);
			dto.setAgentCode((String) e[1]);
			return dto;
		}).collect(Collectors.toList());

		List<DirectorDto> directorDto = directorMasterDao.fetchDirectorDetails().stream().map(e -> {
			DirectorDto dto = new DirectorDto();
			dto.setDirectorCode(String.valueOf(e[0]));
			dto.setDirectorName((String) e[1]);
			return dto;
		}).collect(Collectors.toList());
		depositDto.setDirectors(directorDto);
		depositDto.setAgents(agentDto);
		depositDto.setGldetails(ledgerDto);
		return depositDto;
	}

	@Override
	public String searchByCustomerId(String customerId) {

		String accountNo = shareMasterDao.findAccountNoByCustomerId(customerId);

		if (accountNo == null) {
			return null;
		}
		return accountNo.length() > 8 ? accountNo.substring(accountNo.length() - 8) : accountNo;
	}

	@Override
	public ResponseEntity<String> getAccountNumber(String bankId, String branchId, String glCode) {

	    String accountNumber = glParamDao.getAccountNumber(bankId, branchId, glCode);
	    // accountNumber is assumed to be the running numeric part

	    int accNo = Integer.parseInt(accountNumber);
	    accNo = accNo + 1;

	    String newAccNo = String.format("%08d", accNo);

	    String finalAccountNumber = bankId + branchId + glCode + newAccNo;

	    return ResponseEntity.ok(finalAccountNumber);
	}
}