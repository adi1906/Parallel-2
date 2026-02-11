package com.utkarsh.core.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;


@Entity
@Table(name = "purpose_master")
public class PurposeMaster {

	@Id
    @Column(name = "cp_code", length = 2, nullable = false)
    private String cpCode;

    @Column(name = "cp_desc", length = 60, nullable = false)
    private String cpDesc;

	public PurposeMaster() {
		super();
	}

	public PurposeMaster(String cpCode, String cpDesc) {
		super();
		this.cpCode = cpCode;
		this.cpDesc = cpDesc;
	}

	public String getCpCode() {
		return cpCode;
	}

	public void setCpCode(String cpCode) {
		this.cpCode = cpCode;
	}

	public String getCpDesc() {
		return cpDesc;
	}

	public void setCpDesc(String cpDesc) {
		this.cpDesc = cpDesc;
	}
    
}
