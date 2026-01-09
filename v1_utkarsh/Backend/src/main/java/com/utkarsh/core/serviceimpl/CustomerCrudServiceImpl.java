package com.utkarsh.core.serviceimpl;

import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.utkarsh.core.dao.*;
import com.utkarsh.core.dto.*;
import com.utkarsh.core.mapper.*;
import com.utkarsh.core.model.*;
import com.utkarsh.core.service.CustomerCrudService;

import jakarta.transaction.Transactional;

@Service
public class CustomerCrudServiceImpl implements CustomerCrudService {

	@Autowired
	private CustomerMasterDao customerMasterDao;
	@Autowired
	private CustomerAddressDao customerAddressDao;
	@Autowired
	private CustomerKycDao customerKycDao;
	@Autowired
	private CustomerAssetsDao customerAssetsDao;
	@Autowired
	private CompanyCustomerDetailsDao companyCustomerDetailsDao;
	@Autowired
	private CompanyContactKycDao companyContactKycDao;
	@Autowired
	private CompanyPartnersDao companyPartnersDao;
	@Autowired
	private CustomerAuditLogDao customerAuditLogDao;
	@Autowired
	private CustomerOccupationDao customeroccupationdao;

	@Autowired
	private CountryMasterDao countryMasterDao;
	@Autowired
	private StateMasterDao stateMasterDao;
	@Autowired
	private DistrictMasterDao districtMasterDao;
	@Autowired
	private CityMasterDao cityMasterDao;
	@Autowired
	private TalukaMasterDao talukaMasterDao;
	@Autowired
	private WardMasterDao wardMasterDao;

	@Autowired
	private CustomerMasterMapper masterMapper;
	@Autowired
	private CustomerAddressMapper addressMapper;
	@Autowired
	private CustomerKycMapper kycMapper;
	@Autowired
	private CustomerAssetsMapper assetsMapper;
	@Autowired
	private CompanyCustomerDetailsMapper companyDetailsMapper;
	@Autowired
	private CompanyContactKycMapper companyContactMapper;
	@Autowired
	private CompanyPartnersMapper partnersMapper;
	@Autowired
	private CustomerOccupationMapper occupationmapper;

	@Override
	@Transactional
	public @Nullable Object createIndividualCustomer(CustomerCreateRequest request) {
		CustomerMaster lastCustomer = customerMasterDao.findTopByOrderByCustomerIdDesc();

		CompanyCustomerDetails lastCompanyCustomer = companyCustomerDetailsDao.findTopByOrderByCustomerIdDesc();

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
			List<CustomerKyc> kycList = request.getKyc().stream().map(dto -> {
				CustomerKyc entity = kycMapper.toEntity(dto);
				entity.setCustomerId(nextCustomerId);
				return entity;
			}).collect(Collectors.toList());
			customerKycDao.saveAll(kycList);
		}

		// 4. Save Assets List
		if (request.getAssets() != null) {
			List<CustomerAssets> assetsList = request.getAssets().stream().map(dto -> {
				CustomerAssets entity = assetsMapper.toEntity(dto);
				entity.setCustomerId(nextCustomerId);
				return entity;
			}).collect(Collectors.toList());
			customerAssetsDao.saveAll(assetsList);
		}

		// 5. save Occupation
		if (request.getOccupation() != null) {
			CustomerOccupation Occupation = occupationmapper.toEntity(request.getOccupation());
			Occupation.setCustomerId(nextCustomerId);
			customeroccupationdao.save(Occupation);
		}

		// 8. Create Audit Log
		CustomerAuditLog log = new CustomerAuditLog();
		log.setCustomerId(nextCustomerId);
		log.setActionType("CREATE");
		log.setOfficerId(1); // or dynamic
		log.setUserId(1); // or dynamic
		ZonedDateTime now = ZonedDateTime.now(ZoneId.of("Asia/Kolkata"));
		log.setCreatedAt(now.toLocalDateTime());
		log.setUpdatedAt(now.toLocalDateTime());
		customerAuditLogDao.save(log);

