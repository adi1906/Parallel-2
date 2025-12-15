
package com.utkarsh.core.mapper;

import com.utkarsh.core.dto.CustomerCompanyDTO;
import com.utkarsh.core.model.CustomerCompany;

public class CustomerCompanyMapper {

	public static CustomerCompany toEntity(CustomerCompanyDTO dto) {
		CustomerCompany c = new CustomerCompany();
		if (dto.getConstitution() != null)
		    c.setConstitution(dto.getConstitution());

		if (dto.getNatureOfBusiness() != null)
		    c.setNatureOfBusiness(dto.getNatureOfBusiness());

		if (dto.getIncorporationDate() != null)
		    c.setIncorporationDate(dto.getIncorporationDate());

		if (dto.getAddress() != null)
		    c.setAddress(dto.getAddress());

		if (dto.getPhone1() != null)
		    c.setPhone1(dto.getPhone1());

		if (dto.getPhone2() != null)
		    c.setPhone2(dto.getPhone2());

		if (dto.getFax() != null)
		    c.setFax(dto.getFax());

		if (dto.getEmail() != null)
		    c.setEmail(dto.getEmail());

		if (dto.getWebsite() != null)
		    c.setWebsite(dto.getWebsite());

		if (dto.getPanNo() != null)
		    c.setPanNo(dto.getPanNo());

		if (dto.getExciseNo() != null)
		    c.setExciseNo(dto.getExciseNo());

		if (dto.getSalesTaxNo() != null)
		    c.setSalesTaxNo(dto.getSalesTaxNo());

		if (dto.getTanNo() != null)
		    c.setTanNo(dto.getTanNo());

		if (dto.getNumDirectors() != null)
		    c.setNumDirectors(dto.getNumDirectors());

		return c;
	}
	public static void updateCompanyFields(CustomerCompany existing, CustomerCompany incoming) {
	    if (incoming.getAddress() != null) existing.setAddress(incoming.getAddress());
	    if (incoming.getConstitution() != null) existing.setConstitution(incoming.getConstitution());
	    if (incoming.getNatureOfBusiness() != null) existing.setNatureOfBusiness(incoming.getNatureOfBusiness());
	    if (incoming.getIncorporationDate() != null) existing.setIncorporationDate(incoming.getIncorporationDate());
	    if (incoming.getPhone1() != null) existing.setPhone1(incoming.getPhone1());
	    if (incoming.getPhone2() != null) existing.setPhone2(incoming.getPhone2());
	    if (incoming.getFax() != null) existing.setFax(incoming.getFax());
	    if (incoming.getEmail() != null) existing.setEmail(incoming.getEmail());
	    if (incoming.getWebsite() != null) existing.setWebsite(incoming.getWebsite());
	    if (incoming.getPanNo() != null) existing.setPanNo(incoming.getPanNo());
	    if (incoming.getExciseNo() != null) existing.setExciseNo(incoming.getExciseNo());
	    if (incoming.getSalesTaxNo() != null) existing.setSalesTaxNo(incoming.getSalesTaxNo());
	    if (incoming.getTanNo() != null) existing.setTanNo(incoming.getTanNo());
	    if (incoming.getNumDirectors() != null) existing.setNumDirectors(incoming.getNumDirectors());
	}
}
