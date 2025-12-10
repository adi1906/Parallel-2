package com.utkarsh.core.service;


import java.util.List;

import com.utkarsh.core.dto.CustomerCreateDTO;
import com.utkarsh.core.dto.CustomerDTO;


public interface CustomerCrudService {

	boolean createCustomer(CustomerCreateDTO dto);

	boolean deleteCustomer(String customerid);


	List<CustomerDTO> getCustomerFirstName(String firstname);


}