		return "Customer created successfully";
	}

	@Override
	@Transactional
	public Object updateCustomer(String customerId, CustomerUpdateRequest request) {

		if ("Individual".equalsIgnoreCase(request.getType())) {

			/* ================= MASTER ================= */
			if (request.getMaster() != null) {

				CustomerMaster master = customerMasterDao.findByCustomerId(customerId).orElse(new CustomerMaster());

				masterMapper.updateEntity(request.getMaster(), master);
				master.setCustomerId(customerId);

				customerMasterDao.save(master);
			}

			/* ================= ADDRESS ================= */
			if (request.getAddress() != null) {

				CustomerAddress address = customerAddressDao.findByCustomerId(customerId);

				addressMapper.updateEntity(request.getAddress(), address);
				address.setCustomerId(customerId);

				customerAddressDao.save(address);
			}

			if (request.getKyc() != null) {
				for (CustomerKycDTO dto : request.getKyc()) {
					CustomerKyc kyc = customerKycDao.findByCustomerIdAndDocNumber(customerId, dto.getDocNumber());
					if (kyc == null)
						kyc = new CustomerKyc();

					kycMapper.updateEntity(dto, kyc);
					kyc.setCustomerId(customerId);
					customerKycDao.save(kyc);
				}
			}

			if (request.getAssets() != null) {
				for (CustomerAssetsDto dto : request.getAssets()) {
					CustomerAssets asset = customerAssetsDao.findByCustomerIdAndAssetName(customerId,
							dto.getAssetName());
					if (asset == null)
						asset = new CustomerAssets();

					assetsMapper.updateEntity(dto, asset);
					asset.setCustomerId(customerId);
					customerAssetsDao.save(asset);
				}
			}
			if(request.getOccupation()!=null) {
				CustomerOccupation occupation = customeroccupationdao.findByCustomerId(customerId);
				occupationmapper.updateEntity(request.getOccupation(),occupation);
				occupation.setCustomerId(customerId);
				customeroccupationdao.save(occupation);
			}

		} else {

			/* ================= COMPANY DETAILS ================= */
			if (request.getCompanyDetails() != null) {

				CompanyCustomerDetails details = companyCustomerDetailsDao.findByCustomerId(customerId);

				companyDetailsMapper.updateEntity(request.getCompanyDetails(), details);
				details.setCustomerId(customerId);

				companyCustomerDetailsDao.save(details);
			}

			/* ================= COMPANY KYC ================= */
			if (request.getCompanyContact() != null) {

				for (CompanyContactKycDto dto : request.getCompanyContact()) {

					CompanyContactKyc kyc = companyContactKycDao
							.findByCustomerIdAndKycDocNumber(customerId, dto.getKycDocNumber())
							.orElse(new CompanyContactKyc());

					companyContactMapper.updateEntity(dto, kyc);
					kyc.setCustomerId(customerId);

					companyContactKycDao.save(kyc);
				}
			}

			/* ================= PARTNERS ================= */
			if (request.getPartners() != null) {

				for (CompanyPartnersDto dto : request.getPartners()) {

					CompanyPartners partner = companyPartnersDao
							.findByCustomerIdAndPartnerId(customerId, dto.getPartnerId()).orElse(new CompanyPartners());

					partnersMapper.updateEntity(dto, partner);
					partner.setCustomerId(customerId);

					companyPartnersDao.save(partner);
				}
			}
		}

		/* ================= AUDIT LOG ================= */
		CustomerAuditLog log = new CustomerAuditLog();
		log.setCustomerId(customerId);
		log.setActionType("UPDATE");
		log.setOfficerId(request.getUserId());
		log.setUserId(request.getOfficerId());
		ZonedDateTime now = ZonedDateTime.now(ZoneId.of("Asia/Kolkata"));
		log.setCreatedAt(now.toLocalDateTime());
		log.setUpdatedAt(now.toLocalDateTime());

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
		CustomerMaster lastCustomer = customerMasterDao.findTopByOrderByCustomerIdDesc();

		CompanyCustomerDetails lastCompanyCustomer = companyCustomerDetailsDao.findTopByOrderByCustomerIdDesc();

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
				companyContactKycDao.insertCompanyContactKyc(nextCustomerId, dto.getKycDocName(), dto.getKycDocNumber(),
						dto.getKycDocImage());
			});
		}

		// 7. Save Company Partners
		if (request.getPartners() != null) {
			request.getPartners().forEach(dto -> {
				companyPartnersDao.insertPartners(dto.getPartnerId(), nextCustomerId, dto.getPartnerName(),
						dto.getPanNo(), dto.getMobileNo());
			});
		}

		// 8. Create Audit Log
		CustomerAuditLog log = new CustomerAuditLog();
		log.setCustomerId(nextCustomerId);
		log.setActionType("CREATE");
		log.setOfficerId(1); // or dynamic
		log.setUserId(1); // or dynamic
		ZonedDateTime now = ZonedDateTime.now(ZoneId.of("Asia/Kolkata"));
		log.setCreatedAt(now.toLocalDateTime());
		log.setUpdatedAt(now.toLocalDateTime());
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
		CustomerAddress address = customerAddressDao.findByCustomerId(customerId);
		if (address != null) {
			dto.setAddress(addressMapper.toDto(address));
		}

		// 3️⃣ KYC
		List<CustomerKyc> kycList = customerKycDao.findByCustomerId(customerId);

		dto.setKyc(kycList.stream().map(kycMapper::toDto).collect(Collectors.toList()));

		// 4️⃣ Assets
		List<CustomerAssets> assetsList = customerAssetsDao.findByCustomerId(customerId);

		dto.setAssets(assetsList.stream().map(assetsMapper::toDto).collect(Collectors.toList()));

//	    System.out.println("in customer impl");
//	    assetsList.forEach(System.out::println);

		// 5 Occupation Data
		CustomerOccupation occupation = customeroccupationdao.findByCustomerId(customerId);

		dto.setOccupation(occupationmapper.toDto(occupation));

		return dto;
	}

	@Override
	public @Nullable Object getAllCompanys() {

		return companyCustomerDetailsDao.findAll();
	}

	@Override
	public CompanyFullViewDto getFullCompanyData(String customerId) {

		// Company-data
		CompanyFullViewDto dto = new CompanyFullViewDto();

		CompanyCustomerDetails companyDetails = companyCustomerDetailsDao.findByCustomerId(customerId);

		dto.setCompanyDetails(companyDetailsMapper.toDto(companyDetails));

		List<CompanyContactKyc> companyContact = companyContactKycDao.findByCustomerId(customerId);
		dto.setCompanyContact(companyContact.stream().map(companyContactMapper::toDto).collect(Collectors.toList()));

		List<CompanyPartners> companyPartner = companyPartnersDao.findByCustomerId(customerId);
		dto.setPartners(companyPartner.stream().map(partnersMapper::toDto).collect(Collectors.toList()));

		return dto;
	}

	@Override
	public @Nullable AddressDto getAllAddress() {

		AddressDto dto = new AddressDto();

		dto.setCountryMaster(countryMasterDao.findAll());

		dto.setStateMaster(stateMasterDao.findAll());

		dto.setDistrictMaster(districtMasterDao.findAll());

		dto.setCityMaster(cityMasterDao.findAll());
		dto.setTalukaMaster(talukaMasterDao.findAll());
		dto.setWardMaster(wardMasterDao.findAll());

		return dto;
	}

}
