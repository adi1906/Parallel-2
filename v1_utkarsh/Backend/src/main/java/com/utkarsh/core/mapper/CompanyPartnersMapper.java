package com.utkarsh.core.mapper;

import org.springframework.stereotype.Service;

import com.utkarsh.core.dto.CompanyPartnersDto;
import com.utkarsh.core.model.CompanyPartners;

@Service
public class CompanyPartnersMapper {

	public CompanyPartners toEntity(CompanyPartnersDto dto) {
        if (dto == null) return null;

        CompanyPartners entity = new CompanyPartners();

        entity.setPartnerId(dto.getPartnerId());
        entity.setCustomerId(dto.getCustomerId());
        entity.setPartnerName(dto.getPartnerName());
        entity.setPanNo(dto.getPanNo());
        entity.setMobileNo(dto.getMobileNo());
//        entity.setHasIndividualAccount(dto.getHasIndividualAccount());

        return entity;
    }

    public CompanyPartnersDto toDto(CompanyPartners entity) {
        if (entity == null) return null;

        CompanyPartnersDto dto = new CompanyPartnersDto();

        dto.setPartnerId(entity.getPartnerId());
        dto.setCustomerId(entity.getCustomerId());
        dto.setPartnerName(entity.getPartnerName());
        dto.setPanNo(entity.getPanNo());
        dto.setMobileNo(entity.getMobileNo());
//        dto.setHasIndividualAccount(entity.getHasIndividualAccount());

        return dto;
    }
}
