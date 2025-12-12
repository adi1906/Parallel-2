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
@Table(name = "customer_audit")
public class CustomerAudit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "audit_id")
    private Integer auditId;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @Column(name = "user_id")
    private Integer userId;

    @Column(name = "user_datetime", length = 100)
    private String userDateTime;

    @Column(name = "officer_id", length = 3)
    private String officerId;

    @Column(name = "officer_datetime", length = 100)
    private String officerDateTime;

	public CustomerAudit() {
		super();
	}

	public CustomerAudit(Integer auditId, Customer customer, Integer userId, String userDateTime, String officerId,
			String officerDateTime) {
		super();
		this.auditId = auditId;
		this.customer = customer;
		this.userId = userId;
		this.userDateTime = userDateTime;
		this.officerId = officerId;
		this.officerDateTime = officerDateTime;
	}

	public Integer getAuditId() {
		return auditId;
	}

	public void setAuditId(Integer auditId) {
		this.auditId = auditId;
	}

	public Customer getCustomer() {
		return customer;
	}

	public void setCustomer(Customer customer) {
		this.customer = customer;
	}

	public Integer getUserId() {
		return userId;
	}

	public void setUserId(Integer userId) {
		this.userId = userId;
	}

	public String getUserDateTime() {
		return userDateTime;
	}

	public void setUserDateTime(String userDateTime) {
		this.userDateTime = userDateTime;
	}

	public String getOfficerId() {
		return officerId;
	}

	public void setOfficerId(String officerId) {
		this.officerId = officerId;
	}

	public String getOfficerDateTime() {
		return officerDateTime;
	}

	public void setOfficerDateTime(String officerDateTime) {
		this.officerDateTime = officerDateTime;
	}
    
    
}
