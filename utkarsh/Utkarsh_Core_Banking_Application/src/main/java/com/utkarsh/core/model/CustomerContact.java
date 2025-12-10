package com.utkarsh.core.model;

import com.utkarsh.core.Enum.LocationType;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "customer_contact")
public class CustomerContact {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "contact_id")
    private Integer contactId;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @Enumerated(EnumType.STRING)
    @Column(name = "location_type")
    private LocationType locationType;

    @Column(name = "residence_type", length = 45)
    private String residenceType;

    @Column(name = "address", length = 200)
    private String address;

    @Column(name = "pincode", length = 6)
    private String pincode;

    @Column(name = "phone1", length = 20)
    private String phone1;

    @Column(name = "mobile1", length = 20)
    private String mobile1;

    @Column(name = "email", length = 45)
    private String email;

	public CustomerContact() {
		super();
	}

	public CustomerContact(Integer contactId, Customer customer, LocationType locationType,
			String residenceType, String address, String pincode, String phone1, String mobile1, String email) {
		super();
		this.contactId = contactId;
		this.customer = customer;
		this.locationType = locationType;
		this.residenceType = residenceType;
		this.address = address;
		this.pincode = pincode;
		this.phone1 = phone1;
		this.mobile1 = mobile1;
		this.email = email;
	}

	public Integer getContactId() {
		return contactId;
	}

	public void setContactId(Integer contactId) {
		this.contactId = contactId;
	}

	public Customer getCustomer() {
		return customer;
	}

	public void setCustomer(Customer customer) {
		this.customer = customer;
	}

	public LocationType getLocationType() {
		return locationType;
	}

	public void setLocationType(LocationType locationType) {
		this.locationType = locationType;
	}

	public String getResidenceType() {
		return residenceType;
	}

	public void setResidenceType(String residenceType) {
		this.residenceType = residenceType;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public String getPincode() {
		return pincode;
	}

	public void setPincode(String pincode) {
		this.pincode = pincode;
	}

	public String getPhone1() {
		return phone1;
	}

	public void setPhone1(String phone1) {
		this.phone1 = phone1;
	}

	public String getMobile1() {
		return mobile1;
	}

	public void setMobile1(String mobile1) {
		this.mobile1 = mobile1;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}
    
    
}

