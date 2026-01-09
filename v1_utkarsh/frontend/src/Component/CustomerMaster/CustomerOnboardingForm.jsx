import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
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
import CompanySearch from "./CompanySearch";
import "../../ComponentCss/CustomerMasterSection.css";
import { customerMasterSchema, addressSchema } from "../../validation/schemas";
import { validateObject } from "../../validation/validator";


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
  const [showSearch, setShowSearch] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const showSubmitBar = formEnabled && !selectedCustomerId;
  const [searchMode, setSearchMode] = useState("customer"); // "customer" or "company"
  const { user } = useSelector((u) => u.auth);

  const [errors, setErrors] = useState({
    customerMaster: {},
    address: {}
  });

  const updateSection = (section, updatedData) => {
    setFormData(prev => ({ ...prev, [section]: updatedData }));

    if (section === "customerMaster") {
      setErrors(prev => ({
        ...prev,
        customerMaster: validateObject(updatedData, customerMasterSchema)
      }));
    }

    if (section === "address") {
      setErrors(prev => ({
        ...prev,
        address: validateObject(updatedData, addressSchema)
      }));
    }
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

  const hasErrors = (errors) => {
    return Object.values(errors).some(val => {
      if (!val) return false;
      if (typeof val === "string") return val.trim() !== "";
      if (typeof val === "object") return hasErrors(val);
      return false;
    });
  };

  const isFormValid = () => {
    if (formData.customerType === "Individual") {
      const customerErrors = validateObject(
        formData.customerMaster,
        customerMasterSchema
      );

      const addressErrors = validateObject(
        formData.address,
        addressSchema
      );

      return !hasErrors(customerErrors) && !hasErrors(addressErrors);
    }

    if (formData.customerType === "Company") {
      return !!formData.company?.name?.trim();
    }

    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formEnabled) return;
    const customerErrors = validateObject(
      formData.customerMaster,
      customerMasterSchema
    );

    const addressErrors = validateObject(
      formData.address,
      addressSchema
    );
   console.log("Customer Errors:", customerErrors);
  console.log("Address Errors:", addressErrors);

 
  if (hasErrors(customerErrors) || hasErrors(addressErrors)) {
    setErrors({ customerMaster: customerErrors, address: addressErrors });
    alert("Please fix validation errors before submitting.");

    document.querySelector(".input-error")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    return; // ✅ Stop submission
  }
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
            occupation: {
              occupationId: formData.business?.occupation,
              occupationName: formData.business?.occupationType,
              occupationAddress: formData.business?.address,
              occupationEmail: formData.business?.email,
              occupationPhone1: formData.business?.phone1,
              occupationPhone2: formData.business?.phone2
            },


            kyc: formData.kyc.map(k => ({
              // docId: k.docId,
              docName: k.name,
              docNumber: k.number,
              docPhoto: k.image
            })),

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

  const handleUpdate = async () => {

    if (!isFormValid()) {
      const customerErrors = validateObject(formData.customerMaster, customerMasterSchema);
      const addressErrors = validateObject(formData.address, addressSchema);

      setErrors({
        customerMaster: customerErrors,
        address: addressErrors
      });

      alert("Please fix validation errors before updating");
      return;
    }


    if (!selectedCustomerId) {
      alert("No customer selected for update");
      return;
    }

    try {
      let url = `http://localhost:8181/customers/v1/update/${selectedCustomerId}`;
      let payload = formData.customerType === "Company"
        ? {
          userId: user?.userId,
          officerId: user?.userId,
          type: formData.customerType,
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
          companyContact: formData.kyc.map((k) => ({
            kycDocName: k.name,
            kycDocNumber: k.number,
            kycDocImage: k.kycDocImage,
          })),
          partners: formData.partners.map((p) => ({
            partnerId: p.customerId,
            partnerName: p.name,
            panNo: p.pan,
            mobileNo: p.mobile,
          })),
        }
        : {
          userId: user?.userId,
          officerId: user?.userId,
          type: formData.customerType,
          master: {

            firstName: formData.customerMaster?.name?.first,
            middleName: formData.customerMaster?.name?.middle,
            lastName: formData.customerMaster?.name?.last,
            fatherOrHusbandName: formData.customerMaster?.fatherHusbandName,
            gender: formData.customerMaster?.gender,
            dateOfBirth: formData.customerMaster?.dob,
            isMinor: formData.customerMaster?.minor === "Yes",
            parentName: formData.customerMaster?.parentName,
            maritalStatus: formData.customerMaster?.maritalStatus,
            education: formData.customerMaster?.education,
            religion: formData.customerMaster?.religion,
            caste: formData.customerMaster?.caste,
            subCaste: formData.customerMaster?.subCaste,
            bloodGroup: formData.customerMaster?.bloodGroup,
            address: formData.customerMaster?.address,
            phoneNo: formData.customerMaster?.mobile1,
            emailId: formData.customerMaster?.email,
            panCardNo: formData.customerMaster?.pan,
            aadhaarCardNo: formData.customerMaster?.aadhaar,
            gstNo: formData.customerMaster?.gst,
            introducerId: formData.customerMaster?.introducerId,
            photoBase64: formData.customerMaster?.photo,
            signatureBase64: formData.customerMaster?.signature,
          },
          address: formData.address,
          occupation: {
            occupationId: formData.business?.occupation,
            occupationName: formData.business?.occupationType,
            occupationAddress: formData.business?.address,
            occupationEmail: formData.business?.email,
            occupationPhone1: formData.business?.phone1,
            occupationPhone2: formData.business?.phone2
          },

          kyc: formData.kyc.map((k) => ({
            docName: k.name,
            docNumber: k.number,
            docPhoto: k.image,
          })),
        };

      const response = await fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      console.log(response);
      if (!response.ok) {
        const text = await response.text();
        console.error("Update failed:", text);
        alert("Update failed ❌");
        return;
      }

      // Only parse JSON if there is content
      const contentLength = response.headers.get("content-length");
      if (contentLength && parseInt(contentLength) > 0) {
        const result = await response.json();
        console.log("Update successful:", result);
      } else {
        console.log("Update successful: no content returned");
      }

      alert("Customer updated successfully ✅");
      setFormEnabled(false);
    } catch (err) {
      console.error("Update error:", err);
      alert("Unable to update customer");
    }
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
        business: {
          occupation: full.occupation?.occupationId,
          address: full.occupation?.occupationAddress,
          occupationType: full.occupation?.occupationName,
          email: full.occupation?.occupationEmail,
          phone1: full.occupation?.occupationPhone1,
          phone2: full.occupation?.occupationPhone2,
        },

        kyc: full.kyc.map(k => ({
          // docId: k.docId,
          name: k.docName,
          number: k.docNumber,
          image: k.docPhoto
        })) || [],

        assets: {

          list: full.assets.map(item => ({
            name: item.assetName,
            amount: item.assetValue,
          })) || [],

          annualIncome: full.assets?.[0]?.annualIncome,
          netWorth: full.assets?.[0]?.netWorth,
          usableAcre: full.assets?.[0]?.usableLandAcre,
          usableGuntha: full.assets?.[0]?.usableLandGuntha,
          totalAcre: full.assets?.[0]?.totalLandAcre,
          totalGuntha: full.assets?.[0]?.totalLandGuntha,
          eAgreementDate: full.assets?.[0]?.eAgreementEndDate,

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

  const handleCompanySelect = async (company) => {
    try {
      const res = await fetch(
        `http://localhost:8181/customers/v1/fullCompany/${company.customerId}`
      );

      if (!res.ok) throw new Error("Failed to load customer");

      const data = await res.json();

      console.log("Company Name:", data.companyDetails.tanNo);

      setFormData((prev) => ({
        ...prev,
        customerType: "Company",
        customerMaster: { customerId: company.customerId },

        company: {
          ...prev.company,
          name: data.companyDetails.companyname || "",
          constitution: data.companyDetails.constitutionType || "",
          nature: data.companyDetails.natureOfBusiness || "",
          estDate: data.companyDetails.dateOfEstablishment || "",

          panNo: data.companyDetails?.panCardNo || "",
          exciseNo: data.companyDetails?.exciseNo || "",
          faxNo: data.companyDetails?.faxNo || "",
          tanNo: data.companyDetails?.tanNo || "",
          salesNo: data.companyDetails?.salesNo || ""

        },

        address: {
          ...prev.address,
          permanent: {
            country: data.companyDetails.country || "",
            state: data.companyDetails.state || "",
            district: data.companyDetails.district || "",
            taluka: data.companyDetails.taluka || "",
            city: data.companyDetails.cityOrVillage || "",
            address: data.companyDetails.address || "",
            wardNo: data.companyDetails.wardNo || "",
            pincode: data.companyDetails.pincode || "",
            phone1: data.companyDetails.phoneNo1 || "",
            phone2: data.companyDetails.phoneNo2 || "",
            email: data.companyDetails.email || "",
            website: data.companyDetails.website || ""
          }
        },

        kyc: data.companyContact?.map(k => ({
          name: k.kycDocName,
          number: k.kycDocNumber,
          kycDocImage: k.kycDocImage
        })) || [],

        // partners: data.partners || []

        partners: data.partners.map(p => ({
          customerId: p.partnerId,
          name: p.partnerName,
          pan: p.panNo,
          mobile: p.mobileNo
        })) || []

      }));

      setSelectedCustomerId(company.customerId);
      setFormEnabled(true);
      setShowSearch(false);

    } catch (err) {
      console.error(err);
      alert("Unable to load full customer data");
    }
  };

  return (
    <div className="onboarding-wrapper">

      {showSearch && (
        <div style={{ margin: 10 }}>
          {/* === Search Mode Selector (Always Visible) === */}
          <div style={{ padding: 10, border: "1px solid #ccc", marginBottom: 10 }}>
            <strong>{t("search")}:</strong>

            <label style={{ marginLeft: 10 }}>
              <input
                type="radio"
                name="searchMode"
                value="customer"
                checked={searchMode === "customer"}
                onChange={() => setSearchMode("customer")}
              />
              {t("individual")}
            </label>

            <label style={{ marginLeft: 10 }}>
              <input
                type="radio"
                name="searchMode"
                value="company"
                checked={searchMode === "company"}
                onChange={() => setSearchMode("company")}
              />
              {t("company")}
            </label>

            <button
              style={{ marginLeft: 10 }}
              onClick={() => setShowSearch(false)}
            >
              {t("close")}
            </button>
          </div>

          {/* === Render Component Based on Selection === */}
          {searchMode === "customer" && (
            <CustomerSearch
              onBack={() => setShowSearch(false)}
              onCustomerSelect={handleCustomerSelect}
            />
          )}

          {searchMode === "company" && (
            <CompanySearch
              onBack={() => setShowSearch(false)}
              onCompanySelect={handleCompanySelect}
            />
          )}
        </div>
      )}

      {!showSearch && (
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
                  errors={errors.customerMaster}
                />



                <AddressSection
                  data={formData.address}
                  onChange={(u) => updateSection("address", u)}
                  errors={errors.address}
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

                <CompanyKycSection
                  data={formData.kyc}
                  companyData={formData.company}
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
      )}

      {!showSearch && (

        <div className="bottom-actions">
          {!showSubmitBar ? (
            <>
              <button type="button" onClick={handleNew} >{t("new")}</button>



              <button
                type="button"
                onClick={() => setShowSearch(prev => !prev)}
              >
                {t("search")}
              </button>


              <button type="button" disabled={!selectedCustomerId} onClick={handleUpdate}>
                {t("update")}
              </button>




              <button type="button" className="exit-btn" onClick={handleExit}>{t("close")}</button>
            </>
          ) : (
            <>
              <button type="submit" form="onboarding-form" className="submit-btn" >
                {t("submit")}
              </button>
              <button type="button" className="cancel-btn" onClick={handleCancel}>
                {t("cancel")}
              </button>
            </>
          )}

        </div>
      )}

    </div>

  );
};

export default CustomerOnboardingForm;