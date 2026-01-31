package com.utkarsh.core.serviceimpl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.utkarsh.core.dao.AccountMasterDao;
import com.utkarsh.core.dao.AgentMasterDao;
import com.utkarsh.core.dao.BranchDao;
import com.utkarsh.core.dao.CityMasterDao;
import com.utkarsh.core.dao.CustomerAddressDao;
import com.utkarsh.core.dao.CustomerMasterDao;
import com.utkarsh.core.dao.DepositDao;
import com.utkarsh.core.dao.DepositInterestRateDao;
import com.utkarsh.core.dao.DirectorMasterDao;
import com.utkarsh.core.dao.GlParamDao;
import com.utkarsh.core.dao.JointCustomerMasterDao;
import com.utkarsh.core.dao.ShareMasterDao;
import com.utkarsh.core.dto.AgentDto;
import com.utkarsh.core.dto.DepositAccountRequest;
import com.utkarsh.core.dto.DepositDetailsDto;
import com.utkarsh.core.dto.DirectorDto;
import com.utkarsh.core.dto.GeneralLedgerCodeDto;
import com.utkarsh.core.dto.PersonalInfoDto;
import com.utkarsh.core.mapper.AccountMasterMapper;
import com.utkarsh.core.mapper.DepositMasterMapper;
import com.utkarsh.core.model.AccountMaster;
import com.utkarsh.core.model.CustomerAddress;
import com.utkarsh.core.model.CustomerMaster;
import com.utkarsh.core.model.DepositMaster;
import com.utkarsh.core.model.JointCustomerMaster;
import com.utkarsh.core.service.DepositService;

@Service
public class DepositServiceImpl implements DepositService {

	@Autowired
	DepositDao depositdao;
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
	@Autowired
	DepositInterestRateDao depositInterestRateDao;
	@Autowired
	AccountMasterDao accountMasterDao;
	@Autowired
	JointCustomerMasterDao jointCustomerMasterDao;

