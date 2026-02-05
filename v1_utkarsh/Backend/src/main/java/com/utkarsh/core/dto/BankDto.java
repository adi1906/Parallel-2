package com.utkarsh.core.dto;

public class BankDto {
	private String bankId;
    private String cbankCode;
    private String cbankName;
    
	public String getBankId() {
		return bankId;
	}
	public void setBankId(String bankId) {
		this.bankId = bankId;
	}
	public String getCbankCode() { return cbankCode; }
    public void setCbankCode(String cbankCode) { this.cbankCode = cbankCode; }

    public String getCbankName() { return cbankName; }
    public void setCbankName(String cbankName) { this.cbankName = cbankName; }
    
    
}
