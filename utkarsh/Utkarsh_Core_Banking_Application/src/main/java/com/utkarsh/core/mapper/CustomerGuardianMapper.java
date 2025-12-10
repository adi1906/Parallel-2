package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerGuardianDTO;
import com.utkarsh.core.model.CustomerGuardian;

public class CustomerGuardianMapper {

	public static CustomerGuardian toEntity(CustomerGuardianDTO dto) {
		CustomerGuardian g = new CustomerGuardian();
		  g.setGuardianName(dto.getGuardianName());
	        g.setAddress(dto.getAddress());
	        g.setPhone(dto.getPhone());
	        g.setEmail(dto.getEmail());
	        g.setRelationCode(dto.getRelationCode());
		return g;
	}
}