	@Override
	public DepositDetailsDto allRequiredDetails() {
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
	public String searchByCustomerId(String customerId) {

		String accountNo = shareMasterDao.findAccountNoByCustomerId(customerId);

		if (accountNo == null) {
			return null;
		}
		return accountNo.length() > 8 ? accountNo.substring(accountNo.length() - 8) : accountNo;
	}

	@Override
	public PersonalInfoDto searchAddress(String customerId) {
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
	public LocalDate getStartDate(String branchId) {

		return branchDao.getStartDate(branchId);
	}

	public BigDecimal getInterest(String glCode, Integer forTime, String dayOrMonth) {

		if ("D".equalsIgnoreCase(dayOrMonth)) {
			return depositInterestRateDao.getInterest(glCode, forTime, "D");
		}

		if ("M".equalsIgnoreCase(dayOrMonth)) {

			BigDecimal interestRate = depositInterestRateDao.getInterest(glCode, forTime, "M");

			if (interestRate != null) {
				return interestRate;
			}
			int days = forTime * 30;

			return depositInterestRateDao.getInterest(glCode, days, "D");
		}

		return BigDecimal.ZERO;
	}

	@Override
	public List<AccountMaster> searchAccounts(String branchId, String glCode, String searchBy, String searchValue,
			int limit) {

		if (searchValue == null || searchValue.trim().isEmpty()) {
			return accountMasterDao.findTop50ByGlCode(branchId, glCode);
		}

		List<AccountMaster> result;

		if ("accountNumber".equalsIgnoreCase(searchBy)) {
			result = accountMasterDao.searchByAccountNumber(branchId, glCode, searchValue);
		} else {
			result = accountMasterDao.searchByAccountName(branchId, glCode, searchValue);
		}

		// return only TOP N records
		return result.stream().limit(limit).toList();
	}

	@Override
	public BigDecimal getSavingsInterestRate(String glCode, String depositAmount) {

		if (depositAmount == null || depositAmount.trim().isEmpty()) {
			return null;
		}

		BigDecimal amount;
		try {
			amount = new BigDecimal(depositAmount.trim());
		} catch (NumberFormatException e) {
			throw new IllegalArgumentException("Invalid deposit amount: " + depositAmount);
		}

		return depositInterestRateDao.getSavingsInterestRate(glCode, amount);
	}

	@Override
	public BigDecimal getMaturityAmount(String glCode, String month, String days, String depositAmount,
			String frequency, String type, String interestRate) {

		BigDecimal principal = new BigDecimal(depositAmount);
		int months = (month == null || month.isBlank()) ? 0 : Integer.parseInt(month);
		int dayCount = (days == null || days.isBlank()) ? 0 : Integer.parseInt(days);
		int freq = (frequency == null || frequency.isBlank()) ? 0 : Integer.parseInt(frequency);

		/* ================= INTEREST RATE FROM FRONTEND ================= */
		BigDecimal rate = new BigDecimal(interestRate);

		// Senior citizen +0.5%
		if ("SENIOR".equalsIgnoreCase(type)) {
			rate = rate.add(BigDecimal.valueOf(0.5));
		}

		// Special offer +2%
		if ("SPECIAL".equalsIgnoreCase(type)) {
			rate = rate.add(BigDecimal.valueOf(2.0));
		}

		String interestType = glParamDao.getInterestType(glCode);
		if (interestType == null) {
			return principal;
		}

		interestType = interestType.toUpperCase();

		/* ================= SIMPLE INTEREST ================= */
		if ("S".equals(interestType)) {

			BigDecimal monthlyInterest = principal.multiply(rate).multiply(BigDecimal.valueOf(months))
					.divide(BigDecimal.valueOf(1200), 2, RoundingMode.HALF_UP);

			BigDecimal dailyInterest = principal.multiply(rate).multiply(BigDecimal.valueOf(dayCount))
					.divide(BigDecimal.valueOf(36500), 2, RoundingMode.HALF_UP);

			return principal.add(monthlyInterest).add(dailyInterest).setScale(0, RoundingMode.HALF_UP);
		}

		/* ================= COMPOUND INTEREST ================= */
		BigDecimal maturityAmount = principal;

		if (freq == 3) { // Quarterly
			int periods = months / 3;
			BigDecimal quarterlyRate = rate.divide(BigDecimal.valueOf(400), 10, RoundingMode.HALF_UP);

			for (int i = 0; i < periods; i++) {
				maturityAmount = maturityAmount.multiply(BigDecimal.ONE.add(quarterlyRate));
			}

		} else if (freq == 6) { // Half-Yearly
			int periods = months / 6;
			BigDecimal halfYearlyRate = rate.divide(BigDecimal.valueOf(200), 10, RoundingMode.HALF_UP);

			for (int i = 0; i < periods; i++) {
				maturityAmount = maturityAmount.multiply(BigDecimal.ONE.add(halfYearlyRate));
			}

		} else if (freq == 12) { // Yearly
			int periods = months / 12;
			BigDecimal yearlyRate = rate.divide(BigDecimal.valueOf(100), 10, RoundingMode.HALF_UP);

			for (int i = 0; i < periods; i++) {
				maturityAmount = maturityAmount.multiply(BigDecimal.ONE.add(yearlyRate));
			}
		}

		/* ================= REMAINING DAYS INTEREST ================= */
		BigDecimal remainingDayInterest = maturityAmount.multiply(rate).multiply(BigDecimal.valueOf(dayCount))
				.divide(BigDecimal.valueOf(36500), 2, RoundingMode.HALF_UP);

		return maturityAmount.add(remainingDayInterest).setScale(0, RoundingMode.HALF_UP);
	}

	@Override
	@Transactional(rollbackFor = Exception.class)
	public void createDepositAccount(DepositAccountRequest request) {
		try {
			// ===== Generate new account number =====
			String prefix = request.getBankId() + request.getBranchId() + request.getLedgerNo();
			String lastAccountNo = accountMasterDao.getLastAccountNo(prefix);

			String newAccountNo;
			if (lastAccountNo == null || lastAccountNo.isBlank()) {
				newAccountNo = prefix + "00000001";
			} else {
				String last8Digits = lastAccountNo.substring(lastAccountNo.length() - 8);
				long nextNumber = Long.parseLong(last8Digits) + 1;
				newAccountNo = prefix + String.format("%08d", nextNumber);
			}

			// ===== Map DTO to AccountMaster entity =====
			AccountMaster accountEntity = AccountMasterMapper.toEntity(request, newAccountNo);
			accountMasterDao.save(accountEntity);

			// ===== Map DTO to DepositMaster entity =====
			DepositMaster depositEntity = DepositMasterMapper.toEntity(request, newAccountNo);
			depositdao.save(depositEntity);
			String last8Digits = newAccountNo.substring(newAccountNo.length() - 8);

			glParamDao.updateLastAccountNo(
			        last8Digits,
			        request.getBankId(),
			        request.getBranchId(),
			        request.getLedgerNo()
			);

			
			 // ===== 4. Save JointCustomerMaster (DTO → ENTITY directly) =====
	        if (request.getJointcustomers() != null
	                && !request.getJointcustomers().isEmpty()) {

	            for (JointCustomerMaster joint : request.getJointcustomers()) {
	                joint.setCaccountNo(newAccountNo); // ⭐ inject generated account no
	            }

	            jointCustomerMasterDao.saveAll(request.getJointcustomers());
	        }

		} catch (Exception e) {
//			System.out.println("Deposit account creation failed" + e);
//			throw new RuntimeException("Deposit account creation failed", e);
			e.printStackTrace(); // 🔥 THIS IS CRITICAL
		    throw e;
		}
	}

}
