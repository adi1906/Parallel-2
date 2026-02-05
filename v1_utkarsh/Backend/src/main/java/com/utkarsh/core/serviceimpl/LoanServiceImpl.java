package com.utkarsh.core.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.LoanMasterDao;
import com.utkarsh.core.service.LoanService;

@Service 
public class LoanServiceImpl implements LoanService{

	@Autowired
	LoanMasterDao loanMasterDao;
}
