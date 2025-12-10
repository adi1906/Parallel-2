package com.utkarsh.core.service;

import com.utkarsh.core.dto.CustomerCreateDTO;

public interface CustomerCrudService {

	boolean createCustomer(CustomerCreateDTO dto);

	boolean deleteCustomer(String customerid);

}
