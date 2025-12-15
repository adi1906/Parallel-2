package com.utkarsh.core.mapper;

import com.utkarsh.core.Enum.BloodGroup;
import com.utkarsh.core.Enum.Gender;
import com.utkarsh.core.Enum.MaritalStatus;
import com.utkarsh.core.dto.CustomerDTO;
import com.utkarsh.core.model.Customer;

public class CustomerMapper {

	public static Customer toEntity(CustomerDTO dto) {
		Customer c = new Customer();
		if (dto.getCustomerId() != null)
		    c.setCustomerId(dto.getCustomerId());

		if (dto.getCustomerType() != null)
		    c.setCustomerType(dto.getCustomerType());

		if (dto.getOpeningDate() != null)
		    c.setOpeningDate(dto.getOpeningDate());

		if (dto.getTitle() != null)
		    c.setTitle(dto.getTitle());

		if (dto.getFirstName() != null)
		    c.setFirstName(dto.getFirstName());

		if (dto.getMiddleName() != null)
		    c.setMiddleName(dto.getMiddleName());

		if (dto.getLastName() != null)
		    c.setLastName(dto.getLastName());

		if (dto.getFatherOrHusbandName() != null)
		    c.setFatherOrHusbandName(dto.getFatherOrHusbandName());

		if (dto.getGender() != null)
		    c.setGender(Gender.valueOf(dto.getGender().trim().toUpperCase()));

		if (dto.getBirthDate() != null)
		    c.setBirthDate(dto.getBirthDate());

		if (dto.getMaritalStatus() != null)
		    c.setMaritalStatus(MaritalStatus.valueOf(dto.getMaritalStatus().trim().toUpperCase()));

		if (dto.getBloodGroup() != null)
		    c.setBloodGroup(BloodGroup.fromValue(dto.getBloodGroup().trim().toUpperCase()));

		if (dto.getReligionCode() != null)
		    c.setReligionCode(dto.getReligionCode());

		if (dto.getCastCode() != null)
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

	public static void updateCustomerFields(Customer existing, Customer incoming) {

	    if (incoming.getCustomerType() != null)
	        existing.setCustomerType(incoming.getCustomerType());

	    if (incoming.getOpeningDate() != null)
	        existing.setOpeningDate(incoming.getOpeningDate());

	    if (incoming.getTitle() != null)
	        existing.setTitle(incoming.getTitle());

	    if (incoming.getFirstName() != null)
	        existing.setFirstName(incoming.getFirstName());

	    if (incoming.getMiddleName() != null)
	        existing.setMiddleName(incoming.getMiddleName());

	    if (incoming.getLastName() != null)
	        existing.setLastName(incoming.getLastName());

	    if (incoming.getFatherOrHusbandName() != null)
	        existing.setFatherOrHusbandName(incoming.getFatherOrHusbandName());

	    if (incoming.getGender() != null)
	        existing.setGender(incoming.getGender());

	    if (incoming.getBirthDate() != null)
	        existing.setBirthDate(incoming.getBirthDate());

	    if (incoming.getMaritalStatus() != null)
	        existing.setMaritalStatus(incoming.getMaritalStatus());

	    if (incoming.getBloodGroup() != null)
	        existing.setBloodGroup(incoming.getBloodGroup());

	    if (incoming.getReligionCode() != null)
	        existing.setReligionCode(incoming.getReligionCode());

	    if (incoming.getCastCode() != null)
	        existing.setCastCode(incoming.getCastCode());
	}

}
