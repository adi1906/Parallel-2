import React, { useState } from "react";
import { kycSchema } from "../../validation/schemas";
import { validateObject } from "../../validation/validator";
import "../../ComponentCss/onboarding.css";
import { useTranslation } from "react-i18next";

const KYCSection = ({ data, onChange }) => {
  const [entry, setEntry] = useState({
    name: "",
    number: "",
    image: null
  });

  const [errors, setErrors] = useState({});
  const { t } = useTranslation();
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

    onChange([...data, entry]);
    setEntry({ name: "", number: "", image: null });
  };

  const handleImage = async (file) => {
    if (!file) return;
    const base64 = await toBase64(file); // Converts file to Base64
    updateEntry("image", base64);   // Save actual Base64, not filename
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

      {/* <label>
       {t("uploadImage")} :
        <input
          type="file"
          accept="image/*"
          onChange={(e) => updateEntry("image", e.target.files[0])}
        />
      </label> */}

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

export default KYCSection;