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

	
	public static CustomerDTO toDTO(Customer c) {
        CustomerDTO dto = new CustomerDTO();
        dto.setCustomerId(c.getCustomerId());
        dto.setCustomerType(c.getCustomerType());
        dto.setOpeningDate(c.getOpeningDate());
        dto.setTitle(c.getTitle());
        dto.setFirstName(c.getFirstName());
        dto.setMiddleName(c.getMiddleName());
        dto.setLastName(c.getLastName());
        dto.setFatherOrHusbandName(c.getFatherOrHusbandName());
        dto.setGender(c.getGender().name());
        dto.setBirthDate(c.getBirthDate());
        dto.setMaritalStatus(c.getMaritalStatus().name());
        dto.setBloodGroup(c.getBloodGroup().name());
        dto.setReligionCode(c.getReligionCode());
        dto.setCastCode(c.getCastCode());
        return dto;
    }

}
