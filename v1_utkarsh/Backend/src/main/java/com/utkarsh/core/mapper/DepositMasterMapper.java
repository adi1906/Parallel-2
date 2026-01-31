package com.utkarsh.core.mapper;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;

import com.utkarsh.core.dto.DepositAccountRequest;
import com.utkarsh.core.model.DepositMaster;

@Service
public class DepositMasterMapper {

	/* ================= TO ENTITY ================= */
	public static DepositMaster toEntity(DepositAccountRequest dto, String accountNo) {
		if (dto == null)
			return null;

		DepositMaster entity = new DepositMaster();

		entity.setCaccountNo(accountNo);
		entity.setCjoint(dto.getJointAccount());
		entity.setCadd1(dto.getAddress());
		entity.setCphone(dto.getPhone());

		entity.setMemName(dto.getMemberNo());

		entity.setDstartDat(dto.getOpeningDate());
		entity.setDfirstDat(dto.getAsOnDate());

		entity.setCnomineenm(dto.getNomineeName());
		entity.setNmatuAmt(dto.getMaturityAmount());

		entity.setCfdReceip(dto.getDepositReceiptNo());

		entity.setCintTrfG(dto.getInterestLedgerNo());
		entity.setCintTrfGn(dto.getInterestLedgerName());
		entity.setCintTrfS(dto.getInterestAccountNo());
		entity.setCintTrfSn(dto.getInterestAccountName());

		entity.setCprintFd(dto.getIsPrinted() != null ? dto.getIsPrinted() : "N");
		entity.setCautoRene(dto.getAutoRenewal());

		entity.setCdirCode(dto.getDirectorCode());
		entity.setCdirName(dto.getDirectorName());

		entity.setIntrName(dto.getIntroducerName());
		entity.setIntrAdd1(dto.getIntroducerAddress());
		entity.setIntrCityc(dto.getIntroducerCity());
		entity.setIntrCityn(dto.getIntroducerCity());

		entity.setCprocRec1(dto.getIncludeInRecovery());
		entity.setCprocRec2(dto.getIsRecovery());

		entity.setCrelation(dto.getDepositType());
		entity.setAccName(dto.getCustomerName());

		entity.setSdueDate(dto.getMaturityDate());
		entity.setDendDat(dto.getMaturityDate());

		entity.setSintRate(dto.getInterestRate());
		entity.setFintRate(dto.getInterestRate());

		entity.setStodLimit(dto.getTempLoanLimit());
		entity.setDtodLimit(dto.getTempLoanLimit());
		entity.setStodInt(dto.getTempLoanInterestRate());

		entity.setSchqAllow(dto.getCheckBook());

		entity.setFdepoAmt(dto.getDepositAmount());
		entity.setSdepoAmt(dto.getSavingsAmount());

		entity.setThisDate(dto.getOpeningDate());
		entity.setCcityn(dto.getCity());

		entity.setCsplintrc(dto.getSpecialInstruction());
		entity.setCintDura(dto.getInterestPeriodMonths());
		entity.setCwint(dto.getWithInterest());

		entity.setCloanInfo(null);

		entity.setMemno(dto.getMemberNo());
		entity.setMemname(dto.getCustomerName());

		// ✅ SAFE null handling
		entity.setNmonth(dto.getTermMonths() != null ? dto.getTermMonths().toString() : "0");
		entity.setNday(dto.getTermDays() != null ? dto.getTermDays().toString() : "0");

		entity.setCustomerId(dto.getCustomerNumber());
		entity.setIsform15h(dto.getForm15H());
		entity.setChequebookflag(dto.getCheckBook());
		entity.setCcatagory(dto.getDepositType());

		entity.setCacode(null);
		entity.setCintCal(null);
		entity.setCidNo(null);

		// ✅ SAFE BigDecimal creation
		entity.setNintTranFrq(
			    dto.getInterestPeriodMonths() != null && !dto.getInterestPeriodMonths().trim().isEmpty()
			        ? new BigDecimal(dto.getInterestPeriodMonths().trim())
			        : BigDecimal.ZERO
			);

		entity.setLienmark("N");
		entity.setLoanamt(BigDecimal.ZERO);
		entity.setLoanaccno(null);

		entity.setSmsApply(dto.getSmsService());

		return entity;
	}
}
