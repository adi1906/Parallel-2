// import React, { useState } from "react";

// import CustomerBasicInfo from "./CustomerBasicInfo";
// import CustomerMasterSection from "./CustomerMasterSection";
// import AddressSection from "./AddressSection";
// import BusinessSection from "./BusinessSection";
// import KYCSection from "./KYCSection";
// import AssetsSection from "./AssetsSection";
// import CompanyDetailsSection from "./CompanyDetailsSection";
// import PartnerSection from "./PartnerSection";
// import "../ComponentCss/onboarding.css";
// import CompanyAddressSection from "../Component/CompanyAddressSection";

// const CustomerOnboardingForm = () => {
//   const [formData, setFormData] = useState({
//     customerType: "Individual",

//     customerMaster: {
//       customerId: "",
//       name: { first: "", middle: "", last: "" }
//     },

//     address: { local: {}, permanent: {} },
//     business: {},
//     kyc: [],
//     assets: {},
//     company: {},
//     partners: []
//   });

//   const updateSection = (section, updatedData) => {
//     setFormData(prev => ({
//       ...prev,
//       [section]: updatedData
//     }));
//   };

//   const updateCustomerType = (value) => {
//     setFormData(prev => ({
//       ...prev,
//       customerType: value
//     }));
//   };

//   const updateCustomerId = (value) => {
//     setFormData(prev => ({
//       ...prev,
//       customerMaster: {
//         ...prev.customerMaster,
//         customerId: value
//       }
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//   };

//   return (
//     <form className="onboarding-form" onSubmit={handleSubmit}>

//       {/*  Shared Component */}
//       <CustomerBasicInfo
//         customerType={formData.customerType}
//         customerId={formData.customerMaster.customerId}
//         onTypeChange={updateCustomerType}
//         onIdChange={updateCustomerId}
//       />

//       {/*  Always show Customer Master */}
//       {/* <CustomerMasterSection
//         data={formData.customerMaster}
//         onChange={(updated) => updateSection("customerMaster", updated)}
//       /> */}

//       {/*  Individual Flow */}
//       {formData.customerType === "Individual" && (
//         <>
//           <CustomerMasterSection
//             data={formData.customerMaster}
//             onChange={(updated) => updateSection("customerMaster", updated)}
//           />

//           <AddressSection
//             data={formData.address}
//             onChange={(updated) => updateSection("address", updated)}
//           />

//           <BusinessSection
//             data={formData.business}
//             onChange={(updated) => updateSection("business", updated)}
//           />

//           <KYCSection
//             data={formData.kyc}
//             onChange={(updated) => updateSection("kyc", updated)}
//           />

//           <AssetsSection
//             data={formData.assets}
//             onChange={(updated) => updateSection("assets", updated)}
//           />
//         </>
//       )}

//       {/* Company Flow */}
//       {formData.customerType === "Company" && (
//         <>
//           <CompanyDetailsSection
//             data={formData.company}
//             onChange={(updated) => updateSection("company", updated)}
//           />

//           <CompanyAddressSection
//             data={formData.address}
//             onChange={(updated) => updateSection("address", updated)}
//           />

//           <KYCSection
//             data={formData.kyc}
//             onChange={(updated) => updateSection("kyc", updated)}
//           />

//           <PartnerSection
//             data={formData.partners}
//             onChange={(updated) => updateSection("partners", updated)}
//           />
//         </>
//       )}

//       <button type="submit" className="submit-btn">
//         Submit
//       </button>
//     </form>
//   );
// };

// export default CustomerOnboardingForm;

import React, { useState } from "react";

import CustomerBasicInfo from "./CustomerBasicInfo";
import CustomerMasterSection from "./CustomerMasterSection";
import AddressSection from "./AddressSection";
import BusinessSection from "./BusinessSection";
import KYCSection from "./KYCSection";
import AssetsSection from "./AssetsSection";
import CompanyDetailsSection from "./CompanyDetailsSection";
import PartnerSection from "./PartnerSection";
import "../ComponentCss/onboarding.css";
import CompanyAddressSection from "../Component/CompanyAddressSection";

const initialFormData = {
  customerType: "Individual",
  customerMaster: { customerId: "", name: { first: "", middle: "", last: "" } },
  address: { local: {}, permanent: {} },
  business: {},
  kyc: [],
  assets: {},
  company: {},
  partners: []
};

const CustomerOnboardingForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [formEnabled, setFormEnabled] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormEnabled(false); // ✅ disable after submit
    // ❌ do not clear data here
  };

  const handleCancel = () => {
    setFormEnabled(false);
    setFormData(initialFormData); // ✅ clear all data
  };

  return (
    <div className="onboarding-wrapper">
      <form id="onboarding-form" className="onboarding-form" onSubmit={handleSubmit}>
        <CustomerBasicInfo
          customerType={formData.customerType}
          customerId={formData.customerMaster.customerId}
          onTypeChange={updateCustomerType}
          onIdChange={updateCustomerId}
        />

        {/* ✅ Disable form unless enabled */}
        <fieldset disabled={!formEnabled}>
          {formData.customerType === "Individual" && (
            <>
              <CustomerMasterSection
                data={formData.customerMaster}
                onChange={(updated) => updateSection("customerMaster", updated)}
              />
              <AddressSection
                data={formData.address}
                onChange={(updated) => updateSection("address", updated)}
              />
              <BusinessSection
                data={formData.business}
                onChange={(updated) => updateSection("business", updated)}
              />
              <KYCSection
                data={formData.kyc}
                onChange={(updated) => updateSection("kyc", updated)}
              />
              <AssetsSection
                data={formData.assets}
                onChange={(updated) => updateSection("assets", updated)}
              />
            </>
          )}

          {formData.customerType === "Company" && (
            <>
              <CompanyDetailsSection
                data={formData.company}
                onChange={(updated) => updateSection("company", updated)}
              />
              <CompanyAddressSection
                data={formData.address}
                onChange={(updated) => updateSection("address", updated)}
              />
              <KYCSection
                data={formData.kyc}
                onChange={(updated) => updateSection("kyc", updated)}
              />
              <PartnerSection
                data={formData.partners}
                onChange={(updated) => updateSection("partners", updated)}
              />
            </>
          )}
        </fieldset>
      </form>

      {/* ✅ Bottom action bar */}
      <div className="bottom-actions">
        {!formEnabled ? (
          <>
            <button type="button" onClick={() => setFormEnabled(true)}>New</button>
            <button type="button">Search</button>
            <button type="button">Update</button>
             <button type="button">Exit</button>
          </>
        ) : (
          <>
            <button type="submit" form="onboarding-form" className="submit-btn">Submit</button>
            <button type="button" onClick={handleCancel}>Cancel</button>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerOnboardingForm;
