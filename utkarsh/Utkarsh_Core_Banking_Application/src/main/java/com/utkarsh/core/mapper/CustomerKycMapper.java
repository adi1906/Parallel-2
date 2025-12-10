package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerKycDTO;
import com.utkarsh.core.model.CustomerKyc;

public class CustomerKycMapper {

	public static CustomerKyc toEntity(CustomerKycDTO dto) {
		CustomerKyc k = new CustomerKyc();
		  k.setPanNo(dto.getPanNo());
	        k.setAadhaarNo(dto.getAadhaarNo());
	        k.setPhoto(dto.getPhoto());
	        k.setSignature(dto.getSignature());
		return k;
	}
}
