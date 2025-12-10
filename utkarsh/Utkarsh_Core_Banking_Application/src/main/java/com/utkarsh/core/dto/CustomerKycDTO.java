package com.utkarsh.core.dto;

public class CustomerKycDTO {

	  private String panNo;
	    private String aadhaarNo;
	    private String photo;
	    private String signature;
		public CustomerKycDTO(String panNo, String aadhaarNo, String photo, String signature) {
			super();
			this.panNo = panNo;
			this.aadhaarNo = aadhaarNo;
			this.photo = photo;
			this.signature = signature;
		}
		public CustomerKycDTO() {
			super();
		}
		public String getPanNo() {
			return panNo;
		}
		public void setPanNo(String panNo) {
			this.panNo = panNo;
		}
		public String getAadhaarNo() {
			return aadhaarNo;
		}
		public void setAadhaarNo(String aadhaarNo) {
			this.aadhaarNo = aadhaarNo;
		}
		public String getPhoto() {
			return photo;
		}
		public void setPhoto(String photo) {
			this.photo = photo;
		}
		public String getSignature() {
			return signature;
		}
		public void setSignature(String signature) {
			this.signature = signature;
		}
	    
}
