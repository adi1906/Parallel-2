package com.utkarsh.core.dto;

import java.time.LocalDate;

public class CustomerCompanyDTO {

	private String constitution;
    private String natureOfBusiness;
    private LocalDate incorporationDate;
    private String address;
    private String phone1;
    private String phone2;
    private String fax;
    private String email;
    private String website;
    private String panNo;
    private String exciseNo;
    private String salesTaxNo;
    private String tanNo;
    private String numDirectors;   
	public CustomerCompanyDTO(String constitution, String natureOfBusiness, LocalDate incorporationDate, String address,
			String phone1, String phone2, String fax, String email, String website, String panNo, String exciseNo,
			String salesTaxNo, String tanNo, String numDirectors) {
		super();
		this.constitution = constitution;
		this.natureOfBusiness = natureOfBusiness;
		this.incorporationDate = incorporationDate;
		this.address = address;
		this.phone1 = phone1;
		this.phone2 = phone2;
		this.fax = fax;
		this.email = email;
		this.website = website;
		this.panNo = panNo;
		this.exciseNo = exciseNo;
		this.salesTaxNo = salesTaxNo;
		this.tanNo = tanNo;
		this.numDirectors = numDirectors;
	}
	public CustomerCompanyDTO() {
		super();
	}
	public String getConstitution() {
		return constitution;
	}
	public void setConstitution(String constitution) {
		this.constitution = constitution;
	}
	public String getNatureOfBusiness() {
		return natureOfBusiness;
	}
	public void setNatureOfBusiness(String natureOfBusiness) {
		this.natureOfBusiness = natureOfBusiness;
	}
	public LocalDate getIncorporationDate() {
		return incorporationDate;
	}
	public void setIncorporationDate(LocalDate incorporationDate) {
		this.incorporationDate = incorporationDate;
	}
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		this.address = address;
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
	public String getFax() {
		return fax;
	}
	public void setFax(String fax) {
		this.fax = fax;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getWebsite() {
		return website;
	}
	public void setWebsite(String website) {
		this.website = website;
	}
	public String getPanNo() {
		return panNo;
	}
	public void setPanNo(String panNo) {
		this.panNo = panNo;
	}
	public String getExciseNo() {
		return exciseNo;
	}
	public void setExciseNo(String exciseNo) {
		this.exciseNo = exciseNo;
	}
	public String getSalesTaxNo() {
		return salesTaxNo;
	}
	public void setSalesTaxNo(String salesTaxNo) {
		this.salesTaxNo = salesTaxNo;
	}
	public String getTanNo() {
		return tanNo;
	}
	public void setTanNo(String tanNo) {
		this.tanNo = tanNo;
	}
	public String getNumDirectors() {
		return numDirectors;
	}
	public void setNumDirectors(String numDirectors) {
		this.numDirectors = numDirectors;
	}
    
    
}
