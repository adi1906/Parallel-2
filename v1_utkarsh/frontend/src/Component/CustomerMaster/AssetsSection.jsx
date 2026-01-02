import React, { useState } from "react";
import { assetSchema, assetsSummarySchema } from "../../validation/schemas";
import { validateObject } from "../../validation/validator";
import { useTranslation } from "react-i18next";

const AssetsSection = ({ data = {}, onChange }) => {
  const [asset, setAsset] = useState({ name: "", amount: "" });
  const [errors, setErrors] = useState({});
  const [summaryErrors, setSummaryErrors] = useState({});
  const { t } = useTranslation();
  const safe = {
    list: data.list || [],
    annualIncome: data.annualIncome || "",
    netWorth: data.netWorth || "",
    usableAcre: data.usableAcre || "",
    usableGuntha: data.usableGuntha || "",
    totalAcre: data.totalAcre || "",
    totalGuntha: data.totalGuntha || "",
    eAgreementDate: data.eAgreementDate || "",
    assetPhoto: data.assetPhoto || null

  };

  const updateSummary = (field, value) => {
    const updated = { ...safe, [field]: value };
    onChange(updated);

    const validationErrors = validateObject(updated, assetsSummarySchema);
    setSummaryErrors(validationErrors);
  };

  const validateAndUpdate = (updated) => {
  onChange(updated);
};

  const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    // reader.onload = () => resolve(reader.result);
     reader.onload = () => {
        const result = reader.result.split(",")[1]; // remove "data:image/...;base64,"
        resolve(result);
      };
    reader.onerror = error => reject(error);
  });
};


const handlePhotoFile = async (file) => {
  if (!file) return;

  const previewUrl = URL.createObjectURL(file);
  // setPhotoPreview(previewUrl);

  const base64 = await fileToBase64(file);

  validateAndUpdate({
    ...safe,
    assetPhoto: base64 // 👈 base64 string instead of File
  });
};

  const addAsset = () => {
    const validationErrors = validateObject(asset, assetSchema);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const updatedList = [...safe.list, asset];
    onChange({ ...safe, list: updatedList });

    setAsset({ name: "", amount: "" });
  };

  return (
    <div className="section">
      <h3>{t("assetsSection")}</h3>

      <label>
        {t("assetName")} :
        <input
          value={asset.name}
          onChange={(e) => setAsset({ ...asset, name: e.target.value })}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </label>

      <label>
        {t("amount")} :
        <input
          value={asset.amount}
          onChange={(e) => setAsset({ ...asset, amount: e.target.value })}
        />
        {errors.amount && <span className="error-text">{errors.amount}</span>}
      </label>

      <button type="button" onClick={addAsset}>
        {t("add")}
      </button>

      <table>
        <thead>
          <tr>
            <th>{t("name")}</th>
            <th>{t("amount")}</th>
          </tr>
        </thead>
        <tbody>
          {safe.list.map((a, i) => (
            <tr key={i}>
              <td>{a.name}</td>
              <td>{a.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary Fields */}
      <label>
        {t("annualIncome")} :
        <input
          value={safe.annualIncome}
          onChange={(e) => updateSummary("annualIncome", e.target.value)}
        />
        {summaryErrors.annualIncome && (
          <span className="error-text">{summaryErrors.annualIncome}</span>
        )}
      </label>

      <label>
        {t("netWorth")} :
        <input
          value={safe.netWorth}
          onChange={(e) => updateSummary("netWorth", e.target.value)}
        />
        {summaryErrors.netWorth && (
          <span className="error-text">{summaryErrors.netWorth}</span>
        )}
      </label>

      <label>
        {t("usableLandAcre")} :
        <input
          value={safe.usableAcre}
          onChange={(e) => updateSummary("usableAcre", e.target.value)}
        />
      </label>

      <label>
        {t("usableLandGuntha")} :
        <input
          value={safe.usableGuntha}
          onChange={(e) => updateSummary("usableGuntha", e.target.value)}
        />
      </label>

      <label>
        {t("totalLandAcre")} :
        <input
          value={safe.totalAcre}
          onChange={(e) => updateSummary("totalAcre", e.target.value)}
        />
      </label>

      <label>
        {t("totalLandGuntha")} :
        <input
          value={safe.totalGuntha}
          onChange={(e) => updateSummary("totalGuntha", e.target.value)}
        />
      </label>

      <label>
        {t("eAgreementEndDate")} :
        <input
          type="date"
          value={safe.eAgreementDate}
          onChange={(e) => updateSummary("eAgreementDate", e.target.value)}
        />
      </label>

      {/* PHOTO */}
      <label>
        {t("uploadPhoto")}
        <input type="file" accept="image/*" onChange={e => handlePhotoFile(e.target.files[0])} />

      </label>
    </div>
  );
};

export default AssetsSection;
