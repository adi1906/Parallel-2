package com.utkarsh.core.dto;

public class LoginRequestDto {
	
	private String cpassword;
	private Integer cuserId; 
	
	
	public LoginRequestDto(String cpassword, int cuserId) {
		super();
		this.cpassword = cpassword;
		this.cuserId = cuserId;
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
}
