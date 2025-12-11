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
            
            // ✅ 7. Save Contact
            if (dto.getContact() != null) {
                CustomerContact contact = CustomerContactMapper.toEntity(dto.getContact());
                contact.setCustomer(customer);
                customercontactdao.save(contact);
            }
            
            // ✅ 8. Save Audit
            CustomerAudit audit = new CustomerAudit();
            audit.setCustomer(customer);
            audit.setUserId(1); // logged-in user
            audit.setUserDateTime(LocalDateTime.now().toString());
            customerauditdao.save(audit);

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

	@Override
	public List<CustomerDTO> getCustomerLastName(String lastname) {
		List<Customer> customers = customerdao.findByLastName(lastname);
		return customers.stream().map(CustomerMapper::toDTO).toList();
	}

	@Override
	public CustomerDTO getCustomerId(String customerid) {
		Customer customer = customerdao.findCustomer(customerid);
		if(customer !=null)
		{
		return CustomerMapper.toDTO(customer);
		}
		return null;
	}

	@Override
	public List<CustomerDTO> getCustomers() {
		return customerdao.findAll()
	            .stream()
	            .map(CustomerMapper::toDTO)
	            .toList();
	}

	@Override
	public boolean updateCustomer(CustomerCreateDTO dto) {

	    Customer customer = customerdao.findCustomer(dto.getCustomer().getCustomerId());
	    if (customer == null) {
	        return false;
	    }

	    // ✅ Update main customer
	    Customer incomingCustomer = CustomerMapper.toEntity(dto.getCustomer());
	    CustomerMapper.updateCustomerFields(customer, incomingCustomer);
	    customerdao.save(customer);

	    // ✅ Update KYC
	    if (dto.getKyc() != null) {
	        CustomerKyc existing = customerkycdao.findByCustomer(customer);
	        if (existing == null) {
	            CustomerKyc kyc = CustomerKycMapper.toEntity(dto.getKyc());
	            kyc.setCustomer(customer);
	            customerkycdao.save(kyc);
	        } else {
	            CustomerKyc incoming = CustomerKycMapper.toEntity(dto.getKyc());
	           CustomerKycMapper.updateKycFields(existing, incoming);
	            customerkycdao.save(existing);
	        }
	    }

	    // ✅ Update Guardian
	    if (dto.getGuardian() != null) {
	        CustomerGuardian existing = customerguardiandao.findByCustomer(customer);
	        if (existing == null) {
	            CustomerGuardian guardian = CustomerGuardianMapper.toEntity(dto.getGuardian());
	            guardian.setCustomer(customer);
	            customerguardiandao.save(guardian);
	        } else {
	            CustomerGuardian incoming = CustomerGuardianMapper.toEntity(dto.getGuardian());
	           CustomerGuardianMapper.updateGuardianFields(existing, incoming);
	            customerguardiandao.save(existing);
	        }
	    }

	    // ✅ Update Property
	    if (dto.getProperty() != null) {
	        CustomerProperty existing = customerpropertydao.findByCustomer(customer);
	        if (existing == null) {
	            CustomerProperty property = CustomerPropertyMapper.toEntity(dto.getProperty());
	            property.setCustomer(customer);
	            customerpropertydao.save(property);
	        } else {
	            CustomerProperty incoming = CustomerPropertyMapper.toEntity(dto.getProperty());
	           CustomerPropertyMapper.updatePropertyFields(existing, incoming);
	            customerpropertydao.save(existing);
	        }
	    }

	    // ✅ Update Company (THIS FIXES YOUR ERROR)
	    if (dto.getCompany() != null) {
	        CustomerCompany existing = customercompanydao.findByCustomer(customer);
	        if (existing == null) {
	            CustomerCompany company = CustomerCompanyMapper.toEntity(dto.getCompany());
	            company.setCustomer(customer);
	            customercompanydao.save(company);
	        } else {
	            CustomerCompany incoming = CustomerCompanyMapper.toEntity(dto.getCompany());
	           CustomerCompanyMapper.updateCompanyFields(existing, incoming);
	            customercompanydao.save(existing);
	        }
	    }

	    // ✅ Update Occupation
	    if (dto.getOccupation() != null) {
	        CustomerOccupation existing = customeroccupationdao.findByCustomer(customer);
	        if (existing == null) {
	            CustomerOccupation occupation = CustomerOccupationMapper.toEntity(dto.getOccupation());
	            occupation.setCustomer(customer);
	            customeroccupationdao.save(occupation);
	        } else {
	            CustomerOccupation incoming = CustomerOccupationMapper.toEntity(dto.getOccupation());
	           CustomerOccupationMapper.updateOccupationFields(existing, incoming);
	            customeroccupationdao.save(existing);
	        }
	    }

	    // ✅ Update Contact
	    if (dto.getContact() != null) {
	        CustomerContact existing = customercontactdao.findByCustomer(customer);
	        if (existing == null) {
	            CustomerContact contact = CustomerContactMapper.toEntity(dto.getContact());
	            contact.setCustomer(customer);
	            customercontactdao.save(contact);
	        } else {
	            CustomerContact incoming = CustomerContactMapper.toEntity(dto.getContact());
	           CustomerContactMapper.updateContactFields(existing, incoming);
	            customercontactdao.save(existing);
	        }
	    }

	    // ✅ Audit
//	    CustomerAudit audit = new CustomerAudit();
//	    audit.setCustomer(customer);
//	    audit.setUserId(1);
//	    audit.setUserDateTime(LocalDateTime.now().toString());
//	    customerauditdao.save(audit);

	    return true;
	}

}
