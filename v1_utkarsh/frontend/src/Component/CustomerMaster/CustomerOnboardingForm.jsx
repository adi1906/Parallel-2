import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import CustomerBasicInfo from "./CustomerBasicInfo";
import CustomerMasterSection from "./CustomerMasterSection";
import AddressSection from "./AddressSection";
import BusinessSection from "./BusinessSection";
import KYCSection from "./KYCSection";
import AssetsSection from "./AssetsSection";
import CompanyDetailsSection from "./CompanyDetailsSection";
import PartnerSection from "./PartnerSection";
import CompanyAddressSection from "./CompanyAddressSection";
import CompanyKycSection from "./CompanyKycSection";
import "../../ComponentCss/onboarding.css";


/* MINIMAL CHANGE: company object expanded */
const initialFormData = {
  customerType: "Individual",
  customerMaster: { customerId: "", name: { first: "", middle: "", last: "" } },
  address: { local: {}, permanent: {} },
  business: {},
  kyc: [],
  assets: {},
  company: {
    panNo: "",
    exciseNo: "",
    faxNo: "",
    tanNo: "",
    salesNo: ""
  },
  partners: []
};

const CustomerOnboardingForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [formEnabled, setFormEnabled] = useState(false);
  const navigate = useNavigate();

  const updateSection = (section, updatedData) => {
    setFormData(prev => ({ ...prev, [section]: updatedData }));
  };

  const updateCustomerType = (value) => {
    setFormData(prev => ({ ...prev, customerType: value }));
  };

  const updateCustomerId = (value) => {
    setFormData(prev => ({
      ...prev,
      customerMaster: { ...prev.customerMaster, customerId: value }
    }));
  };

  /*  NEW (SAFE): update company identifiers only */
  const updateCompanyFields = (field, value) => {
    setFormData(prev => ({
      ...prev,
      company: {
        ...prev.company,
        [field]: value
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!formEnabled) return;

    console.log("Form submitted:", formData);
    setFormEnabled(false);
  };

  const handleNew = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFormData(initialFormData);
    setFormEnabled(true);
  };

  const handleCancel = () => {
    setFormEnabled(false);
    setFormData(initialFormData);
  };

  const handleExit = () => {
    setFormEnabled(false);
    navigate("/navbar");
  };

  return (
    <div className="onboarding-wrapper">
      <form
        id="onboarding-form"
        className="onboarding-form"
        onSubmit={handleSubmit}
        noValidate
        autoComplete="off"
      >


        <fieldset
          key={formEnabled ? "enabled" : "disabled"}
          disabled={!formEnabled}
        >

          <CustomerBasicInfo
            customerType={formData.customerType}
            customerId={formData.customerMaster.customerId}
            onTypeChange={updateCustomerType}
            onIdChange={updateCustomerId}
          />

          {formData.customerType === "Individual" && (
            <>
              <CustomerMasterSection
                data={formData.customerMaster}
                onChange={(u) => updateSection("customerMaster", u)}
              />
              <AddressSection
                data={formData.address}
                onChange={(u) => updateSection("address", u)}
              />
              <BusinessSection
                data={formData.business}
                onChange={(u) => updateSection("business", u)}
              />
              <KYCSection
                data={formData.kyc}
                onChange={(u) => updateSection("kyc", u)}
              />
              <AssetsSection
                data={formData.assets}
                onChange={(u) => updateSection("assets", u)}
              />
            </>
          )}

          {formData.customerType === "Company" && (
            <>
              <CompanyDetailsSection
                data={formData.company}
                onChange={(u) => updateSection("company", u)}
              />
              <CompanyAddressSection
                data={formData.address}
                onChange={(u) => updateSection("address", u)}
              />

              {/*  ONLY CHANGE HERE */}
              {/*<CompanyKycSection
                data={formData.kyc}
                companyData={formData.company}
                onChange={(u) => updateSection("kyc", u)}
                onCompanyChange={updateCompanyFields}
              />*/}

              <CompanyKycSection
                data={formData.kyc}
                onChange={(updated) => updateSection("kyc", updated)}
                onCompanyChange={(companyData) =>
                  updateSection("company", {
                    ...formData.company,
                    ...companyData
                  })
                }
              />


              <PartnerSection
                data={formData.partners}
                onChange={(u) => updateSection("partners", u)}
              />
            </>
          )}
        </fieldset>
      </form>

      <div className="bottom-actions">
        {!formEnabled ? (
          <>
            <button type="button" onClick={handleNew}>New</button>
            <button type="button">Search</button>
            <button type="button">Update</button>
            <button type="button" className="exit-btn" onClick={handleExit}>Close</button>
          </>
        ) : (
          <>
            <button type="submit" form="onboarding-form" className="submit-btn">
              Submit
            </button>
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerOnboardingForm;
