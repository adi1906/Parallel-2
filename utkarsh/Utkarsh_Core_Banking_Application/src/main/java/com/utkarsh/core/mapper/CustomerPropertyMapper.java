package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerPropertyDTO;
import com.utkarsh.core.model.CustomerProperty;

public class CustomerPropertyMapper {

	public static CustomerProperty  toEntity(CustomerPropertyDTO dto) {
		CustomerProperty p = new CustomerProperty();
		if (dto.getUsableLandAcre() != null)
		    p.setUsableLandAcre(dto.getUsableLandAcre());

		if (dto.getUsableLandGunthas() != null)
		    p.setUsableLandGunthas(dto.getUsableLandGunthas());

		if (dto.getTotalLandAcre() != null)
		    p.setTotalLandAcre(dto.getTotalLandAcre());

		if (dto.getTotalLandGunthas() != null)
		    p.setTotalLandGunthas(dto.getTotalLandGunthas());

		return p;
	}
	
	public static void updatePropertyFields(CustomerProperty existing, CustomerProperty incoming) {

	    if (incoming.getUsableLandAcre() != null)
	        existing.setUsableLandAcre(incoming.getUsableLandAcre());

	    if (incoming.getUsableLandGunthas() != null)
	        existing.setUsableLandGunthas(incoming.getUsableLandGunthas());

	    if (incoming.getTotalLandAcre() != null)
	        existing.setTotalLandAcre(incoming.getTotalLandAcre());

	    if (incoming.getTotalLandGunthas() != null)
	        existing.setTotalLandGunthas(incoming.getTotalLandGunthas());
	}

}
