package com.utkarsh.core.mapper;

import org.springframework.stereotype.Service;

import com.utkarsh.core.dto.CompanyContactKycDto;
import com.utkarsh.core.model.CompanyContactKyc;

@Service
public class CompanyContactKycMapper {

	public CompanyContactKyc toEntity(CompanyContactKycDto dto) {
        if (dto == null) return null;

        CompanyContactKyc entity = new CompanyContactKyc();

        entity.setCustomerId(dto.getCustomerId());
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
        entity.setKycDocName(dto.getKycDocName());
        entity.setKycDocNumber(dto.getKycDocNumber());
        entity.setKycDocImage(dto.getKycDocImage());

        return entity;
    }

    public CompanyContactKycDto toDto(CompanyContactKyc entity) {
        if (entity == null) return null;

        CompanyContactKycDto dto = new CompanyContactKycDto();

        dto.setCustomerId(entity.getCustomerId());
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
        dto.setKycDocName(entity.getKycDocName());
        dto.setKycDocNumber(entity.getKycDocNumber());
        dto.setKycDocImage(entity.getKycDocImage());

        return dto;
    }
}
