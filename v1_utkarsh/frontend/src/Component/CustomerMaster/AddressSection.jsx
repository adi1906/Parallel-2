

import React, { useState, useEffect } from "react";
import { addressSchema } from "../../validation/schemas";
import { validateObject, allowNumberOnly } from "../../validation/validator";
import "../../ComponentCss/onboarding.css";
import { useTranslation } from "react-i18next";

const AddressSection = ({ data = {}, onChange , errors={}}) => {
  const { i18n, t } = useTranslation();
  const isMarathi = i18n.language === "mr";

  // const [errors, setErrors] = useState({});
  const [addressData, setAddressData] = useState({
    countryMaster: [],
    stateMaster: [],
    districtMaster: [],
    talukaMaster: [],
    cityMaster: [],
    wardMaster: []
  });


 

  useEffect(() => {
    const fetchAddress = async () => {
      try {
        const response = await fetch(
          "http://localhost:8181/customers/v1/address",
          { credentials: "include" }
        );

        if (!response.ok) {
          throw new Error("HTTP error " + response.status);
        }

        const data = await response.json(); // ✅ await it
        console.log("ADDRESS DATA:", data);

        setAddressData(data);
      } catch (error) {
        console.error(error);
        alert("Can't fetch the Address.");
      }
    };

    fetchAddress();
  }, []);


  // ✅ FIX 1: safe moved to state
  const [safe, setSafe] = useState({
    local: {
      country: data.local?.country || "",
      state: data.local?.state || "",
      district: data.local?.district || "",
      taluka: data.local?.taluka || "",
      city: data.local?.city || "",
      address: data.local?.address || "",
      wardNo: data.local?.wardNo || "",
      pincode: data.local?.pincode || "",
      phone1: data.local?.phone1 || "",
      phone2: data.local?.phone2 || "",
      mobile1: data.local?.mobile1 || "",
      mobile2: data.local?.mobile2 || ""
    },
    permanent: {
      country: data.permanent?.country || "",
      state: data.permanent?.state || "",
      district: data.permanent?.district || "",
      taluka: data.permanent?.taluka || "",
      city: data.permanent?.city || "",
      address: data.permanent?.address || "",
      wardNo: data.permanent?.wardNo || "",
      pincode: data.permanent?.pincode || "",
      phone1: data.permanent?.phone1 || "",
      phone2: data.permanent?.phone2 || "",
      mobile1: data.permanent?.mobile1 || "",
      mobile2: data.permanent?.mobile2 || ""
    }
  });


  // ✅ FIX 2: correct update
  const update = (section, field, value) => {
    const updated = {
      ...safe,
      [section]: { ...safe[section], [field]: value }
    };

    setSafe(updated);
    onChange(updated);

    // setErrors({
    //   ...errors,
    //   [section]: validateObject(updated[section], addressSchema)
    // });
  };

  // ✅ FIX 3: copy functions update state
  const copyLocalToPermanent = () => {
    const updated = { ...safe, permanent: { ...safe.local } };
    setSafe(updated);
    onChange(updated);
    // setErrors({
    //   ...errors,
    //   permanent: validateObject(updated.permanent, addressSchema)
    // });
  };

  // ✅ Reusable block
  const renderAddressBlock = (title, section) => (
    <div className="address-block">
      <h4>{title}</h4>

     
      <label>
        {t("country")} :
        <select
          value={safe[section].country}
          onChange={e => update(section, "country", e.target.value)}
          className={isMarathi ? "shivaji-font" : ""}
        >
          <option value="">{t("select")}</option>

          {addressData.countryMaster.map(country => (
            <option key={country.countryId} value={country.countryId}>
              {country.countryName}
            </option>
          ))}
        </select>
      </label>


     

      <label>
        {t("state")} :
        <select
          value={safe[section].state}
          onChange={e => update(section, "state", e.target.value)}
          className={isMarathi ? "shivaji-font" : ""}
        >
          <option value="">{t("select")}</option>

          {addressData.stateMaster
            .filter(state => state.countryId === safe[section].country)
            .map(state => (
              <option key={state.stateId} value={state.stateId}>
                {state.stateName}
              </option>
            ))}
        </select>
      </label>


 
      <label>
        {t("district")} :
        <select
          value={safe[section].district}
          onChange={e => update(section, "district", e.target.value)}
          className={isMarathi ? "shivaji-font" : ""}
        >
          <option value="">{t("select")}</option>

          {addressData.districtMaster
            .filter(d => d.stateId === Number(safe[section].state))
            .map(d => (
              <option key={d.districtId} value={d.districtId}>
                {d.districtName}
              </option>
            ))}
        </select>
      </label>


   
      <label>
        {t("taluka")} :
        <select
          value={safe[section].taluka}
          onChange={e => update(section, "taluka", e.target.value)}
          className={isMarathi ? "shivaji-font" : ""}
        >
          <option value="">{t("select")}</option>

          {addressData.talukaMaster
            .filter(tl => tl.districtId === Number(safe[section].district))
            .map(tl => (
              <option key={tl.talukaId} value={tl.talukaId}>
                {tl.talukaName}
              </option>
            ))}
        </select>
      </label>


      

      <label>
        {t("cityVillage")} :
        <select
          value={safe[section].city}
          onChange={e => update(section, "city", e.target.value)}
          className={isMarathi ? "shivaji-font" : ""}
        >
          <option value="">{t("select")}</option>

          {addressData.cityMaster
            .filter(c => c.talukaId === Number(safe[section].taluka))
            .map(c => (
              <option key={c.cityCode} value={c.cityCode}>
                {c.cityName}
              </option>
            ))}
        </select>
      </label>

      <label>
       <span> {t("address")} :<span className="required">*</span></span>
        <textarea value={safe[section].address} onChange={e => update(section, "address", e.target.value)}
          className={isMarathi ? "shivaji-font" : ""} />
        {errors.address && <span className="error-text">{errors.address}</span>}
      </label>

      
      <label>
        {t("wardNo")} :
        <select
          value={safe[section].wardNo}
          onChange={e => update(section, "wardNo", e.target.value)}
        >
          <option value="">{t("select")}</option>

          {addressData.wardMaster
            .filter(w => w.cityCode === Number(safe[section].city))
            .map(w => (
              <option key={w.wardId} value={w.wardId}>
                {w.wardName}
              </option>
            ))}
        </select>

        {errors?.[section]?.wardNo && (
          <span className="error-text">{errors[section].wardNo}</span>
        )}
      </label>


      <label>
        {t("pincode")} :
        <input value={safe[section].pincode} onChange={e => { if (e.target.value.length <= 6) { update(section, "pincode", e.target.value) } }} onKeyDown={e => allowNumberOnly(e)} />
      </label>

      <label>
        {t("phoneNo1")} :
        <input value={safe[section].phone1} onChange={e => { if (e.target.value.length <= 10) { update(section, "phone1", e.target.value) } }} onKeyDown={e => allowNumberOnly(e)} />
      </label>

      <label>
        {t("phoneNo2")} :
        <input value={safe[section].phone2} onChange={e => { if (e.target.value.length <= 10) { update(section, "phone2", e.target.value) } }} onKeyDown={e => allowNumberOnly(e)} />
      </label>

      <label>
         <span> {t("mobileNo1")} :<span className="required">*</span></span> 
        <input value={safe[section].mobile1} onChange={e => { if (e.target.value.length <= 10) { update(section, "mobile1", e.target.value) } }} onKeyDown={e => allowNumberOnly(e)} />
      </label>

      <label>
        {t("mobileNo2")} :
        <input value={safe[section].mobile2} onChange={e => { if (e.target.value.length <= 10) { update(section, "mobile2", e.target.value) } }} onKeyDown={e => allowNumberOnly(e)} />
      </label>
    </div>
  );

  return (
    <div className="section">
      <h3>{t("addressDetails")}</h3>

      <div className="address-container">
        {renderAddressBlock(t("localAddress"), "local")}

        <div className="copy-button">
          <button type="button" onClick={copyLocalToPermanent}>&gt;&gt;</button>
        </div>

        {renderAddressBlock(t("permanentAddress"), "permanent")}
      </div>
    </div>
  );
};

export default AddressSection;


