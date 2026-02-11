package com.utkarsh.core.dto;

import java.util.List;

import com.utkarsh.core.model.CategoryMaster;
import com.utkarsh.core.model.PriorityMaster;
import com.utkarsh.core.model.PurposeMaster;
import com.utkarsh.core.model.SecurityMaster;

public class LoanOtherInfoDto {

	public List<SecurityMaster> securities;
	public List<PurposeMaster> purposes;
	public List<PriorityMaster> priority;
	public List<CategoryMaster> category;
	
	private List<GeneralLedgerCodeDto> gldetails;

	public LoanOtherInfoDto() {
		super();
	}
	
	public LoanOtherInfoDto(List<SecurityMaster> securities, List<PurposeMaster> purposes,
			List<PriorityMaster> priority, List<CategoryMaster> category, List<GeneralLedgerCodeDto> gldetails) {
		super();
		this.securities = securities;
		this.purposes = purposes;
		this.priority = priority;
		this.category = category;
		this.gldetails = gldetails;
	}

	public List<SecurityMaster> getSecurities() {
		return securities;
	}
	public void setSecurities(List<SecurityMaster> securities) {
		this.securities = securities;
	}
	public List<PurposeMaster> getPurposes() {
		return purposes;
	}
	public void setPurposes(List<PurposeMaster> purposes) {
		this.purposes = purposes;
	}
	public List<PriorityMaster> getPriority() {
		return priority;
	}
	public void setPriority(List<PriorityMaster> priority) {
		this.priority = priority;
	}
	public List<CategoryMaster> getCategory() {
		return category;
	}
	public void setCategory(List<CategoryMaster> category) {
		this.category = category;
	}

	public List<GeneralLedgerCodeDto> getGldetails() {
		return gldetails;
	}

	public void setGldetails(List<GeneralLedgerCodeDto> gldetails) {
		this.gldetails = gldetails;
	}
	
	
	
	 
}