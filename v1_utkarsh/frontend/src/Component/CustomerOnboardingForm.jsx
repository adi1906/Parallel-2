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





//--------- New and Exit button Not Working ------------------------------------


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// import CustomerBasicInfo from "./CustomerBasicInfo";
// import CustomerMasterSection from "./CustomerMasterSection";
// import AddressSection from "./AddressSection";
// import BusinessSection from "./BusinessSection";
// import KYCSection from "./KYCSection";
// import AssetsSection from "./AssetsSection";
// import CompanyDetailsSection from "./CompanyDetailsSection";
// import PartnerSection from "./PartnerSection";
// import CompanyAddressSection from "./CompanyAddressSection";

// import "../ComponentCss/onboarding.css";

// const initialFormData = {
//   customerType: "Individual",
//   customerMaster: { customerId: "", name: { first: "", middle: "", last: "" } },
//   address: { local: {}, permanent: {} },
//   business: {},
//   kyc: [],
//   assets: {},
//   company: {},
//   partners: []
// };

// const CustomerOnboardingForm = () => {
//   const [formData, setFormData] = useState(initialFormData);
//   const [formEnabled, setFormEnabled] = useState(false);

//   const navigate = useNavigate();

//   const updateSection = (section, updatedData) => {
//     setFormData(prev => ({ ...prev, [section]: updatedData }));
//   };

//   const updateCustomerType = (value) => {
//     setFormData(prev => ({ ...prev, customerType: value }));
//   };

//   const updateCustomerId = (value) => {
//     setFormData(prev => ({
//       ...prev,
//       customerMaster: { ...prev.customerMaster, customerId: value }
//     }));
//   };

//   //  NEW: proper handler
//   const handleNew = () => {
//     setFormData(initialFormData);
//     setFormEnabled(true);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form submitted:", formData);
//     setFormEnabled(false);
//   };

//   const handleCancel = () => {
//     setFormEnabled(false);
//     setFormData(initialFormData);
//   };

//   //  NEW: Exit behavior
//   const handleExit = () => {
//     setFormEnabled(false);
//     navigate("/navbar"); // leave onboarding screen
//   };

//   return (
//     <div className="onboarding-wrapper">
//       <form
//         id="onboarding-form"
//         className="onboarding-form"
//         onSubmit={handleSubmit}
//       >
//         <CustomerBasicInfo
//           customerType={formData.customerType}
//           customerId={formData.customerMaster.customerId}
//           onTypeChange={updateCustomerType}
//           onIdChange={updateCustomerId}
//         />

//         {/* 🔒 Disable unless enabled */}
//         <fieldset disabled={!formEnabled}>
//           {formData.customerType === "Individual" && (
//             <>
//               <CustomerMasterSection
//                 data={formData.customerMaster}
//                 onChange={(updated) => updateSection("customerMaster", updated)}
//               />
//               <AddressSection
//                 data={formData.address}
//                 onChange={(updated) => updateSection("address", updated)}
//               />
//               <BusinessSection
//                 data={formData.business}
//                 onChange={(updated) => updateSection("business", updated)}
//               />
//               <KYCSection
//                 data={formData.kyc}
//                 onChange={(updated) => updateSection("kyc", updated)}
//               />
//               <AssetsSection
//                 data={formData.assets}
//                 onChange={(updated) => updateSection("assets", updated)}
//               />
//             </>
//           )}

//           {formData.customerType === "Company" && (
//             <>
//               <CompanyDetailsSection
//                 data={formData.company}
//                 onChange={(updated) => updateSection("company", updated)}
//               />
//               <CompanyAddressSection
//                 data={formData.address}
//                 onChange={(updated) => updateSection("address", updated)}
//               />
//               <KYCSection
//                 data={formData.kyc}
//                 onChange={(updated) => updateSection("kyc", updated)}
//               />
//               <PartnerSection
//                 data={formData.partners}
//                 onChange={(updated) => updateSection("partners", updated)}
//               />
//             </>
//           )}
//         </fieldset>
//       </form>

//       {/* 🔽 Bottom Action Bar */}
//       <div className="bottom-actions">
//         {!formEnabled ? (
//           <>
//             <button type="button" onClick={handleNew}>New</button>
//             <button type="button">Search</button>
//             <button type="button">Update</button>
//             <button type="button" onClick={handleExit}>Exit</button>
//           </>
//         ) : (
//           <>
//             <button
//               type="submit"
//               form="onboarding-form"
//               className="submit-btn"
//             >
//               Submit
//             </button>
//             <button type="button" onClick={handleCancel}>Cancel</button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CustomerOnboardingForm;




//---------- updated new and exit functionality --------------------------------------------

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// import CustomerBasicInfo from "./CustomerBasicInfo";
// import CustomerMasterSection from "./CustomerMasterSection";
// import AddressSection from "./AddressSection";
// import BusinessSection from "./BusinessSection";
// import KYCSection from "./KYCSection";
// import AssetsSection from "./AssetsSection";
// import CompanyDetailsSection from "./CompanyDetailsSection";
// import PartnerSection from "./PartnerSection";
// import CompanyAddressSection from "./CompanyAddressSection";

