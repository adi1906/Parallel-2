package com.utkarsh.core.dto;

import java.time.LocalDate;

public class CustomerDTO {
	
	private String customerId;
    private String customerType;
    private LocalDate openingDate;
    private String title;
    private String firstName;
    private String middleName;
    private String lastName;
    private String fatherOrHusbandName;
    private String gender;
    private LocalDate birthDate;
    private String maritalStatus;
    private String bloodGroup;
    private String religionCode;
    private String castCode;
    
	public CustomerDTO() {
		super();
	}
	
	public CustomerDTO(String customerId, String customerType, LocalDate openingDate, String title, String firstName,
			String middleName, String lastName, String fatherOrHusbandName, String gender, LocalDate birthDate,
			String maritalStatus, String bloodGroup, String religionCode, String castCode) {
		super();
		this.customerId = customerId;
		this.customerType = customerType;
		this.openingDate = openingDate;
		this.title = title;
		this.firstName = firstName;
		this.middleName = middleName;
		this.lastName = lastName;
		this.fatherOrHusbandName = fatherOrHusbandName;
		this.gender = gender;
		this.birthDate = birthDate;
		this.maritalStatus = maritalStatus;
		this.bloodGroup = bloodGroup;
		this.religionCode = religionCode;
		this.castCode = castCode;
	}

	public String getCustomerId() {
		return customerId;
	}
	public void setCustomerId(String customerId) {
		this.customerId = customerId;
	}
	public String getCustomerType() {
		return customerType;
	}
	public void setCustomerType(String customerType) {
		this.customerType = customerType;
	}
	public LocalDate getOpeningDate() {
		return openingDate;
	}
	public void setOpeningDate(LocalDate openingDate) {
		this.openingDate = openingDate;
	}
	public String getTitle() {
		return title;
	}
	public void setTitle(String title) {
		this.title = title;
	}
	public String getFirstName() {
		return firstName;
	}
	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}
	public String getMiddleName() {
		return middleName;
	}
	public void setMiddleName(String middleName) {
		this.middleName = middleName;
	}
	public String getLastName() {
		return lastName;
	}
	public void setLastName(String lastName) {
		this.lastName = lastName;
	}
	public String getFatherOrHusbandName() {
		return fatherOrHusbandName;
	}
	public void setFatherOrHusbandName(String fatherOrHusbandName) {
		this.fatherOrHusbandName = fatherOrHusbandName;
	}
	public String getGender() {
		return gender;
	}
	public void setGender(String gender) {
		this.gender = gender;
	}
	public LocalDate getBirthDate() {
		return birthDate;
	}
	public void setBirthDate(LocalDate birthDate) {
		this.birthDate = birthDate;
	}
	public String getMaritalStatus() {
		return maritalStatus;
	}
	public void setMaritalStatus(String maritalStatus) {
		this.maritalStatus = maritalStatus;
	}
	public String getBloodGroup() {
		return bloodGroup;
	}
	public void setBloodGroup(String bloodGroup) {
		this.bloodGroup = bloodGroup;
	}
	public String getReligionCode() {
		return religionCode;
	}
	public void setReligionCode(String religionCode) {
		this.religionCode = religionCode;
	}
	public String getCastCode() {
		return castCode;
	}
	public void setCastCode(String castCode) {
		this.castCode = castCode;
	}
    
    
}
