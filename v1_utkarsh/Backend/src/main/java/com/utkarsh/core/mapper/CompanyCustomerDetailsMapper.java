package com.utkarsh.core.mapper;

import org.springframework.stereotype.Service;

import com.utkarsh.core.dto.CompanyCustomerDetailsDto;
import com.utkarsh.core.model.CompanyCustomerDetails;

@Service
public class CompanyCustomerDetailsMapper {

	 public CompanyCustomerDetails toEntity(CompanyCustomerDetailsDto dto) {
	        if (dto == null) return null;

	        CompanyCustomerDetails entity = new CompanyCustomerDetails();

//	        entity.setCustomerId(dto.getCustomerId());
	        entity.setCompanyName(dto.getCompanyname());
	        entity.setConstitutionType(dto.getConstitutionType());
	        entity.setNatureOfBusiness(dto.getNatureOfBusiness());
	        entity.setDateOfEstablishment(dto.getDateOfEstablishment());
	        entity.setCountry(dto.getCountry());
	        entity.setState(dto.getState());
	        entity.setDistrict(dto.getDistrict());
	        entity.setTaluka(dto.getTaluka());
	        entity.setCityOrVillage(dto.getCityOrVillage());
	        entity.setAddress(dto.getAddress());
	        entity.setWardNo(dto.getWardNo());
	        entity.setPincode(dto.getPincode());
	        entity.setPhoneNo1(dto.getPhoneNo1());
	        entity.setPhoneNo2(dto.getPhoneNo2());
	        entity.setEmail(dto.getEmail());
	        entity.setWebsite(dto.getWebsite());
            entity.setFaxNo(dto.getFaxNo());
            entity.setPanCardNo(dto.getPanCardNo());
            entity.setExciseNo(dto.getExciseNo());
            entity.setTanNo(dto.getTanNo());
            entity.setSalesNo(dto.getSalesNo());
	        return entity;
	    }

	    public CompanyCustomerDetailsDto toDto(CompanyCustomerDetails entity) {
	        if (entity == null) return null;

	        CompanyCustomerDetailsDto dto = new CompanyCustomerDetailsDto();

//	        dto.setCustomerId(entity.getCustomerId());
	        dto.setCompanyname(entity.getCompanyName());
	        dto.setConstitutionType(entity.getConstitutionType());
	        dto.setNatureOfBusiness(entity.getNatureOfBusiness());
	        dto.setDateOfEstablishment(entity.getDateOfEstablishment());
	        dto.setCountry(entity.getCountry());
	        dto.setState(entity.getState());
	        dto.setDistrict(entity.getDistrict());
	        dto.setTaluka(entity.getTaluka());
	        dto.setCityOrVillage(entity.getCityOrVillage());
	        dto.setAddress(entity.getAddress());
	        dto.setWardNo(entity.getWardNo());
	        dto.setPincode(entity.getPincode());
	        dto.setPhoneNo1(entity.getPhoneNo1());
	        dto.setPhoneNo2(entity.getPhoneNo2());
	        dto.setEmail(entity.getEmail());
	        dto.setWebsite(entity.getWebsite());
	        dto.setFaxNo(entity.getFaxNo());
	        dto.setPanCardNo(entity.getPanCardNo());
	        dto.setExciseNo(entity.getExciseNo());
	        dto.setTanNo(entity.getTanNo());
	        dto.setSalesNo(entity.getSalesNo());

	        return dto;
	    }
}
