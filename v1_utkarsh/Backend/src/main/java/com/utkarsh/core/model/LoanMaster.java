package com.utkarsh.core.model;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "loan_master")
public class LoanMaster {

    @Id
    @Column(name = "caccount_no", length = 20, nullable = false)
    private String caccountNo;

    @Column(name = "cust_id", length = 12, nullable = false)
    private String custId;

    @Column(name = "dir_code", length = 6)
    private String dirCode;

    @Column(name = "mem_no", length = 20)
    private String memNo;

    @Column(name = "memtype", length = 1)
    private String memtype;

    @Column(name = "relation", length = 45)
    private String relation;

    @Column(name = "sanction_amt", precision = 10, scale = 2, nullable = false)
    private BigDecimal sanctionAmt;

    @Column(name = "months", length = 3)
    private String months;

    @Column(name = "days", length = 3)
    private String days;

    // DATE fields
    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "install_type", length = 2)
    private String installType;

    @Column(name = "mor_month", length = 2)
    private String morMonth;

    @Column(name = "mor_day", length = 3)
    private String morDay;

    @Column(name = "first_inst_date")
    private LocalDate firstInstDate;

    @Column(name = "last_date", nullable = false)
    private LocalDate lastDate;

    @Column(name = "int_rate", precision = 10, scale = 2, nullable = false)
    private BigDecimal intRate;

    @Column(name = "install_amt", precision = 10, scale = 2)
    private BigDecimal installAmt;

    @Column(name = "proc_recovery", length = 1)
    private String procRecovery;

    @Column(name = "purpose_code", length = 6)
    private String purposeCode;

    @Column(name = "security_code", length = 6)
    private String securityCode;

    @Column(name = "priority_code", length = 6)
    private String priorityCode;

    @Column(name = "weaker_code", length = 6)
    private String weakerCode;

    @Column(name = "sanction_authority", length = 100)
    private String sanctionAuthority;

    @Column(name = "tharav_code", length = 6)
    private String tharavCode;

    @Column(name = "tharav_date")
    private LocalDate tharavDate;

    @Column(name = "special_instr", length = 200)
    private String specialInstr;

    @Column(name = "LCoborrower", length = 1)
    private String lCoborrower;

    @Column(name = "LGuarantor", length = 1)
    private String lGuarantor;

    @Column(name = "security_amt", precision = 14, scale = 2)
    private BigDecimal securityAmt;

    @Column(name = "depo_acc_no", length = 20)
    private String depoAccNo;

    @Column(name = "gold_rcpt_no", length = 20)
    private String goldRcptNo;

    @Column(name = "Secured", precision = 15, scale = 2)
    private BigDecimal secured;

    @Column(name = "Unsecured", precision = 15, scale = 2)
    private BigDecimal unsecured;

    @Column(name = "NOMINEE_ID", length = 20)
    private String nomineeId;

    @Column(name = "NOMINEE_NAME", length = 200)
    private String nomineeName;

    @Column(name = "SMS_APPLY", length = 1)
    private String smsApply;

    @Column(name = "Renewal_Flag", length = 1)
    private String renewalFlag;

    @Column(name = "Renewal_No", length = 20)
    private String renewalNo;
        

	public LoanMaster() {
		super();
	}

	public LoanMaster(String caccountNo, String custId, String dirCode, String memNo, String memtype, String relation,
			BigDecimal sanctionAmt, String months, String days, LocalDate startDate, String installType,
			String morMonth, String morDay, LocalDate firstInstDate, LocalDate lastDate, BigDecimal intRate,
			BigDecimal installAmt, String procRecovery, String purposeCode, String securityCode, String priorityCode,
			String weakerCode, String sanctionAuthority, String tharavCode, LocalDate tharavDate, String specialInstr,
			String lCoborrower, String lGuarantor, BigDecimal securityAmt, String depoAccNo, String goldRcptNo,
			BigDecimal secured, BigDecimal unsecured, String nomineeId, String nomineeName, String smsApply,
			String renewalFlag, String renewalNo) {
		super();
		this.caccountNo = caccountNo;
		this.custId = custId;
		this.dirCode = dirCode;
		this.memNo = memNo;
		this.memtype = memtype;
		this.relation = relation;
		this.sanctionAmt = sanctionAmt;
		this.months = months;
		this.days = days;
		this.startDate = startDate;
		this.installType = installType;
		this.morMonth = morMonth;
		this.morDay = morDay;
		this.firstInstDate = firstInstDate;
		this.lastDate = lastDate;
		this.intRate = intRate;
		this.installAmt = installAmt;
		this.procRecovery = procRecovery;
		this.purposeCode = purposeCode;
		this.securityCode = securityCode;
		this.priorityCode = priorityCode;
		this.weakerCode = weakerCode;
		this.sanctionAuthority = sanctionAuthority;
		this.tharavCode = tharavCode;
		this.tharavDate = tharavDate;
		this.specialInstr = specialInstr;
		this.lCoborrower = lCoborrower;
		this.lGuarantor = lGuarantor;
		this.securityAmt = securityAmt;
		this.depoAccNo = depoAccNo;
		this.goldRcptNo = goldRcptNo;
		this.secured = secured;
		this.unsecured = unsecured;
		this.nomineeId = nomineeId;
		this.nomineeName = nomineeName;
		this.smsApply = smsApply;
		this.renewalFlag = renewalFlag;
		this.renewalNo = renewalNo;
	}

	public String getCaccountNo() {
		return caccountNo;
	}

	public void setCaccountNo(String caccountNo) {
		this.caccountNo = caccountNo;
	}

	public String getCustId() {
		return custId;
	}

	public void setCustId(String custId) {
		this.custId = custId;
	}

	public String getDirCode() {
		return dirCode;
	}

	public void setDirCode(String dirCode) {
		this.dirCode = dirCode;
	}

	public String getMemNo() {
		return memNo;
	}

	public void setMemNo(String memNo) {
		this.memNo = memNo;
	}

	public String getMemtype() {
		return memtype;
	}

	public void setMemtype(String memtype) {
		this.memtype = memtype;
	}

	public String getRelation() {
		return relation;
	}

	public void setRelation(String relation) {
		this.relation = relation;
	}

	public BigDecimal getSanctionAmt() {
		return sanctionAmt;
	}

	public void setSanctionAmt(BigDecimal sanctionAmt) {
		this.sanctionAmt = sanctionAmt;
	}

	public String getMonths() {
		return months;
	}

	public void setMonths(String months) {
		this.months = months;
	}

	public String getDays() {
		return days;
	}

	public void setDays(String days) {
		this.days = days;
	}

	public LocalDate getStartDate() {
		return startDate;
	}

	public void setStartDate(LocalDate startDate) {
		this.startDate = startDate;
	}

	public String getInstallType() {
		return installType;
	}

	public void setInstallType(String installType) {
		this.installType = installType;
	}

	public String getMorMonth() {
		return morMonth;
	}

	public void setMorMonth(String morMonth) {
		this.morMonth = morMonth;
	}

	public String getMorDay() {
		return morDay;
	}

	public void setMorDay(String morDay) {
		this.morDay = morDay;
	}

	public LocalDate getFirstInstDate() {
		return firstInstDate;
	}

	public void setFirstInstDate(LocalDate firstInstDate) {
		this.firstInstDate = firstInstDate;
	}

	public LocalDate getLastDate() {
		return lastDate;
	}

	public void setLastDate(LocalDate lastDate) {
		this.lastDate = lastDate;
	}

	public BigDecimal getIntRate() {
		return intRate;
	}

	public void setIntRate(BigDecimal intRate) {
		this.intRate = intRate;
	}

	public BigDecimal getInstallAmt() {
		return installAmt;
	}

	public void setInstallAmt(BigDecimal installAmt) {
		this.installAmt = installAmt;
	}

	public String getProcRecovery() {
		return procRecovery;
	}

	public void setProcRecovery(String procRecovery) {
		this.procRecovery = procRecovery;
	}

	public String getPurposeCode() {
		return purposeCode;
	}

	public void setPurposeCode(String purposeCode) {
		this.purposeCode = purposeCode;
	}

	public String getSecurityCode() {
		return securityCode;
	}

	public void setSecurityCode(String securityCode) {
		this.securityCode = securityCode;
	}

	public String getPriorityCode() {
		return priorityCode;
	}

	public void setPriorityCode(String priorityCode) {
		this.priorityCode = priorityCode;
	}

	public String getWeakerCode() {
		return weakerCode;
	}

	public void setWeakerCode(String weakerCode) {
		this.weakerCode = weakerCode;
	}

	public String getSanctionAuthority() {
		return sanctionAuthority;
	}

	public void setSanctionAuthority(String sanctionAuthority) {
		this.sanctionAuthority = sanctionAuthority;
	}

	public String getTharavCode() {
		return tharavCode;
	}

	public void setTharavCode(String tharavCode) {
		this.tharavCode = tharavCode;
	}

	public LocalDate getTharavDate() {
		return tharavDate;
	}

	public void setTharavDate(LocalDate tharavDate) {
		this.tharavDate = tharavDate;
	}

	public String getSpecialInstr() {
		return specialInstr;
	}

	public void setSpecialInstr(String specialInstr) {
		this.specialInstr = specialInstr;
	}

	public String getlCoborrower() {
		return lCoborrower;
	}

	public void setlCoborrower(String lCoborrower) {
		this.lCoborrower = lCoborrower;
	}

	public String getlGuarantor() {
		return lGuarantor;
	}

	public void setlGuarantor(String lGuarantor) {
		this.lGuarantor = lGuarantor;
	}

	public BigDecimal getSecurityAmt() {
		return securityAmt;
	}

	public void setSecurityAmt(BigDecimal securityAmt) {
		this.securityAmt = securityAmt;
	}

	public String getDepoAccNo() {
		return depoAccNo;
	}

	public void setDepoAccNo(String depoAccNo) {
		this.depoAccNo = depoAccNo;
	}

	public String getGoldRcptNo() {
		return goldRcptNo;
	}

	public void setGoldRcptNo(String goldRcptNo) {
		this.goldRcptNo = goldRcptNo;
	}

	public BigDecimal getSecured() {
		return secured;
	}

	public void setSecured(BigDecimal secured) {
		this.secured = secured;
	}

	public BigDecimal getUnsecured() {
		return unsecured;
	}

	public void setUnsecured(BigDecimal unsecured) {
		this.unsecured = unsecured;
	}

	public String getNomineeId() {
		return nomineeId;
	}

	public void setNomineeId(String nomineeId) {
		this.nomineeId = nomineeId;
	}

	public String getNomineeName() {
		return nomineeName;
	}

	public void setNomineeName(String nomineeName) {
		this.nomineeName = nomineeName;
	}

	public String getSmsApply() {
		return smsApply;
	}

	public void setSmsApply(String smsApply) {
		this.smsApply = smsApply;
	}

	public String getRenewalFlag() {
		return renewalFlag;
	}

	public void setRenewalFlag(String renewalFlag) {
		this.renewalFlag = renewalFlag;
	}

	public String getRenewalNo() {
		return renewalNo;
	}

	public void setRenewalNo(String renewalNo) {
		this.renewalNo = renewalNo;
	}

    
}
