package com.utkarsh.core.mapper;

import com.utkarsh.core.Enum.BloodGroup;
import com.utkarsh.core.Enum.Gender;
import com.utkarsh.core.Enum.MaritalStatus;
import com.utkarsh.core.dto.CustomerDTO;
import com.utkarsh.core.model.Customer;

public class CustomerMapper {

	public static Customer toEntity(CustomerDTO dto) {
		Customer c = new Customer();
		 c.setCustomerId(dto.getCustomerId());
	        c.setCustomerType(dto.getCustomerType());
	        c.setOpeningDate(dto.getOpeningDate());
	        c.setTitle(dto.getTitle());
	        c.setFirstName(dto.getFirstName());
	        c.setMiddleName(dto.getMiddleName());
	        c.setLastName(dto.getLastName());
	        c.setFatherOrHusbandName(dto.getFatherOrHusbandName());
	        c.setGender(Gender.valueOf(dto.getGender()));
	        c.setBirthDate(dto.getBirthDate());
	        c.setMaritalStatus(MaritalStatus.valueOf(dto.getMaritalStatus()));
	        c.setBloodGroup(BloodGroup.fromValue(dto.getBloodGroup()));
	        c.setReligionCode(dto.getReligionCode());
	        c.setCastCode(dto.getCastCode());
		
		return c;
	}
}
