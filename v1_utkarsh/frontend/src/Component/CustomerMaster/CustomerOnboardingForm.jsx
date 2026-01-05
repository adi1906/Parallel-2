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
import { useTranslation } from "react-i18next";
import CustomerSearch from "./CustomerSearch";



/* MINIMAL CHANGE: company object expanded */
const initialFormData = {
  customerType: "Individual",
  customerMaster: { customerId: "", name: { first: "", middle: "", last: "" } },
  address: { local: {}, permanent: {} },
  business: {},
  kyc: [],

  assets: {
    list: [],
    annualIncome: "",
    netWorth: "",
    usableAcre: "",
    usableGuntha: "",
    totalAcre: "",
    totalGuntha: "",
    eAgreementDate: ""
  },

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
  const { t } = useTranslation();
  // const isMarathi = i18n.language === "mr";
  const [showSearch, setShowSearch] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const showSubmitBar = formEnabled && !selectedCustomerId;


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
  // const updateCompanyFields = (field, value) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     company: {
  //       ...prev.company,
  //       [field]: value
  //     }
  //   }));
  // };


  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!formEnabled) return;
    if (formData.customerType === "Company") {
      try {
        const response = await fetch(
          "http://localhost:8181/customers/v1/create/company",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              companyDetails: {
                companyname: formData.company.name,
                constitutionType: formData.company.constitution,
                natureOfBusiness: formData.company.nature,
                dateOfEstablishment: formData.company.estDate,
                country: formData.address?.permanent?.country,
                state: formData.address?.permanent?.state,
                district: formData.address?.permanent?.district,
                taluka: formData.address?.permanent?.taluka,
                cityOrVillage: formData.address?.permanent?.city,
                address: formData.address?.permanent?.address,
                wardNo: formData.address?.permanent?.wardNo,
                pincode: formData.address?.permanent?.pincode,
                phoneNo1: formData.address?.permanent?.phone1,
                phoneNo2: formData.address?.permanent?.phone2,
                email: formData.address?.permanent?.email,
                website: formData.address?.permanent?.website,
                faxNo: formData.company.faxNo,
                panCardNo: formData.company.panNo,
                exciseNo: formData.company.exciseNo,
                tanNo: formData.company.tanNo,
                salesNo: formData.company.salesNo,
              },
              companyContact: formData.kyc.map(k => ({
                kycDocName: k.name,
                kycDocNumber: k.number,
                kycDocImage: k.kycDocImage,
              })),
              partners: formData.partners.map(p => ({
                partnerId: p.customerId,
                partnerName: p.name,
                panNo: p.pan,
                mobileNo: p.mobile
              }))
            })
          }
        );

        const result = await response.json();
        console.log("BACKEND RESPONSE", result);

        if (!response.ok) {
          alert("Company creation failed");
          return;
        }

        alert("Company created successfully ✅");
        setFormEnabled(false);
      } catch (error) {
        console.error("Company submit error", error);
      }
    }
    else {
      try {
        const response = await fetch('http://localhost:8181/customers/v1/create/individual', {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            master: {
              customerType: "Individual",
              firstName: formData.customerMaster?.name?.first,
              middleName: formData.customerMaster?.name?.middle,
              lastName: formData.customerMaster?.name?.last,
              fatherOrHusbandName: formData.customerMaster?.fatherHusbandName,
              gender: formData.customerMaster?.gender,
              dateOfBirth: formData.customerMaster?.dob,
              isMinor: formData.customerMaster?.minor === "Yes" ? true : false,
              parentName: formData.customerMaster?.parentName,
              maritalStatus: formData.customerMaster?.maritalStatus,
              education: formData.customerMaster?.education,
              religion: formData.customerMaster?.religion,
              caste: formData.customerMaster?.caste,
              subCaste: formData.customerMaster?.subCaste,
              bloodGroup: formData.customerMaster?.bloodGroup,
              address: formData.address?.local?.address,
              phoneNo: formData.address?.local?.mobile1,
              emailId: formData.customerMaster?.email,
              emailId1: formData.customerMaster?.email1,
              emailId2: formData.customerMaster?.email2,
              panCardNo: formData.customerMaster?.pan,
              aadhaarCardNo: formData.customerMaster?.aadhaar,
              gstNo: formData.customerMaster?.gst,
              introducerId: formData.customerMaster?.introducerId,
              photoBase64: formData.customerMaster?.photo,
              signatureBase64: formData.customerMaster?.signature
            },

            address: {
              localCountry: formData.address?.local?.country,
              localState: formData.address?.local?.state,
              localDistrict: formData.address?.local?.district,
              localTaluka: formData.address?.local?.taluka,
              localCityOrVillage: formData.address?.local?.city,
              localAddress: formData.address?.local?.address,
              localWardNo: formData.address?.local?.wardNo,
              localPincode: formData.address?.local?.pincode,
              localPhone1: formData.address?.local?.phone1,
              localPhone2: formData.address?.local?.phone2,
              localMobile1: formData.address?.local?.mobile1,
              localMobile2: formData.address?.local?.mobile2,

              permanentCountry: formData.address?.permanent?.country,
              permanentState: formData.address?.permanent?.state,
              permanentDistrict: formData.address?.permanent?.district,
              permanentTaluka: formData.address?.permanent?.taluka,
              permanentCityOrVillage: formData.address?.permanent?.city,
              permanentAddress: formData.address?.permanent?.address,
              permanentWardNo: formData.address?.permanent?.wardNo,
              permanentPincode: formData.address?.permanent?.pincode,
              permanentPhone1: formData.address?.permanent?.phone1,
              permanentPhone2: formData.address?.permanent?.phone2,
              permanentMobile1: formData.address?.permanent?.mobile1,
              permanentMobile2: formData.address?.permanent?.mobile2
            },

            kyc: formData.kyc.map(k => ({
              // docId: k.docId,
              docName: k.name,
              docNumber: k.number,
              docPhoto: k.image
            })),

            // assets: formData.assets ? [{
            //   assetId: formData.assets.assetId,       // Not available

            //   assetPhoto: formData.assets.assetPhoto, // Not available

            //   list : formData.assets.list.map(lst =>({
            //     assetName: formData.assets.list.name,   // Not available
            //     assetValue: formData.assets.list.amount,   // Not available
            //   })),


            //   annualIncome: formData.assets.annualIncome,
            //   netWorth: formData.assets.netWorth,
            //   usableLandAcre: formData.assets.usableAcre,
            //   usableLandGuntha: formData.assets.usableGuntha,
            //   totalLandAcre: formData.assets.totalAcre,
            //   totalLandGuntha: formData.assets.totalGuntha,
            //   eAgreementEndDate: formData.assets.eAgreementDate
            // }] : []

            assets: formData.assets?.list
              ? formData.assets.list.map(item => ({
                assetName: item.name,          // ✅ comes from your component
                assetValue: item.amount,       // ✅ comes from your component

                assetPhoto: formData.assets.assetPhoto || null,

                annualIncome: formData.assets.annualIncome,
                netWorth: formData.assets.netWorth,
                usableLandAcre: formData.assets.usableAcre,
                usableLandGuntha: formData.assets.usableGuntha,
                totalLandAcre: formData.assets.totalAcre,
                totalLandGuntha: formData.assets.totalGuntha,
                eAgreementEndDate: formData.assets.eAgreementDate
              })) : []


          })
        });

        const result = await response.json();
        if (!response.ok) {
          console.error("Backend error:", result);
          alert("Company creation failed");
          return;
        }

        console.log("Company created:", result);
        alert("Company customer created successfully ✅");
      } catch (error) { }
    }
    console.log("Form submitted:", formData);
    setFormEnabled(false);
  };

  const handleNew = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // setFormData(initialFormData);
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


   
  const handleCustomerSelect = async (c) => {
    try {
      const res = await fetch(
        `http://localhost:8181/customers/v1/fullCustomer/${c.customerId}`
      );

      if (!res.ok) throw new Error("Failed to load customer");

      const full = await res.json();
      console.log(full);
      setFormData({
        customerType: full.customerType,

        customerMaster: {
          customerId: c.customerId,
          name: {
            first: full.master?.firstName || "",
            middle: full.master?.middleName || "",
            last: full.master?.lastName || ""
          },
          fatherHusbandName: full.master?.fatherOrHusbandName,
          gender: full.master?.gender,
          dob: full.master?.dateOfBirth,
          minor: full.master?.isMinor ? "Yes" : "No",
          parentName: full.master?.parentName,
          address: full.master?.address,
          mobile1: full.master?.phoneNo,
          maritalStatus: full.master?.maritalStatus,
          education: full.master?.education,
          religion: full.master?.religion,
          caste: full.master?.caste,
          subCaste: full.master?.subCaste,
          bloodGroup: full.master?.bloodGroup,
          email: full.master?.emailId,
          email1: full.master?.emailId1,
          email2: full.master?.emailId2,
          pan: full.master?.panCardNo,
          aadhaar: full.master?.aadhaarCardNo,
          gst: full.master?.gstNo,
          introducerId: full.master?.introducerId,
          photo: full.master?.photoBase64,
          signature: full.master?.signatureBase64
        },

        address: {
          local: {
            country: full.address?.localCountry || "",
            state: full.address?.localState || "",
            district: full.address?.localDistrict || "",
            taluka: full.address?.localTaluka || "",
            city: full.address?.localCityOrVillage || "",
            address: full.address?.localAddress || "",
            wardNo: full.address?.localWardNo || "",
            pincode: full.address?.localPincode || "",
            phone1: full.address?.localPhone1 || "",
            phone2: full.address?.localPhone2 || "",
            mobile1: full.address?.localMobile1 || "",
            mobile2: full.address?.localMobile2 || ""
          },
          permanent: {
            country: full.address?.permanentCountry || "",
            state: full.address?.permanentState || "",
            district: full.address?.permanentDistrict || "",
            taluka: full.address?.permanentTaluka || "",
            city: full.address?.permanentCityOrVillage || "",
            address: full.address?.permanentAddress || "",
            wardNo: full.address?.permanentWardNo || "",
            pincode: full.address?.permanentPincode || "",
            phone1: full.address?.permanentPhone1 || "",
            phone2: full.address?.permanentPhone2 || "",
            mobile1: full.address?.permanentMobile1 || "",
            mobile2: full.address?.permanentMobile2 || ""
          }
        },


        business:  {
          occupation: full.occupation?.occupationId,
          address : full.occupation?.occupationAddress,
          occupationType : full.occupation?.occupationName,
          email : full.occupation?.occupationEmail,
          phone1 : full.occupation?.occupationPhone1,
          phone2 : full.occupation?.occupationPhone2,
        },

        kyc: full.kyc.map(k => ({
              // docId: k.docId,
             name : k.docName,
              number : k.docNumber,
             image : k.docPhoto
            })) || [],

        assets: {

          list: full.assets.map(item=>({
                name: item.assetName,         
               amount : item.assetValue, 
          })) || [],

          annualIncome: full.assets?.[0]?.annualIncome,
          netWorth: full.assets?.[0]?.netWorth,
          usableAcre: full.assets?.[0]?.usableLandAcre,
          usableGuntha: full.assets?.[0]?.usableLandGuntha,
          totalAcre: full.assets?.[0]?.totalLandAcre,
          totalGuntha: full.assets?.[0]?.totalLandGuntha,
          eAgreementDate : full.assets?.[0]?.eAgreementEndDate,

        },

        

        company: full.company || {
          panNo: "",
          exciseNo: "",
          faxNo: "",
          tanNo: "",
          salesNo: ""
        },

        partners: full.partners || []
      });

      setSelectedCustomerId(c.customerId);
      setFormEnabled(true);
      setShowSearch(false);

    } catch (err) {
      console.error(err);
      alert("Unable to load full customer data");
    }
  };


  if (showSearch) {
    return (
      <CustomerSearch
        onBack={() => setShowSearch(false)}
        onCustomerSelect={handleCustomerSelect}
      />

    );
  }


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

              {/* <CompanyKycSection
                data={formData.kyc}
                companyData={formData.company}
                onChange={(updatedKyc) => updateSection("kyc", updatedKyc)}
                onCompanyChange={(companyIds) =>
                  updateSection("company", { ...formData.company, ...companyIds })
                }
              /> */}


              <PartnerSection
                data={formData.partners}
                onChange={(u) => updateSection("partners", u)}
              />
            </>
          )}
        </fieldset>
      </form>

      <div className="bottom-actions">
        {!showSubmitBar ?(
          <>
            <button type="button" onClick={handleNew}>{t("new")}</button>

            {/* <button type="button">{t("search")}</button> */}
            <button type="button" onClick={() => setShowSearch(true)}>
              {t("search")}
            </button>

            {/* <button type="button">{t("update")}</button> */}
            <button
              type="button"
              disabled={!selectedCustomerId}
              onClick={() => alert("Update API integration pending")}
            >
              {t("update")}
            </button>


            <button type="button" className="exit-btn" onClick={handleExit}>{t("close")}</button>
          </>
        ) : (
          <>
            <button type="submit" form="onboarding-form" className="submit-btn">
              {t("submit")}
            </button>
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              {t("cancel")}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerOnboardingForm;
