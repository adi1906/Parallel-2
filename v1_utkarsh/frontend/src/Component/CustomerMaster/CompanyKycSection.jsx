import React, { useState, useEffect } from "react";
import { kycSchema } from "../../validation/schemas";
import { validateObject } from "../../validation/validator";
import "../../ComponentCss/onboarding.css";
import { useTranslation } from "react-i18next";

const CompanyKycSection = ({
  data,              // KYC documents array
  onChange,          // updates KYC documents
  companyData,       //  NEW: company-level object from parent
  onCompanyChange    //  NEW: updates company-level object
}) => {

  /* =====================================================
      Company-level identification fields
     ===================================================== */
  const [companyIds, setCompanyIds] = useState({
    panNo: "",
    exciseNo: "",
    faxNo: "",
    tanNo: "",
    salesNo: ""
  });

  const { i18n, t } = useTranslation();
  const isMarathi = i18n.language === "mr";

  /* =====================================================
      Sync local companyIds with parent object
     ===================================================== */
  // useEffect(() => {
  //   if (onCompanyChange) {
  //     onCompanyChange({
  //       ...companyData,
  //       companyIds //  merged properly
  //     });
  //   }
  // }, [companyIds]);

//   useEffect(() => {
//   if (onCompanyChange) {
//     onCompanyChange(companyIds); // send only updated ids
//   }
// }, [companyIds, onCompanyChange]);

  const handleCompanyChange = (field, value) => {
    setCompanyIds(prev => ({
      ...prev,
      [field]: value
    }));
    const updated = { ...companyIds, [field]: value };
  setCompanyIds(updated);

  if (onCompanyChange) onCompanyChange(updated); // only here
  };

  /* =====================================================
      Existing KYC document logic (UNCHANGED)
     ===================================================== */
  const [entry, setEntry] = useState({
    name: "",
    number: "",
    kycDocImage: null
  });

  const [errors, setErrors] = useState({});

  const updateEntry = (field, value) => {
    const updated = { ...entry, [field]: value };
    setEntry(updated);

    const validationErrors = validateObject(updated, kycSchema);
    setErrors(validationErrors);
  };

  const addKyc = () => {
    const validationErrors = validateObject(entry, kycSchema);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    // 🔹 Only KYC documents are added here (correct)
    onChange([...data, entry]);

    setEntry({ name: "", number: "", image: null });
  };

  const handleImage = async (file) => {
    if (!file) return;
    const base64 = await toBase64(file); // Converts file to Base64
    updateEntry("kycDocImage", base64);   // Save actual Base64, not filename
  };
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result.split(",")[1]; // remove "data:image/...;base64,"
        resolve(result);
      };
      reader.onerror = reject;
    });

  return (
    <div className="section">

      {/* =====================================================
          Company Identification Details
         ===================================================== */}
      <h3>{t("companyDetails")}</h3>

      <div className="grid-2">
        <label>
          {t("panNo")}.
          <input
            value={companyIds.panNo}
            onChange={(e) => handleCompanyChange("panNo", e.target.value)}
          />
        </label>

        <label>
          {t("exciseNo")}.
          <input
            value={companyIds.exciseNo}
            onChange={(e) => handleCompanyChange("exciseNo", e.target.value)}
          />
        </label>

        <label>
          {t("faxNo")}.
          <input
            value={companyIds.faxNo}
            onChange={(e) => handleCompanyChange("faxNo", e.target.value)}
          />
        </label>

        <label>
          {t("tanNo")}.
          <input
            value={companyIds.tanNo}
            onChange={(e) => handleCompanyChange("tanNo", e.target.value)}
          />
        </label>

        <label>
          {t("salesNo")}.
          <input
            value={companyIds.salesNo}
            onChange={(e) => handleCompanyChange("salesNo", e.target.value)}
          />
        </label>
      </div>

      <hr />

      {/* =====================================================
          KYC Documents (UNCHANGED)
         ===================================================== */}
      <h3>{t("kycDocuments")}</h3>

      <label>
        {t("documentName")} :
        <input
          value={entry.name}
          onChange={(e) => updateEntry("name", e.target.value)}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </label>

      <label>
        {t("documentNumber")} :
        <input
          value={entry.number}
          onChange={(e) => updateEntry("number", e.target.value)}
        />
        {errors.number && <span className="error-text">{errors.number}</span>}
      </label>

      <label>
        {t("uploadImage")} :
        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleImage(e.target.files[0])}
        />

      </label>

      <button type="button" onClick={addKyc}>
        {t("save")}
      </button>

      <table className="kyc-table">
        <thead>
          <tr>
            <th>{t("name")}</th>
            <th>{t("number")}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((doc, i) => (
            <tr key={i}>
              <td>{doc.name}</td>
              <td>{doc.number}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompanyKycSection;