// import "../ComponentCss/onboarding.css";

// const initialFormData = {
//   customerType: "Individual",
//   customerMaster: { customerId: "", name: { first: "", middle: "", last: "" } },
//   address: { local: {}, permanent: {} },
//   business: {},
//   kyc: [],
//   assets: {},
//   company: {},
//   partners: []
// };

// const CustomerOnboardingForm = () => {
//   const [formData, setFormData] = useState(initialFormData);
//   const [formEnabled, setFormEnabled] = useState(false);

//   const navigate = useNavigate();

//   const updateSection = (section, updatedData) => {
//     setFormData(prev => ({ ...prev, [section]: updatedData }));
//   };

//   const updateCustomerType = (value) => {
//     setFormData(prev => ({ ...prev, customerType: value }));
//   };

//   const updateCustomerId = (value) => {
//     setFormData(prev => ({
//       ...prev,
//       customerMaster: { ...prev.customerMaster, customerId: value }
//     }));
//   };

//   //  CHANGE 1: New handler (enable form safely)
//   const handleNew = () => {
//     setFormData(initialFormData);
//     setFormEnabled(true);
//   };

//   //  CHANGE 2: DEFENSIVE GUARD in submit
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     //  VERY IMPORTANT: prevent accidental submit
//     if (!formEnabled) return;

//     console.log("Form submitted:", formData);
//     setFormEnabled(false);
//   };

//   const handleCancel = () => {
//     setFormEnabled(false);
//     setFormData(initialFormData);
//   };

//   const handleExit = () => {
//     setFormEnabled(false);
//     navigate("/navbar");
//   };

//   return (
//     <div className="onboarding-wrapper">
//       <form
//         id="onboarding-form"
//         className="onboarding-form"
//         onSubmit={handleSubmit}
//       >
//         <CustomerBasicInfo
//           customerType={formData.customerType}
//           customerId={formData.customerMaster.customerId}
//           onTypeChange={updateCustomerType}
//           onIdChange={updateCustomerId}
//         />

//         {/*  CHANGE 3: FORCE re-mount when enabling/disabling */}
//         <fieldset
//           key={formEnabled ? "enabled" : "disabled"}  //  CRITICAL FIX
//           disabled={!formEnabled}
//         >
//           {formData.customerType === "Individual" && (
//             <>
//               <CustomerMasterSection
//                 data={formData.customerMaster}
//                 onChange={(updated) => updateSection("customerMaster", updated)}
//               />
//               <AddressSection
//                 data={formData.address}
//                 onChange={(updated) => updateSection("address", updated)}
//               />
//               <BusinessSection
//                 data={formData.business}
//                 onChange={(updated) => updateSection("business", updated)}
//               />
//               <KYCSection
//                 data={formData.kyc}
//                 onChange={(updated) => updateSection("kyc", updated)}
//               />
//               <AssetsSection
//                 data={formData.assets}
//                 onChange={(updated) => updateSection("assets", updated)}
//               />
//             </>
//           )}

//           {formData.customerType === "Company" && (
//             <>
//               <CompanyDetailsSection
//                 data={formData.company}
//                 onChange={(updated) => updateSection("company", updated)}
//               />
//               <CompanyAddressSection
//                 data={formData.address}
//                 onChange={(updated) => updateSection("address", updated)}
//               />
//               <KYCSection
//                 data={formData.kyc}
//                 onChange={(updated) => updateSection("kyc", updated)}
//               />
//               <PartnerSection
//                 data={formData.partners}
//                 onChange={(updated) => updateSection("partners", updated)}
//               />
//             </>
//           )}
//         </fieldset>
//       </form>

//       {/* 🔽 Bottom Action Bar */}
//       <div className="bottom-actions">
//         {!formEnabled ? (
//           <>
//             {/*  CHANGE 4: Explicit button types */}
//             <button type="button" onClick={handleNew}>New</button>
//             <button type="button">Search</button>
//             <button type="button">Update</button>
//             <button type="button" onClick={handleExit}>Prev</button>
//           </>
//         ) : (
//           <>
//             {/*  ONLY submit button submits the form */}
//             <button
//               type="submit"
//               form="onboarding-form"
//               className="submit-btn"
//             >
//               Submit
//             </button>
//             <button type="button" onClick={handleCancel}>Cancel</button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CustomerOnboardingForm;




//========== only companykycsection remaining data is not changing =======================



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// import CustomerBasicInfo from "./CustomerBasicInfo";
// import CustomerMasterSection from "./CustomerMasterSection";
// import AddressSection from "./AddressSection";
// import BusinessSection from "./BusinessSection";
// import KYCSection from "./KYCSection";
// import AssetsSection from "./AssetsSection";
// import CompanyDetailsSection from "./CompanyDetailsSection";
// import PartnerSection from "./PartnerSection";
// import CompanyAddressSection from "./CompanyAddressSection";
// import CompanyKycSection from "./CompanyKycSection";
// import "../ComponentCss/onboarding.css";

