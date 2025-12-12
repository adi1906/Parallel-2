package com.utkarsh.core.mapper;

import com.utkarsh.core.Enum.LocationType;
import com.utkarsh.core.dto.CustomerContactDTO;
import com.utkarsh.core.model.CustomerContact;

public class CustomerContactMapper {

	public static CustomerContact toEntity(CustomerContactDTO dto) {
		CustomerContact c = new CustomerContact();
		if (dto.getLocationType() != null)
		    c.setLocationType(LocationType.valueOf(dto.getLocationType().trim().toUpperCase()));

		if (dto.getResidenceType() != null)
		    c.setResidenceType(dto.getResidenceType());

		if (dto.getAddress() != null)
		    c.setAddress(dto.getAddress());

		if (dto.getPincode() != null)
		    c.setPincode(dto.getPincode());

		if (dto.getPhone1() != null)
		    c.setPhone1(dto.getPhone1());

		if (dto.getMobile1() != null)
		    c.setMobile1(dto.getMobile1());

		if (dto.getEmail() != null)
		    c.setEmail(dto.getEmail());
		return c;
	}
	
	public static void updateContactFields(CustomerContact existing, CustomerContact incoming) {

	    if (incoming.getLocationType() != null)
	        existing.setLocationType(incoming.getLocationType());

	    if (incoming.getResidenceType() != null)
	        existing.setResidenceType(incoming.getResidenceType());

	    if (incoming.getAddress() != null)
	        existing.setAddress(incoming.getAddress());

	    if (incoming.getPincode() != null)
	        existing.setPincode(incoming.getPincode());

	    if (incoming.getPhone1() != null)
	        existing.setPhone1(incoming.getPhone1());

	    if (incoming.getMobile1() != null)
	        existing.setMobile1(incoming.getMobile1());

	    if (incoming.getEmail() != null)
	        existing.setEmail(incoming.getEmail());
	}

}
