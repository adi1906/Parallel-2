package com.utkarsh.core.serviceimpl;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.AgentMasterDao;
import com.utkarsh.core.dao.BranchDao;
import com.utkarsh.core.dao.CityMasterDao;
import com.utkarsh.core.dao.CustomerAddressDao;
import com.utkarsh.core.dao.CustomerMasterDao;
import com.utkarsh.core.dao.DepositeDao;
import com.utkarsh.core.dao.DirectorMasterDao;
import com.utkarsh.core.dao.GlParamDao;
import com.utkarsh.core.dao.ShareMasterDao;
import com.utkarsh.core.dto.AgentDto;
import com.utkarsh.core.dto.DepositDetailsDto;
import com.utkarsh.core.dto.DirectorDto;
import com.utkarsh.core.dto.GeneralLedgerCodeDto;
import com.utkarsh.core.dto.PersonalInfoDto;
import com.utkarsh.core.model.CustomerAddress;
import com.utkarsh.core.model.CustomerMaster;
import com.utkarsh.core.service.DepositeService;

@Service
public class DepositeServiceImpl implements DepositeService {

	@Autowired
	DepositeDao depositedao;
	@Autowired
	GlParamDao glParamDao;
	@Autowired
	AgentMasterDao agentMasterDao;
	@Autowired
	DirectorMasterDao directorMasterDao;
	@Autowired
	ShareMasterDao shareMasterDao;
	@Autowired
	CustomerAddressDao customerAddressDao;
	@Autowired
	CustomerMasterDao customerMasterDao;
	@Autowired
	CityMasterDao cityMasterDao;
	@Autowired
	BranchDao branchDao;
	
	@Override
	public @Nullable DepositDetailsDto allRequiredDetails() {
		DepositDetailsDto depositDto = new DepositDetailsDto();
		List<GeneralLedgerCodeDto> ledgerDto = glParamDao.fetchLedgerDetails().stream().map(e -> {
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
	public @Nullable String searchByCustomerId(String customerId) {

		String accountNo = shareMasterDao.findAccountNoByCustomerId(customerId);

		if (accountNo == null) {
			return null;
		}
		return accountNo.length() > 8 ? accountNo.substring(accountNo.length() - 8) : accountNo;
	}

	@Override
	public @Nullable PersonalInfoDto searchAddress(String customerId) {
		PersonalInfoDto dto = new PersonalInfoDto();
		Optional<CustomerMaster> customer = customerMasterDao.findByCustomerId(customerId);
		CustomerAddress customerAddress = customerAddressDao.findByCustomerId(customerId);
		int cityCode = Integer.parseInt(customerAddress.getPermanentCityOrVillage());
		String customerCity = cityMasterDao.findCityById(cityCode);

		dto.setAddress(customerAddress.getPermanentAddress());
		dto.setCity(customerCity);
		dto.setPhone(customerAddress.getLocalMobile1());
		
		Optional<CustomerMaster> intruducer = customerMasterDao.findByCustomerId(customer.get().getIntroducerId());
		if (intruducer != null) {
			CustomerAddress intruducerAddress = customerAddressDao.findByCustomerId(intruducer.get().getCustomerId());
			cityCode = Integer.parseInt(customerAddress.getPermanentCityOrVillage());
			String intuducerCity = cityMasterDao.findCityById(cityCode);
			dto.setIntroducerAddress(intruducerAddress.getPermanentAddress());
			dto.setIntroducerCity(intuducerCity);
			String introduceName = (intruducer.get().getFirstName() != null ? intruducer.get().getFirstName() : "")
					+ " " + (intruducer.get().getMiddleName() != null ? intruducer.get().getMiddleName() : "") + " "
					+ (intruducer.get().getLastName() != null ? intruducer.get().getLastName() : "");

			introduceName = introduceName.trim().replaceAll(" +", " "); // remove extra spaces

			dto.setIntroducerName(introduceName);
		}
		
//		dto.setAsOnDate(branchDao.getDate());
		return dto;
	}

	@Override
	public @Nullable LocalDate getStartDate(String branchId) {
		
		return branchDao.getStartDate(branchId);
	}

}
