package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerPropertyDTO;
import com.utkarsh.core.model.CustomerProperty;

public class CustomerPropertyMapper {

	public static CustomerProperty  toEntity(CustomerPropertyDTO dto) {
		CustomerProperty p = new CustomerProperty();
		   p.setUsableLandAcre(dto.getUsableLandAcre());
	        p.setUsableLandGunthas(dto.getUsableLandGunthas());
	        p.setTotalLandAcre(dto.getTotalLandAcre());
	        p.setTotalLandGunthas(dto.getTotalLandGunthas());
		return p;
	}
}
