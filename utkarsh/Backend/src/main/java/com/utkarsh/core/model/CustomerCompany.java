package com.utkarsh.core.model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "customer_company")
public class CustomerCompany {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "company_id")
    private Integer companyId;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @Column(name = "constitution", length = 45)
    private String constitution;

    @Column(name = "nature_of_business", length = 45)
    private String natureOfBusiness;

    @Column(name = "incorporation_date")
    private LocalDate incorporationDate;

    @Column(name = "address", length = 200)
    private String address;

    @Column(name = "phone1", length = 20)
    private String phone1;

    @Column(name = "phone2", length = 20)
    private String phone2;

    @Column(name = "fax", length = 20)
    private String fax;

    @Column(name = "email", length = 45)
    private String email;

    @Column(name = "website", length = 45)
    private String website;

    @Column(name = "pan_no", length = 20)
    private String panNo;

    @Column(name = "excise_no", length = 20)
    private String exciseNo;

    @Column(name = "sales_tax_no", length = 20)
    private String salesTaxNo;

    @Column(name = "tan_no", length = 20)
    private String tanNo;

    @Column(name = "num_directors", length = 5)
    private String numDirectors;

	public CustomerCompany() {
		super();
	}

	public CustomerCompany(Integer companyId, Customer customer, String constitution, String natureOfBusiness,
			LocalDate incorporationDate, String address, String phone1, String phone2, String fax, String email,
			String website, String panNo, String exciseNo, String salesTaxNo, String tanNo, String numDirectors) {
		super();
		this.companyId = companyId;
		this.customer = customer;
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

	public Integer getCompanyId() {
		return companyId;
	}

	public void setCompanyId(Integer companyId) {
		this.companyId = companyId;
	}

	public Customer getCustomer() {
		return customer;
	}

	public void setCustomer(Customer customer) {
		this.customer = customer;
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
