package com.utkarsh.core.mapper;

import org.springframework.stereotype.Service;

import com.utkarsh.core.dto.CustomerAssetsDto;
import com.utkarsh.core.model.CustomerAssets;

@Service
public class CustomerAssetsMapper {

	public CustomerAssets toEntity(CustomerAssetsDto dto) {
        if (dto == null) return null;

        CustomerAssets entity = new CustomerAssets();

        entity.setAssetId(dto.getAssetId());
//        entity.setCustomerId(dto.getCustomerId());
        entity.setAssetName(dto.getAssetName());
        entity.setAssetValue(dto.getAssetValue());
        entity.setAssetPhoto(dto.getAssetPhoto());
        entity.setAnnualIncome(dto.getAnnualIncome());
        entity.setNetWorth(dto.getNetWorth());
        entity.setUsableLandAcre(dto.getUsableLandAcre());
        entity.setUsableLandGuntha(dto.getUsableLandGuntha());
        entity.setTotalLandAcre(dto.getTotalLandAcre());
        entity.setTotalLandGuntha(dto.getTotalLandGuntha());
        entity.setEAgreementEndDate(dto.geteAgreementEndDate());
       
        
        return entity;
    }

    public CustomerAssetsDto toDto(CustomerAssets entity) {
        if (entity == null) return null;

        CustomerAssetsDto dto = new CustomerAssetsDto();

        dto.setAssetId(entity.getAssetId());
//        dto.setCustomerId(entity.getCustomerId());
        dto.setAssetName(entity.getAssetName());
        dto.setAssetValue(entity.getAssetValue());
        dto.setAssetPhoto(entity.getAssetPhoto());
        dto.setAnnualIncome(entity.getAnnualIncome());
        dto.setNetWorth(entity.getNetWorth());
        dto.setUsableLandAcre(entity.getUsableLandAcre());
        dto.setUsableLandGuntha(entity.getUsableLandGuntha());
        dto.setTotalLandAcre(entity.getTotalLandAcre());
        dto.setTotalLandGuntha(entity.getTotalLandGuntha());
        dto.seteAgreementEndDate(entity.getEAgreementEndDate());

       
        return dto;
    }
}
