package com.utkarsh.core.dto;

public class CustomerContactDTO {

	    private String locationType;
	    private String residenceType;
	    private String address;
	    private String pincode;
	    private String phone1;
	    private String mobile1;
	    private String email;
		public CustomerContactDTO() {
			super();
		}
		public CustomerContactDTO( String locationType, String residenceType, String address,
				String pincode, String phone1, String mobile1, String email) {
			super();
			this.locationType = locationType;
			this.residenceType = residenceType;
			this.address = address;
			this.pincode = pincode;
			this.phone1 = phone1;
			this.mobile1 = mobile1;
			this.email = email;
		}
		public String getLocationType() {
			return locationType;
		}
		public void setLocationType(String locationType) {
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
