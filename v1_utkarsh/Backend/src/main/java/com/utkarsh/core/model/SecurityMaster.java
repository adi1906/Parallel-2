package com.utkarsh.core.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "security_master")
public class SecurityMaster {

	@Id
    @Column(name = "cs_code", length = 2, nullable = false)
    private String csCode;

    @Column(name = "cs_desc", length = 60, nullable = false)
    private String csDesc;

	public SecurityMaster() {
		super();
	}

	public SecurityMaster(String csCode, String csDesc) {
		super();
		this.csCode = csCode;
		this.csDesc = csDesc;
	}

	public String getCsCode() {
		return csCode;
	}

	public void setCsCode(String csCode) {
		this.csCode = csCode;
	}

	public String getCsDesc() {
		return csDesc;
	}

	public void setCsDesc(String csDesc) {
		this.csDesc = csDesc;
	}
    
    
}
