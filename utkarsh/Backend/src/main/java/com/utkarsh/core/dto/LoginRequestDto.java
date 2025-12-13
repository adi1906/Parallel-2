package com.utkarsh.core.dto;

public class LoginRequestDto {
	
	private String cpassword;
	private Integer cuserId; 
	private String fingerprint; // Base64 / encrypted template
	
	
	public LoginRequestDto(String cpassword, Integer cuserId, String fingerprint) {
		super();
		this.cpassword = cpassword;
		this.cuserId = cuserId;
		this.fingerprint = fingerprint;
	}

	public LoginRequestDto() {
		super();
	}
	 
	public String getCpassword() {
		return cpassword;
	}
	public void setCpassword(String cpassword) {
		this.cpassword = cpassword;
	}
	public Integer getCuserId() {
		return cuserId;
	}
	public void setCuserId(Integer cuserId) {
		this.cuserId = cuserId;
	}
	 public String getFingerprint() {
	        return fingerprint;
	    }

	    public void setFingerprint(String fingerprint) {
	        this.fingerprint = fingerprint;
	    }
}
