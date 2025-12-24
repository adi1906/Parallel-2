package com.utkarsh.core.dto;

import java.util.List;

public class CompanyCreateRequestDTO {

	  private CompanyCustomerDetailsDto companyDetails;
	    private CompanyContactKycDto companyContact;
	    private List<CompanyPartnersDto> partners;
		public CompanyCreateRequestDTO(CompanyCustomerDetailsDto companyDetails, CompanyContactKycDto companyContact,
				List<CompanyPartnersDto> partners) {
			super();
			this.companyDetails = companyDetails;
			this.companyContact = companyContact;
			this.partners = partners;
		}
		public CompanyCreateRequestDTO() {
			super();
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
