package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerOccupationDTO;
import com.utkarsh.core.model.CustomerOccupation;

public class CustomerOccupationMapper {

	public static CustomerOccupation toEntity(CustomerOccupationDTO dto) {
		CustomerOccupation o = new CustomerOccupation();
		o.setOccupationCode(dto.getOccupationCode());
        o.setOfficeAddress(dto.getOfficeAddress());
        o.setPhone1(dto.getPhone1());
        o.setPhone2(dto.getPhone2());
        o.setEmail(dto.getEmail());
        o.setAnnualIncome(dto.getAnnualIncome());
        o.setNetWorth(dto.getNetWorth());
		return o;
	}
}
