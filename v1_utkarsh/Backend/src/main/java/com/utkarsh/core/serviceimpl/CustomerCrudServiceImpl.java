package com.utkarsh.core.serviceimpl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.CompanyContactKycDao;
import com.utkarsh.core.dao.CompanyCustomerDetailsDao;
import com.utkarsh.core.dao.CompanyPartnersDao;
import com.utkarsh.core.dao.CustomerAddressDao;
import com.utkarsh.core.dao.CustomerAssetsDao;
import com.utkarsh.core.dao.CustomerAuditLogDao;
import com.utkarsh.core.dao.CustomerKycDao;
import com.utkarsh.core.dao.CustomerMasterDao;
import com.utkarsh.core.dao.CustomerOccupationDao;
import com.utkarsh.core.dto.CompanyCreateRequestDTO;
import com.utkarsh.core.dto.CustomerCreateRequest;
import com.utkarsh.core.dto.CustomerFullViewDto;
import com.utkarsh.core.dto.CustomerUpdateRequest;
import com.utkarsh.core.mapper.CompanyContactKycMapper;
import com.utkarsh.core.mapper.CompanyCustomerDetailsMapper;
import com.utkarsh.core.mapper.CompanyPartnersMapper;
import com.utkarsh.core.mapper.CustomerAddressMapper;
import com.utkarsh.core.mapper.CustomerAssetsMapper;
import com.utkarsh.core.mapper.CustomerKycMapper;
import com.utkarsh.core.mapper.CustomerMasterMapper;
import com.utkarsh.core.mapper.CustomerOccupationMapper;
import com.utkarsh.core.model.CompanyContactKyc;
import com.utkarsh.core.model.CompanyCustomerDetails;
import com.utkarsh.core.model.CompanyPartners;
import com.utkarsh.core.model.CustomerAddress;
import com.utkarsh.core.model.CustomerAssets;
import com.utkarsh.core.model.CustomerAuditLog;
import com.utkarsh.core.model.CustomerKyc;
import com.utkarsh.core.model.CustomerMaster;
import com.utkarsh.core.model.CustomerOccupation;
import com.utkarsh.core.service.CustomerCrudService;

import jakarta.transaction.Transactional;

@Service
public class CustomerCrudServiceImpl implements CustomerCrudService {

	 @Autowired private CustomerMasterDao customerMasterDao;
	    @Autowired private CustomerAddressDao customerAddressDao;
	    @Autowired private CustomerKycDao customerKycDao;
	    @Autowired private CustomerAssetsDao customerAssetsDao;
	    @Autowired private CompanyCustomerDetailsDao companyCustomerDetailsDao;
	    @Autowired private CompanyContactKycDao companyContactKycDao;
	    @Autowired private CompanyPartnersDao companyPartnersDao;
	    @Autowired private CustomerAuditLogDao customerAuditLogDao;
	    @Autowired private CustomerOccupationDao customeroccupationdao;
	    
	    @Autowired private CustomerMasterMapper masterMapper;
	    @Autowired private CustomerAddressMapper addressMapper;
	    @Autowired private CustomerKycMapper kycMapper;
	    @Autowired private CustomerAssetsMapper assetsMapper;
	    @Autowired private CompanyCustomerDetailsMapper companyDetailsMapper;
	    @Autowired private CompanyContactKycMapper companyContactMapper;
	    @Autowired private CompanyPartnersMapper partnersMapper;
	    @Autowired private CustomerOccupationMapper occupationmapper;
	    
	    
	@Override
	@Transactional
	public @Nullable Object createIndividualCustomer(CustomerCreateRequest request) {
		CustomerMaster lastCustomer =
		        customerMasterDao.findTopByOrderByCustomerIdDesc();

		CompanyCustomerDetails lastCompanyCustomer =
		        companyCustomerDetailsDao.findTopByOrderByCustomerIdDesc();

		long lastIdMaster = 0L;
		long lastIdCompany = 0L;
		if (lastCustomer != null && lastCustomer.getCustomerId() != null) {
		    lastIdMaster = Long.parseLong(lastCustomer.getCustomerId());
		}
		if (lastCompanyCustomer != null && lastCompanyCustomer.getCustomerId() != null) {
		    lastIdCompany = Long.parseLong(lastCompanyCustomer.getCustomerId());
		}
		long maxLastId = Math.max(lastIdMaster, lastIdCompany);
		String nextCustomerId = String.format("%012d", maxLastId + 1);

		// 1. Save Customer Master
        CustomerMaster master = masterMapper.toEntity(request.getMaster());
        master.setCustomerId(nextCustomerId);
        customerMasterDao.save(master);

        // 2. Save Address
        CustomerAddress address = addressMapper.toEntity(request.getAddress());
        address.setCustomerId(nextCustomerId);
        customerAddressDao.save(address);

        // 3. Save KYC List
        if (request.getKyc() != null) {
            List<CustomerKyc> kycList = request.getKyc().stream()
                    .map(dto -> {
                        CustomerKyc entity = kycMapper.toEntity(dto);
                        entity.setCustomerId(nextCustomerId);   
                        return entity;
                    })
                    .collect(Collectors.toList());
            customerKycDao.saveAll(kycList);
        }

        // 4. Save Assets List
        if (request.getAssets() != null) {
            List<CustomerAssets> assetsList = request.getAssets().stream()
                    .map(dto->{
                    	CustomerAssets entity = assetsMapper.toEntity(dto);
                    	entity.setCustomerId(nextCustomerId);
                    	return entity;
                    })
                    .collect(Collectors.toList());
            customerAssetsDao.saveAll(assetsList);
        }

      //5. save Occupation
        CustomerOccupation Occupation = occupationmapper.toEntity(request.getOccupation());
        Occupation.setCustomerId(nextCustomerId);
        customeroccupationdao.save(Occupation);

        // 8. Create Audit Log
        CustomerAuditLog log = new CustomerAuditLog();
        log.setCustomerId(nextCustomerId);
        log.setActionType("CREATE");
        log.setOfficerId(1); // or dynamic
        log.setUserId(1);    // or dynamic
        log.setCreatedAt(LocalDateTime.now());
        log.setUpdatedAt(LocalDateTime.now());
        customerAuditLogDao.save(log);

        return "Customer created successfully";
	}