// const initialFormData = {
//   customerType: "Individual",
//   customerMaster: { customerId: "", name: { first: "", middle: "", last: "" } },
//   address: { local: {}, permanent: {} },
//   business: {},
//   kyc: [],
//   assets: {},
//   company: {},
//   partners: []
// };

// const CustomerOnboardingForm = () => {
//   const [formData, setFormData] = useState(initialFormData);
//   const [formEnabled, setFormEnabled] = useState(false);

//   const navigate = useNavigate();

//   const updateSection = (section, updatedData) => {
//     setFormData(prev => ({ ...prev, [section]: updatedData }));
//   };

//   const updateCustomerType = (value) => {
//     setFormData(prev => ({ ...prev, customerType: value }));
//   };

//   const updateCustomerId = (value) => {
//     setFormData(prev => ({
//       ...prev,
//       customerMaster: { ...prev.customerMaster, customerId: value }
//     }));
//   };

//   //  CHANGE 1: HARD BLOCK auto-submit
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     e.stopPropagation();

//     //  GUARANTEE: submit only when form is enabled
//     if (!formEnabled) {
//       console.warn("Blocked accidental submit");
//       return;
//     }

//     console.log("Form submitted:", formData);
//     setFormEnabled(false);
//   };

//   //  CHANGE 2: New NEVER submits
//   const handleNew = (e) => {
//     e.preventDefault();
//     e.stopPropagation();

//     setFormData(initialFormData);
//     setFormEnabled(true);
//   };

//   const handleCancel = () => {
//     setFormEnabled(false);
//     setFormData(initialFormData);
//   };

//   const handleExit = () => {
//     setFormEnabled(false);
//     navigate("/navbar");
//   };

//   return (
//     <div className="onboarding-wrapper">

//       {/*  CHANGE 3: Explicit noValidate & autoComplete off */}
//       <form
//         id="onboarding-form"
//         className="onboarding-form"
//         onSubmit={handleSubmit}
//         noValidate
//         autoComplete="off"
//       >


//         {/*  CHANGE 4: Force remount */}
//         <fieldset
//           key={formEnabled ? "enabled" : "disabled"}
//           disabled={!formEnabled}
//         >

//           <CustomerBasicInfo
//             customerType={formData.customerType}
//             customerId={formData.customerMaster.customerId}
//             onTypeChange={updateCustomerType}
//             onIdChange={updateCustomerId}
//           />

//           {formData.customerType === "Individual" && (
//             <>
//               <CustomerMasterSection
//                 data={formData.customerMaster}
//                 onChange={(updated) => updateSection("customerMaster", updated)}
//               />
//               <AddressSection
//                 data={formData.address}
//                 onChange={(updated) => updateSection("address", updated)}
//               />
//               <BusinessSection
//                 data={formData.business}
//                 onChange={(updated) => updateSection("business", updated)}
//               />
//               <KYCSection
//                 data={formData.kyc}
//                 onChange={(updated) => updateSection("kyc", updated)}
//               />
//               <AssetsSection
//                 data={formData.assets}
//                 onChange={(updated) => updateSection("assets", updated)}
//               />
//             </>
//           )}

//           {formData.customerType === "Company" && (
//             <>
//               <CompanyDetailsSection
//                 data={formData.company}
//                 onChange={(updated) => updateSection("company", updated)}
//               />
//               <CompanyAddressSection
//                 data={formData.address}
//                 onChange={(updated) => updateSection("address", updated)}
//               />
//               <CompanyKycSection
//                 data={formData.kyc}
//                 onChange={(updated) => updateSection("kyc", updated)}
//               />
//               <PartnerSection
//                 data={formData.partners}
//                 onChange={(updated) => updateSection("partners", updated)}
//               />
//             </>
//           )}
//         </fieldset>
//       </form>

//       {/*  CHANGE 5: Bottom actions are 100% safe */}
//       <div className="bottom-actions">
//         {!formEnabled ? (
//           <>
//             <button type="button" onClick={handleNew}>New</button>
//             <button type="button">Search</button>
//             <button type="button">Update</button>
//             <button type="button" className="exit-btn" onClick={handleExit}>Prev</button>
//           </>
//         ) : (
//           <>
//             <button
//               type="submit"
//               form="onboarding-form"
//               className="submit-btn"
//             >
//               Submit
//             </button>
//             <button type="button" className="cancel-btn" onClick={handleCancel}>Cancel</button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CustomerOnboardingForm;


//================================================================================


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
import "../ComponentCss/onboarding.css";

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
            <button type="button" className="exit-btn" onClick={handleExit}>Prev</button>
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
