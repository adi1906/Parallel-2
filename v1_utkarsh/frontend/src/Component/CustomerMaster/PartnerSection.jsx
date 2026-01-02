import React, { useState } from "react";
import { partnerSchema } from "../../validation/schemas";
import { validateObject } from "../../validation/validator";
import { useTranslation } from "react-i18next";

const PartnerSection = ({ data = [], onChange }) => {
  const [partner, setPartner] = useState({
    customerId: "",
    name: "",
    pan: "",
    mobile: ""
  });
  const { t } = useTranslation();

  const [errors, setErrors] = useState({});

  const updatePartner = (field, value) => {
    const updated = { ...partner, [field]: value };
    setPartner(updated);

    const validationErrors = validateObject(updated, partnerSchema);
    setErrors(validationErrors);
  };

  const addPartner = () => {
    const validationErrors = validateObject(partner, partnerSchema);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    onChange([...data, partner]);
    setPartner({ customerId: "", name: "", pan: "", mobile: "" });
  };

  return (
    <div className="section">
      <h3>{t("partnersSection")}</h3>

      <label>
        {t("customerId")} :
        <input
          value={partner.customerId}
          onChange={(e) => updatePartner("customerId", e.target.value)}
        />
        {errors.customerId && <span className="error-text">{errors.customerId}</span>}
      </label>

      <label>
        {t("name")} :
        <input
          value={partner.name}
          onChange={(e) => updatePartner("name", e.target.value)}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </label>

      <label>
        {t("pan")} :
        <input
          value={partner.pan}
          onChange={(e) => updatePartner("pan", e.target.value)}
        />
      </label>

      <label>
        {t("mobile")} :
        <input
          value={partner.mobile}
          onChange={(e) => updatePartner("mobile", e.target.value)}
        />
        {errors.mobile && <span className="error-text">{errors.mobile}</span>}
      </label>

      <button type="button" onClick={addPartner}>
        {t("addPartner")}
      </button>

      <table>
        <thead>
          <tr>
            <th>{t("customerId")}</th>
            <th>{t("name")}</th>
            <th>{t("pan")}</th>
            <th>{t("mobile")}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p, i) => (
            <tr key={i}>
              <td>{p.customerId}</td>
              <td>{p.name}</td>
              <td>{p.pan}</td>
              <td>{p.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PartnerSection;
