package com.utkarsh.core.dto;

import java.util.List;

public class CustomerUpdateRequest {

	private CustomerMasterDto master;
    private CustomerAddressDto address;
    private List<CustomerKycDTO> kyc;
    private List<CustomerAssetsDto> assets;
    private CompanyCustomerDetailsDto companyDetails;
    private CompanyContactKycDto companyContact;
    private List<CompanyPartnersDto> partners;

    public CustomerUpdateRequest() {}

	public CustomerUpdateRequest(CustomerMasterDto master, CustomerAddressDto address, List<CustomerKycDTO> kyc,
			List<CustomerAssetsDto> assets, CompanyCustomerDetailsDto companyDetails,
			CompanyContactKycDto companyContact, List<CompanyPartnersDto> partners) {
		super();
		this.master = master;
		this.address = address;
		this.kyc = kyc;
		this.assets = assets;
		this.companyDetails = companyDetails;
		this.companyContact = companyContact;
		this.partners = partners;
	}

	public CustomerMasterDto getMaster() {
		return master;
	}

	public void setMaster(CustomerMasterDto master) {
		this.master = master;
	}

	public CustomerAddressDto getAddress() {
		return address;
	}

	public void setAddress(CustomerAddressDto address) {
		this.address = address;
	}

	public List<CustomerKycDTO> getKyc() {
		return kyc;
	}

	public void setKyc(List<CustomerKycDTO> kyc) {
		this.kyc = kyc;
	}

	public List<CustomerAssetsDto> getAssets() {
		return assets;
	}

	public void setAssets(List<CustomerAssetsDto> assets) {
		this.assets = assets;
	}

	public CompanyCustomerDetailsDto getCompanyDetails() {
		return companyDetails;
	}

	public void setCompanyDetails(CompanyCustomerDetailsDto companyDetails) {
		this.companyDetails = companyDetails;
	}

	public CompanyContactKycDto getCompanyContact() {
		return companyContact;
	}

	public void setCompanyContact(CompanyContactKycDto companyContact) {
		this.companyContact = companyContact;
	}

	public List<CompanyPartnersDto> getPartners() {
		return partners;
	}

	public void setPartners(List<CompanyPartnersDto> partners) {
		this.partners = partners;
	}
    
}
