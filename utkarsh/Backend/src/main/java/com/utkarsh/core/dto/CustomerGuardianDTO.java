package com.utkarsh.core.dto;

public class CustomerGuardianDTO {

	  private String guardianName;
	    private String address;
	    private String phone;
	    private String email;
	    private Integer relationCode;
		public CustomerGuardianDTO() {
			super();
		}
		public CustomerGuardianDTO(String guardianName, String address, String phone, String email,
				Integer relationCode) {
			super();
			this.guardianName = guardianName;
			this.address = address;
			this.phone = phone;
			this.email = email;
			this.relationCode = relationCode;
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
