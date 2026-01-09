import React, { useState } from "react";
import { companySchema } from "../../validation/schemas";
import { allowTextOnly, validateObject } from "../../validation/validator";
import { useTranslation } from "react-i18next";

const CompanyDetailsSection = ({ data, onChange }) => {
  const [errors, setErrors] = useState({});
   const { i18n, t } = useTranslation();
  const isMarathi = i18n.language === "mr";
  const safe = {
    name: data.name || "",
    constitution: data.constitution || "",
    nature: data.nature || "",
    estDate: data.estDate || ""
  };

  const update = (field, value) => {
    const updated = { ...safe, [field]: value };
    onChange(updated);
    setErrors(validateObject(updated, companySchema));
  };

  return (
    <div className="section">
      <h3>{t("companyFirmDetails")}</h3>

      <label>
        {t("companyFirmName")} :
        <input
          value={safe.name}
          onChange={(e) => update("name", e.target.value)}
          onKeyDown={e=>{allowTextOnly(e)}}
          className={isMarathi ? "shivaji-font" : ""}
        />
      </label>

      <label>
       {t("constitution")} :
        <select
          value={safe.constitution}
          onChange={(e) => update("constitution", e.target.value)}
          className={isMarathi ? "shivaji-font" : ""}
        >
          <option value="">{t("select")}</option>
          <option>{t("soleProprietorship")}</option>
          <option>{t("partnership")}</option>
          <option>{t("pvtLtd")}</option>
        </select>
      </label>

      <label>
        {t("natureOfBusiness")} :
        <input
          value={safe.nature}
          onChange={(e) => update("nature", e.target.value)}
          className={isMarathi ? "shivaji-font" : ""}
          onKeyDown={e=>allowTextOnly(e,isMarathi)}
        />
      </label>

      <label>
        {t("dateOfEstablishment")} :
        <input
          type="date"
          value={safe.estDate}
          onChange={(e) => update("estDate", e.target.value)}
        />
      </label>
    </div>
  );
};

export default CompanyDetailsSection;

