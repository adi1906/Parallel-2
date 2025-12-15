package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerGuardianDTO;
import com.utkarsh.core.model.CustomerGuardian;

public class CustomerGuardianMapper {

	public static CustomerGuardian toEntity(CustomerGuardianDTO dto) {
		CustomerGuardian g = new CustomerGuardian();
		if (dto.getGuardianName() != null)
		    g.setGuardianName(dto.getGuardianName());

		if (dto.getAddress() != null)
		    g.setAddress(dto.getAddress());

		if (dto.getPhone() != null)
		    g.setPhone(dto.getPhone());

		if (dto.getEmail() != null)
		    g.setEmail(dto.getEmail());

		if (dto.getRelationCode() != null)
		    g.setRelationCode(dto.getRelationCode());

		return g;
	}
	
	public static void updateGuardianFields(CustomerGuardian existing, CustomerGuardian incoming) {

	    if (incoming.getGuardianName() != null)
	        existing.setGuardianName(incoming.getGuardianName());

	    if (incoming.getAddress() != null)
	        existing.setAddress(incoming.getAddress());

	    if (incoming.getPhone() != null)
	        existing.setPhone(incoming.getPhone());

	    if (incoming.getEmail() != null)
	        existing.setEmail(incoming.getEmail());

	    if (incoming.getRelationCode() != null)
	        existing.setRelationCode(incoming.getRelationCode());
	}

}
