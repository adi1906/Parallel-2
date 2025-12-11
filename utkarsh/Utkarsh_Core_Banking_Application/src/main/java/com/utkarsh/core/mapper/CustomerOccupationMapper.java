package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerOccupationDTO;
import com.utkarsh.core.model.CustomerOccupation;

public class CustomerOccupationMapper {

	public static CustomerOccupation toEntity(CustomerOccupationDTO dto) {
		CustomerOccupation o = new CustomerOccupation();
		if (dto.getOccupationCode() != null)
		    o.setOccupationCode(dto.getOccupationCode());

		if (dto.getOfficeAddress() != null)
		    o.setOfficeAddress(dto.getOfficeAddress());

		if (dto.getPhone1() != null)
		    o.setPhone1(dto.getPhone1());

		if (dto.getPhone2() != null)
		    o.setPhone2(dto.getPhone2());

		if (dto.getEmail() != null)
		    o.setEmail(dto.getEmail());

		if (dto.getAnnualIncome() != null)
		    o.setAnnualIncome(dto.getAnnualIncome());

		if (dto.getNetWorth() != null)
		    o.setNetWorth(dto.getNetWorth());

		return o;
	}
	
	public static void updateOccupationFields(CustomerOccupation existing, CustomerOccupation incoming) {

	    if (incoming.getOccupationCode() != null)
	        existing.setOccupationCode(incoming.getOccupationCode());

	    if (incoming.getOfficeAddress() != null)
	        existing.setOfficeAddress(incoming.getOfficeAddress());

	    if (incoming.getPhone1() != null)
	        existing.setPhone1(incoming.getPhone1());

	    if (incoming.getPhone2() != null)
	        existing.setPhone2(incoming.getPhone2());

	    if (incoming.getEmail() != null)
	        existing.setEmail(incoming.getEmail());

	    if (incoming.getAnnualIncome() != null)
	        existing.setAnnualIncome(incoming.getAnnualIncome());

	    if (incoming.getNetWorth() != null)
	        existing.setNetWorth(incoming.getNetWorth());
	}

}
