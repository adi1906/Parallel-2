package com.utkarsh.core.dto;

public class CompanyContactKycDto {

	private String customerId;
    private String pincode;
    private String phoneNo1;
    private String phoneNo2;
    private String email;
    private String website;
    private String faxNo;
    private String panCardNo;
    private String exciseNo;
    private String tanNo;
    private String salesNo;
    private String kycDocName;
    private String kycDocNumber;
    private byte[] kycDocImage;

    public CompanyContactKycDto() {}

	public CompanyContactKycDto(String customerId, String pincode, String phoneNo1, String phoneNo2, String email,
			String website, String faxNo, String panCardNo, String exciseNo, String tanNo, String salesNo,
			String kycDocName, String kycDocNumber, byte[] kycDocImage) {
		super();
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
