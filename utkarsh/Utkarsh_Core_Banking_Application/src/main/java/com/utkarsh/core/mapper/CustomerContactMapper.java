package com.utkarsh.core.mapper;

import com.utkarsh.core.Enum.LocationType;
import com.utkarsh.core.dto.CustomerContactDTO;
import com.utkarsh.core.model.CustomerContact;

public class CustomerContactMapper {

	public static CustomerContact toEntity(CustomerContactDTO dto) {
		CustomerContact c = new CustomerContact();
	        c.setLocationType(LocationType.valueOf(dto.getLocationType()));
	        c.setResidenceType(dto.getResidenceType());
	        c.setAddress(dto.getAddress());
	        c.setPincode(dto.getPincode());
	        c.setPhone1(dto.getPhone1());
	        c.setMobile1(dto.getMobile1());
	        c.setEmail(dto.getEmail());
		return c;
	}
}
