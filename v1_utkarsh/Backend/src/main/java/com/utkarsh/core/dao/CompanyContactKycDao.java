package com.utkarsh.core.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import com.utkarsh.core.model.CompanyContactKyc;

public interface CompanyContactKycDao extends JpaRepository<CompanyContactKyc, String> {
}