	@Override
	@Transactional
	public @Nullable Object updateCustomer(String customerId, CustomerUpdateRequest request) {
	    // Update Master
        CustomerMaster master = masterMapper.toEntity(request.getMaster());
        customerMasterDao.save(master);

        // Update Address
        CustomerAddress address = addressMapper.toEntity(request.getAddress());
        customerAddressDao.save(address);

        // Replace KYC
        customerKycDao.deleteByCustomerId(customerId);
        if (request.getKyc() != null) {
            List<CustomerKyc> kycList = request.getKyc().stream()
                    .map(kycMapper::toEntity)
                    .collect(Collectors.toList());
            customerKycDao.saveAll(kycList);
        }

        // Replace Assets
        customerAssetsDao.deleteByCustomerId(customerId);
        if (request.getAssets() != null) {
            List<CustomerAssets> assetsList = request.getAssets().stream()
                    .map(assetsMapper::toEntity)
                    .collect(Collectors.toList());
            customerAssetsDao.saveAll(assetsList);
        }

        // Update Company Details
        if (request.getCompanyDetails() != null) {
            CompanyCustomerDetails details = companyDetailsMapper.toEntity(request.getCompanyDetails());
            companyCustomerDetailsDao.save(details);
        }

        // Update Company Contact
        if (request.getCompanyContact() != null) {
            CompanyContactKyc contact = companyContactMapper.toEntity(request.getCompanyContact());
            companyContactKycDao.save(contact);
        }

        // Replace Partners
        companyPartnersDao.deleteByCustomerId(customerId);
        if (request.getPartners() != null) {
            List<CompanyPartners> partners = request.getPartners().stream()
                    .map(partnersMapper::toEntity)
                    .collect(Collectors.toList());
            companyPartnersDao.saveAll(partners);
        }

        // Audit Log
        CustomerAuditLog log = new CustomerAuditLog();
        log.setCustomerId(customerId);
        log.setActionType("UPDATE");
        log.setOfficerId(1); // or dynamic
        log.setUserId(1);    // or dynamic
        log.setCreatedAt(LocalDateTime.now());
        log.setUpdatedAt(LocalDateTime.now());
        customerAuditLogDao.save(log);

        return "Customer updated successfully";
	}

	@Override
	@Transactional 	
	public @Nullable Object getCustomer(String customerId) {
		return customerMasterDao.findById(customerId);
	}

	@Override
	@Transactional
	public @Nullable Object getAllCustomers() {
		return customerMasterDao.findAll();
	}

	@Override
	@Transactional
	public @Nullable Object searchByFirstName(String firstName) {
		 List<CustomerMaster> list = customerMasterDao.findByFirstNameContainingIgnoreCase(firstName);
		    return list;
	}

	@Override
	@Transactional
	public @Nullable Object searchByLastName(String lastName) {
		 List<CustomerMaster> list = customerMasterDao.findByLastNameContainingIgnoreCase(lastName);
		    return list;
	}

