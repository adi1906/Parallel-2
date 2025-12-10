package com.utkarsh.core.dto;

public class CustomerOccupationDTO {

	private Integer occupationCode;
    private String officeAddress;
    private String phone1;
    private String phone2;
    private String email;
    private String annualIncome;
    private String netWorth;
	public CustomerOccupationDTO() {
		super();
	}
	public CustomerOccupationDTO(Integer occupationCode, String officeAddress, String phone1, String phone2,
			String email, String annualIncome, String netWorth) {
		super();
		this.occupationCode = occupationCode;
		this.officeAddress = officeAddress;
		this.phone1 = phone1;
		this.phone2 = phone2;
		this.email = email;
		this.annualIncome = annualIncome;
		this.netWorth = netWorth;
	}
	public Integer getOccupationCode() {
		return occupationCode;
	}
	public void setOccupationCode(Integer occupationCode) {
		this.occupationCode = occupationCode;
	}
	public String getOfficeAddress() {
		return officeAddress;
	}
	public void setOfficeAddress(String officeAddress) {
		this.officeAddress = officeAddress;
	}
	public String getPhone1() {
		return phone1;
	}
	public void setPhone1(String phone1) {
		this.phone1 = phone1;
	}
	public String getPhone2() {
		return phone2;
	}
	public void setPhone2(String phone2) {
		this.phone2 = phone2;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getAnnualIncome() {
		return annualIncome;
	}
	public void setAnnualIncome(String annualIncome) {
		this.annualIncome = annualIncome;
	}
	public String getNetWorth() {
		return netWorth;
	}
	public void setNetWorth(String netWorth) {
		this.netWorth = netWorth;
	}
    
}
