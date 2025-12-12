package com.utkarsh.core.dto;

public class CustomerCreateDTO {

		private CustomerDTO customer;
	    private CustomerCompanyDTO company;
	    private CustomerKycDTO kyc;
	    private CustomerContactDTO contact;
	    private CustomerGuardianDTO guardian;
	    private CustomerOccupationDTO occupation;
	    private CustomerPropertyDTO property;
	    
	    public CustomerCreateDTO(CustomerDTO customer, CustomerCompanyDTO company, CustomerKycDTO kyc,
				CustomerContactDTO contact, CustomerGuardianDTO guardian, CustomerOccupationDTO occupation,
				CustomerPropertyDTO property) {
			super();
			this.customer = customer;
			this.company = company;
			this.kyc = kyc;
			this.contact = contact;
			this.guardian = guardian;
			this.occupation = occupation;
			this.property = property;
		}

		public CustomerCreateDTO() {
			super();
		}

		public CustomerDTO getCustomer() {
			return customer;
		}

		public void setCustomer(CustomerDTO customer) {
			this.customer = customer;
		}

		public CustomerCompanyDTO getCompany() {
			return company;
		}

		public void setCompany(CustomerCompanyDTO company) {
			this.company = company;
		}

		public CustomerKycDTO getKyc() {
			return kyc;
		}

		public void setKyc(CustomerKycDTO kyc) {
			this.kyc = kyc;
		}

		public CustomerContactDTO getContact() {
			return contact;
		}

		public void setContact(CustomerContactDTO contact) {
			this.contact = contact;
		}

		public CustomerGuardianDTO getGuardian() {
			return guardian;
		}

		public void setGuardian(CustomerGuardianDTO guardian) {
			this.guardian = guardian;
		}

		public CustomerOccupationDTO getOccupation() {
			return occupation;
		}

		public void setOccupation(CustomerOccupationDTO occupation) {
			this.occupation = occupation;
		}

		public CustomerPropertyDTO getProperty() {
			return property;
		}

		public void setProperty(CustomerPropertyDTO property) {
			this.property = property;
		}
	    
}
