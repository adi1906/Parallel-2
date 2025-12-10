package com.utkarsh.core.serviceimpl;

import java.time.LocalDateTime;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.*;
import com.utkarsh.core.mapper.*;
import com.utkarsh.core.model.*;
import com.utkarsh.core.dto.*;
import com.utkarsh.core.service.CustomerCrudService;

@Service
public class CustomerCrudServiceImpl implements CustomerCrudService {

	@Autowired CustomerDao customerdao;
	@Autowired CustomerKycDao customerkycdao;
	@Autowired CustomerContactDao customercontactdao;
	@Autowired CustomerGuardianDao customerguardiandao;
	@Autowired CustomerOccupationDao customeroccupationdao;
	@Autowired CustomerPropertyDao customerpropertydao;
	@Autowired CustomerCompanyDao customercompanydao;
	@Autowired CustomerAuditDao customerauditdao;
	
	@Override
	public boolean createCustomer(CustomerCreateDTO dto) {
		try {
            // ✅ 1. Save main customer
            Customer customer = CustomerMapper.toEntity(dto.getCustomer());
            customerdao.save(customer);

            // ✅ 2. Save KYC
            if (dto.getKyc() != null) {
                CustomerKyc kyc = CustomerKycMapper.toEntity(dto.getKyc());
                kyc.setCustomer(customer);
                customerkycdao.save(kyc);
            }
            
            // ✅ 3. Save Guardian
            if (dto.getGuardian() != null) {
                CustomerGuardian guardian = CustomerGuardianMapper.toEntity(dto.getGuardian());
                guardian.setCustomer(customer);
                customerguardiandao.save(guardian);
            }
            
            // ✅ 4. Save Property
            if (dto.getProperty() != null) {
                CustomerProperty property = CustomerPropertyMapper.toEntity(dto.getProperty());
                property.setCustomer(customer);
                customerpropertydao.save(property);
            }
            
            // ✅ 5. Save Company
            if (dto.getCompany() != null) {
                CustomerCompany company = CustomerCompanyMapper.toEntity(dto.getCompany());
                company.setCustomer(customer);
                customercompanydao.save(company);
            }
            
            // ✅ 6. Save Occupation
            if (dto.getOccupation() != null) {
                CustomerOccupation occupation = CustomerOccupationMapper.toEntity(dto.getOccupation());
                occupation.setCustomer(customer);
                customeroccupationdao.save(occupation);
            }
            
            // ✅ 8. Save Audit
            CustomerAudit audit = new CustomerAudit();
            audit.setCustomer(customer);
            audit.setUserId(1); // logged-in user
            audit.setUserDateTime(LocalDateTime.now().toString());
            customerauditdao.save(audit);
            
          
            // ✅ 7. Save Contact
            if (dto.getContact() != null) {
                CustomerContact contact = CustomerContactMapper.toEntity(dto.getContact());
                contact.setCustomer(customer);
                customercontactdao.save(contact);
            }

            return true;

        } catch (Exception e) {
            return false;
        }
	}

	@Override
	public boolean deleteCustomer(String customerid) {
		Customer customer = customerdao.findCustomer(customerid);
		if(customer != null) 
			{
			customerdao.delete(customer);
			return true;
			}
		return false;
	}


	@Override
	public List<CustomerDTO> getCustomerFirstName(String firstname) {
		List<Customer> customers = customerdao.findByFirstName(firstname);
		
		return customers.stream().map(CustomerMapper::toDTO).toList();
	}

}
