package com.utkarsh.core.model;

import java.time.LocalDate;
import java.util.List;

import com.utkarsh.core.Enum.BloodGroup;
import com.utkarsh.core.Enum.Gender;
import com.utkarsh.core.Enum.MaritalStatus;
import com.utkarsh.core.converter.BloodGroupConverter;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "customer")
public class Customer {

    @Id
    @Column(name = "customer_id", length = 12, nullable = false)
    private String customerId;

    @Column(name = "customer_type", length = 1)
    private String customerType;

    @Column(name = "opening_date")
    private LocalDate openingDate;

    @Column(name = "title", length = 10)
    private String title;

    @Column(name = "first_name", length = 100)
    private String firstName;

    @Column(name = "middle_name", length = 100)
    private String middleName;

    @Column(name = "last_name", length = 100)
    private String lastName;

    @Column(name = "father_or_husband_name", length = 100)
    private String fatherOrHusbandName;

    @Enumerated(EnumType.STRING)
    @Column(name = "gender")
    private Gender gender;

    @Column(name = "birth_date")
    private LocalDate birthDate;

    @Enumerated(EnumType.STRING)
    @Column(name = "marital_status")
    private MaritalStatus maritalStatus;

    @Convert(converter = BloodGroupConverter.class)
    @Column(name = "blood_group")
    private BloodGroup bloodGroup;

    @Column(name = "religion_code", length = 4)
    private String religionCode;

    @Column(name = "cast_code", length = 4)
    private String castCode;

    // ✅ Relationships
    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<CustomerKyc> kycList;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<CustomerAudit> auditList;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<CustomerCompany> companyList;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<CustomerContact> contactList;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<CustomerGuardian> guardianList;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<CustomerOccupation> occupationList;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<CustomerProperty> propertyList;

    public Customer() {}

	public Customer(String customerId, String customerType, LocalDate openingDate, String title, String firstName,
			String middleName, String lastName, String fatherOrHusbandName, Gender gender, LocalDate birthDate,
			MaritalStatus maritalStatus, BloodGroup bloodGroup, String religionCode, String castCode,
			List<CustomerKyc> kycList, List<CustomerAudit> auditList, List<CustomerCompany> companyList,
			List<CustomerContact> contactList, List<CustomerGuardian> guardianList,
			List<CustomerOccupation> occupationList, List<CustomerProperty> propertyList) {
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
		this.kycList = kycList;
		this.auditList = auditList;
		this.companyList = companyList;
		this.contactList = contactList;
		this.guardianList = guardianList;
		this.occupationList = occupationList;
		this.propertyList = propertyList;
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

	public Gender getGender() {
		return gender;
	}

	public void setGender(Gender gender) {
		this.gender = gender;
	}

	public LocalDate getBirthDate() {
		return birthDate;
	}

	public void setBirthDate(LocalDate birthDate) {
		this.birthDate = birthDate;
	}

	public MaritalStatus getMaritalStatus() {
		return maritalStatus;
	}

	public void setMaritalStatus(MaritalStatus maritalStatus) {
		this.maritalStatus = maritalStatus;
	}

	public BloodGroup getBloodGroup() {
		return bloodGroup;
	}

	public void setBloodGroup(BloodGroup bloodGroup) {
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

	public List<CustomerKyc> getKycList() {
		return kycList;
	}

	public void setKycList(List<CustomerKyc> kycList) {
		this.kycList = kycList;
	}

	public List<CustomerAudit> getAuditList() {
		return auditList;
	}

	public void setAuditList(List<CustomerAudit> auditList) {
		this.auditList = auditList;
	}

	public List<CustomerCompany> getCompanyList() {
		return companyList;
	}

	public void setCompanyList(List<CustomerCompany> companyList) {
		this.companyList = companyList;
	}

	public List<CustomerContact> getContactList() {
		return contactList;
	}

	public void setContactList(List<CustomerContact> contactList) {
		this.contactList = contactList;
	}

	public List<CustomerGuardian> getGuardianList() {
		return guardianList;
	}

	public void setGuardianList(List<CustomerGuardian> guardianList) {
		this.guardianList = guardianList;
	}

	public List<CustomerOccupation> getOccupationList() {
		return occupationList;
	}

	public void setOccupationList(List<CustomerOccupation> occupationList) {
		this.occupationList = occupationList;
	}

	public List<CustomerProperty> getPropertyList() {
		return propertyList;
	}

	public void setPropertyList(List<CustomerProperty> propertyList) {
		this.propertyList = propertyList;
	}
    
}
