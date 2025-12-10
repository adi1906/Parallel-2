package com.utkarsh.core.converter;

import com.utkarsh.core.Enum.BloodGroup;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class BloodGroupConverter implements AttributeConverter<BloodGroup, String> {

    @Override
    public String convertToDatabaseColumn(BloodGroup bg) {
        return bg != null ? bg.getValue() : null;   // stores "A+" in DB
    }

    @Override
    public BloodGroup convertToEntityAttribute(String dbValue) {
        return dbValue != null ? BloodGroup.fromValue(dbValue) : null;
    }
}
