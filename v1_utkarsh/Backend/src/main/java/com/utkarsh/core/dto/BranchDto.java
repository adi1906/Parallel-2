package com.utkarsh.core.dto;

public class BranchDto {
    private String cbranCode;
    private String cbranName;
    private String cbankCode;
    private String bankId;
    
    
	public String getBankId() {
		return bankId;
	}
	public void setBankId(String bankId) {
		this.bankId = bankId;
	}
	public String getCbranCode() {
		return cbranCode;
	}
	public void setCbranCode(String cbranCode) {
		this.cbranCode = cbranCode;
	}
	public String getCbranName() {
		return cbranName;
	}
	public void setCbranName(String cbranName) {
		this.cbranName = cbranName;
	}
	public String getCbankCode() {
		return cbankCode;
	}
	public void setCbankCode(String cbankCode) {
		this.cbankCode = cbankCode;
	}

    
}

