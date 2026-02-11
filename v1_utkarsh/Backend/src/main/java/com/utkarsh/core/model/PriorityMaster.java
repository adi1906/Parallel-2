package com.utkarsh.core.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "priority_master")
public class PriorityMaster {
	@Id
    @Column(name = "cpr_code", length = 2, nullable = false)
    private String cprCode;

    @Column(name = "cpr_desc", length = 60, nullable = false)
    private String cprDesc;

	public PriorityMaster(String cprCode, String cprDesc) {
		super();
		this.cprCode = cprCode;
		this.cprDesc = cprDesc;
	}

	public PriorityMaster() {
		super();
	}

	public String getCprCode() {
		return cprCode;
	}

	public void setCprCode(String cprCode) {
		this.cprCode = cprCode;
	}

	public String getCprDesc() {
		return cprDesc;
	}

	public void setCprDesc(String cprDesc) {
		this.cprDesc = cprDesc;
	}
    


}
