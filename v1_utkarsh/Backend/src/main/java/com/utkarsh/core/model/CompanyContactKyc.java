package com.utkarsh.core.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;

@Entity
@Table(name = "company_contact_kyc")
public class CompanyContactKyc {

    @Id
    @Column(name = "customer_id", length = 12, nullable = false)
    private String customerId;

    @Column(name = "pincode", length = 10)
    private String pincode;

    @Column(name = "phone_no_1", length = 15)
    private String phoneNo1;

    @Column(name = "phone_no_2", length = 15)
    private String phoneNo2;

    @Column(name = "email", length = 100)
    private String email;

    @Column(name = "website", length = 100)
    private String website;

    @Column(name = "fax_no", length = 20)
    private String faxNo;

    @Column(name = "pan_card_no", length = 20)
    private String panCardNo;

    @Column(name = "excise_no", length = 30)
    private String exciseNo;

    @Column(name = "tan_no", length = 20)
    private String tanNo;

    @Column(name = "sales_no", length = 30)
    private String salesNo;

    @Column(name = "kyc_doc_name", length = 100)
    private String kycDocName;

    @Column(name = "kyc_doc_number", length = 50)
    private String kycDocNumber;

    @Lob
    @Column(name = "kyc_doc_image")
    private byte[] kycDocImage;

    public CompanyContactKyc() {
        super();
    }

    public CompanyContactKyc(String customerId, String pincode, String phoneNo1, String phoneNo2,
                             String email, String website, String faxNo, String panCardNo,
                             String exciseNo, String tanNo, String salesNo,
                             String kycDocName, String kycDocNumber, byte[] kycDocImage) {
        this.customerId = customerId;
        this.pincode = pincode;
        this.phoneNo1 = phoneNo1;
        this.phoneNo2 = phoneNo2;
        this.email = email;
        this.website = website;
        this.faxNo = faxNo;
        this.panCardNo = panCardNo;
        this.exciseNo = exciseNo;
        this.tanNo = tanNo;
        this.salesNo = salesNo;
        this.kycDocName = kycDocName;
        this.kycDocNumber = kycDocNumber;
        this.kycDocImage = kycDocImage;
    }

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public String getPincode() {
        return pincode;
    }

    public void setPincode(String pincode) {
        this.pincode = pincode;
    }

    public String getPhoneNo1() {
        return phoneNo1;
    }

    public void setPhoneNo1(String phoneNo1) {
        this.phoneNo1 = phoneNo1;
    }

    public String getPhoneNo2() {
        return phoneNo2;
    }

    public void setPhoneNo2(String phoneNo2) {
        this.phoneNo2 = phoneNo2;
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

    public String getFaxNo() {
        return faxNo;
    }

    public void setFaxNo(String faxNo) {
        this.faxNo = faxNo;
    }

    public String getPanCardNo() {
        return panCardNo;
    }

    public void setPanCardNo(String panCardNo) {
        this.panCardNo = panCardNo;
    }

    public String getExciseNo() {
        return exciseNo;
    }

    public void setExciseNo(String exciseNo) {
        this.exciseNo = exciseNo;
    }

    public String getTanNo() {
        return tanNo;
    }

    public void setTanNo(String tanNo) {
        this.tanNo = tanNo;
    }

    public String getSalesNo() {
        return salesNo;
    }

    public void setSalesNo(String salesNo) {
        this.salesNo = salesNo;
    }

    public String getKycDocName() {
        return kycDocName;
    }

    public void setKycDocName(String kycDocName) {
        this.kycDocName = kycDocName;
    }

    public String getKycDocNumber() {
        return kycDocNumber;
    }

    public void setKycDocNumber(String kycDocNumber) {
        this.kycDocNumber = kycDocNumber;
    }

    public byte[] getKycDocImage() {
        return kycDocImage;
    }

    public void setKycDocImage(byte[] kycDocImage) {
        this.kycDocImage = kycDocImage;
    }
}
