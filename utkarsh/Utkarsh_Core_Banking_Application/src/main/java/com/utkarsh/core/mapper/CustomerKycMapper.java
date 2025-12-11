package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerKycDTO;
import com.utkarsh.core.model.CustomerKyc;

public class CustomerKycMapper {

	public static CustomerKyc toEntity(CustomerKycDTO dto) {
		CustomerKyc k = new CustomerKyc();
		if (dto.getPanNo() != null)
		    k.setPanNo(dto.getPanNo());

		if (dto.getAadhaarNo() != null)
		    k.setAadhaarNo(dto.getAadhaarNo());

		if (dto.getPhoto() != null)
		    k.setPhoto(dto.getPhoto());

		if (dto.getSignature() != null)
		    k.setSignature(dto.getSignature());

		return k;
	}
	
	public static void updateKycFields(CustomerKyc existing, CustomerKyc incoming) {

	    if (incoming.getPanNo() != null)
	        existing.setPanNo(incoming.getPanNo());

	    if (incoming.getAadhaarNo() != null)
	        existing.setAadhaarNo(incoming.getAadhaarNo());

	    if (incoming.getPhoto() != null)
	        existing.setPhoto(incoming.getPhoto());

	    if (incoming.getSignature() != null)
	        existing.setSignature(incoming.getSignature());
	}

}
