package com.utkarsh.core.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;

import com.utkarsh.core.dao.DepositeDao;
import com.utkarsh.core.service.DepositeService;

public class DepositeServiceImpl implements DepositeService{

	@Autowired
	DepositeDao depositedao;
}