	@Override
	public @Nullable Object createCompanyCustomer(CompanyCreateRequestDTO request) {
		CustomerMaster lastCustomer =
		        customerMasterDao.findTopByOrderByCustomerIdDesc();

		CompanyCustomerDetails lastCompanyCustomer =
		        companyCustomerDetailsDao.findTopByOrderByCustomerIdDesc();

		long lastIdMaster = 0L;
		long lastIdCompany = 0L;
		if (lastCustomer != null && lastCustomer.getCustomerId() != null) {
		    lastIdMaster = Long.parseLong(lastCustomer.getCustomerId());
		}
		if (lastCompanyCustomer != null && lastCompanyCustomer.getCustomerId() != null) {
		    lastIdCompany = Long.parseLong(lastCompanyCustomer.getCustomerId());
		}
		long maxLastId = Math.max(lastIdMaster, lastIdCompany);
		String nextCustomerId = String.format("%012d", maxLastId + 1);
		
		  // 5. Save Company Customer Details
        if (request.getCompanyDetails() != null) {
            CompanyCustomerDetails details = companyDetailsMapper.toEntity(request.getCompanyDetails());
            details.setCustomerId(nextCustomerId);
            companyCustomerDetailsDao.save(details);
        }

        // 6. Save Company Contact KYC
        if (request.getCompanyContact() != null) {
            request.getCompanyContact().forEach(dto -> {
                companyContactKycDao.insertCompanyContactKyc(
                    nextCustomerId,
                    dto.getKycDocName(),
                    dto.getKycDocNumber(),
                    dto.getKycDocImage()
                );
            });
        }

        // 7. Save Company Partners
        if (request.getPartners() != null) {
           request.getPartners().forEach(dto->{
        	   companyPartnersDao.insertPartners(
        			   dto.getPartnerId(),        
        	            nextCustomerId,          
        	            dto.getPartnerName(),
        	            dto.getPanNo(),
        	            dto.getMobileNo()
        			   );
           });
        }
        
        // 8. Create Audit Log
        CustomerAuditLog log = new CustomerAuditLog();
        log.setCustomerId(nextCustomerId);
        log.setActionType("CREATE");
        log.setOfficerId(1); // or dynamic
        log.setUserId(1);    // or dynamic
        log.setCreatedAt(LocalDateTime.now());
        log.setUpdatedAt(LocalDateTime.now());
        customerAuditLogDao.save(log);
		return Map.of("success", true, "customerId", nextCustomerId);
	}
	
	
	@Override
	@Transactional
	public CustomerFullViewDto getFullCustomer(String customerId) {

	    CustomerMaster master = customerMasterDao.findById(customerId)
	            .orElseThrow(() -> new RuntimeException("Customer not found"));

	    CustomerFullViewDto dto = new CustomerFullViewDto();

	    // 1️⃣ Master
	    dto.setCustomerType(master.getCustomerType());
	    dto.setMaster(masterMapper.toDto(master));
	    
	    
	    // 2️⃣ Address
	    CustomerAddress address =
	            customerAddressDao.findByCustomerId(customerId);
	    if (address != null) {
	        dto.setAddress(addressMapper.toDto(address));
	    }

	    // 3️⃣ KYC
	    List<CustomerKyc> kycList =
	            customerKycDao.findByCustomerId(customerId);

	    dto.setKyc(
	        kycList.stream()
	               .map(kycMapper::toDto)
	               .collect(Collectors.toList())
	    );

	    // 4️⃣ Assets
	    List<CustomerAssets> assetsList =
	            customerAssetsDao.findByCustomerId(customerId);

	    dto.setAssets(
	        assetsList.stream()
	                  .map(assetsMapper::toDto)
	                  .collect(Collectors.toList())
	    );
	    
//	    System.out.println("in customer impl");
//	    assetsList.forEach(System.out::println);
	    
	    
	    //5 Occupation Data 
	    CustomerOccupation occupation = customeroccupationdao.findByCustomerId(customerId);
	    
	    dto.setOccupation(occupationmapper.toDto(occupation));
	    
	    // 6 Company-only data
	    if ("Company".equalsIgnoreCase(master.getCustomerType())) {

	        CompanyCustomerDetails company =
	                companyCustomerDetailsDao.findByCustomerId(customerId);

//	        if (company != null) {
//	            dto.setCompany(companyDetailsMapper.toDto(company));
//
//	            List<CompanyPartners> partners =
//	                    companyPartnersDao.findByCustomerId(customerId);
//
//	            dto.setPartners(
//	                partners.stream()
//	                        .map(partnersMapper::toDto)
//	                        .collect(Collectors.toList())
//	            );
//	        }
	    }
	    return dto;
	}


}
