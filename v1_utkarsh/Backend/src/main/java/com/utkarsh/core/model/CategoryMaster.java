package com.utkarsh.core.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "category_master")
public class CategoryMaster {
	@Id
    @Column(name = "ccast_code", length = 2, nullable = false)
    private String ccastCode;

    @Column(name = "ccast_name", length = 20, nullable = false)
    private String ccastName;

	public CategoryMaster(String ccastCode, String ccastName) {
		super();
		this.ccastCode = ccastCode;
		this.ccastName = ccastName;
	}

	public CategoryMaster() {
		super();
	}

	public String getCcastCode() {
		return ccastCode;
	}

	public void setCcastCode(String ccastCode) {
		this.ccastCode = ccastCode;
	}

	public String getCcastName() {
		return ccastName;
	}

	public void setCcastName(String ccastName) {
		this.ccastName = ccastName;
	}


}
