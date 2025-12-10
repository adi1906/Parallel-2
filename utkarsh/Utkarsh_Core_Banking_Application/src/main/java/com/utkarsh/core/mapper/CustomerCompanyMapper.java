
package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerCompanyDTO;
import com.utkarsh.core.model.CustomerCompany;

public class CustomerCompanyMapper {

	public static CustomerCompany toEntity(CustomerCompanyDTO dto) {
		CustomerCompany c = new CustomerCompany();
		  c.setConstitution(dto.getConstitution());
	        c.setNatureOfBusiness(dto.getNatureOfBusiness());
	        c.setIncorporationDate(dto.getIncorporationDate());
	        c.setAddress(dto.getAddress());
	        c.setPhone1(dto.getPhone1());
	        c.setPhone2(dto.getPhone2());
	        c.setFax(dto.getFax());
	        c.setEmail(dto.getEmail());
	        c.setWebsite(dto.getWebsite());
	        c.setPanNo(dto.getPanNo());
	        c.setExciseNo(dto.getExciseNo());
	        c.setSalesTaxNo(dto.getSalesTaxNo());
	        c.setTanNo(dto.getTanNo());
	        c.setNumDirectors(dto.getNumDirectors());
		return c;
	}
}
