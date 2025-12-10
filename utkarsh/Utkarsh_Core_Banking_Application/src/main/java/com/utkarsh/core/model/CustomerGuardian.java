package com.utkarsh.core.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "customer_guardian")
public class CustomerGuardian {

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "guardian_id")
    private Integer guardianId;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @Column(name = "guardian_name", length = 45)
    private String guardianName;

    @Column(name = "address", length = 100)
    private String address;

    @Column(name = "phone", length = 40)
    private String phone;

    @Column(name = "email", length = 45)
    private String email;

    @Column(name = "relation_code")
    private Integer relationCode;
    
    public CustomerGuardian() {
		super();
	}

	public CustomerGuardian(Integer guardianId, Customer customer, String guardianName, String address, String phone,
			String email, Integer relationCode) {
		super();
		this.guardianId = guardianId;
		this.customer = customer;
		this.guardianName = guardianName;
		this.address = address;
		this.phone = phone;
		this.email = email;
		this.relationCode = relationCode;
	}

	public Integer getGuardianId() {
		return guardianId;
	}

	public void setGuardianId(Integer guardianId) {
		this.guardianId = guardianId;
	}

	public Customer getCustomer() {
		return customer;
	}

	public void setCustomer(Customer customer) {
		this.customer = customer;
	}

	public String getGuardianName() {
		return guardianName;
	}

	public void setGuardianName(String guardianName) {
		this.guardianName = guardianName;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public Integer getRelationCode() {
		return relationCode;
	}

	public void setRelationCode(Integer relationCode) {
		this.relationCode = relationCode;
	}
    
}

