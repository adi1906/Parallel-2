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
@Table(name = "customer_occupation")
public class CustomerOccupation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "occupation_id")
    private Integer occupationId;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @Column(name = "occupation_code")
    private Integer occupationCode;

    @Column(name = "office_address", length = 200)
    private String officeAddress;

    @Column(name = "phone1", length = 20)
    private String phone1;

    @Column(name = "phone2", length = 20)
    private String phone2;

    @Column(name = "email", length = 45)
    private String email;

    @Column(name = "annual_income", length = 100)
    private String annualIncome;

    @Column(name = "net_worth", length = 20)
    private String netWorth;

	public CustomerOccupation() {
		super();
	}

	public CustomerOccupation(Integer occupationId, Customer customer, Integer occupationCode, String officeAddress,
			String phone1, String phone2, String email, String annualIncome, String netWorth) {
		super();
		this.occupationId = occupationId;
		this.customer = customer;
		this.occupationCode = occupationCode;
		this.officeAddress = officeAddress;
		this.phone1 = phone1;
		this.phone2 = phone2;
		this.email = email;
		this.annualIncome = annualIncome;
		this.netWorth = netWorth;
	}

	public Integer getOccupationId() {
		return occupationId;
	}

	public void setOccupationId(Integer occupationId) {
		this.occupationId = occupationId;
	}

	public Customer getCustomer() {
		return customer;
	}

	public void setCustomer(Customer customer) {
		this.customer = customer;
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
