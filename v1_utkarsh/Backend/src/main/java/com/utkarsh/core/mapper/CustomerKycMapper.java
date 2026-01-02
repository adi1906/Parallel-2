package com.utkarsh.core.mapper;

import org.springframework.stereotype.Service;

import com.utkarsh.core.dto.CustomerKycDTO;
import com.utkarsh.core.model.CustomerKyc;

@Service
public class CustomerKycMapper {

	public CustomerKyc toEntity(CustomerKycDTO dto) {
        if (dto == null) return null;

        CustomerKyc entity = new CustomerKyc();

//        entity.setDocId(dto.getDocId());
//        entity.setCustomerId(dto.getCustomerId());
        entity.setDocName(dto.getDocName());
        entity.setDocNumber(dto.getDocNumber());
        entity.setDocPhoto(dto.getDocPhoto());

        return entity;
    }

    public CustomerKycDTO toDto(CustomerKyc entity) {
        if (entity == null) return null;

        CustomerKycDTO dto = new CustomerKycDTO();

//        dto.setDocId(entity.getDocId());
//        dto.setCustomerId(entity.getCustomerId());
        dto.setDocName(entity.getDocName());
        dto.setDocNumber(entity.getDocNumber());
        dto.setDocPhoto(entity.getDocPhoto());

        return dto;
    }
}
