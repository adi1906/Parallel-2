// import React, { useState } from "react";
// import { addressSchema } from "../../validation/schemas";
// import { validateObject } from "../../validation/validator";
// import { useTranslation } from "react-i18next";

// const CompanyAddressSection = ({ data = {}, onChange }) => {
//   const [errors, setErrors] = useState({});
//   const { i18n, t } = useTranslation();
//   const isMarathi = i18n.language === "mr";

//   // ✅ Safe defaults for both address blocks
//   const safe = {
//     local: {
      
//       country: data.local?.country || "",
//       state: data.local?.state || "",
//       district: data.local?.district || "",
//       taluka: data.local?.taluka || "",
//       city: data.local?.city || "",
//       address: data.local?.address || "",
//       wardNo:data.local?.wardNo || "",
//       pincode: data.local?.pincode || "",
//       phone1: data.local?.phone1 || "",
//       phone2: data.local?.phone2 || "",
//       mobile1: data.local?.mobile1 || "",
//       mobile2: data.local?.mobile2 || "",
//       email:data.local?.email || "",
//       website:data.local?.website || "",
//     },
//     permanent: {
      
//       country: data.permanent?.country || "",
//       state: data.permanent?.state || "",
//       district: data.permanent?.district || "",
//       taluka: data.permanent?.taluka || "",
//       city: data.permanent?.city || "",
//       address: data.permanent?.address || "",
//       wardNo:data.permanent?.wardNo || "",
//       pincode: data.permanent?.pincode || "",
//       phone1: data.permanent?.phone1 || "",
//       phone2: data.permanent?.phone2 || "",
//       mobile1: data.permanent?.mobile1 || "",
//       mobile2: data.permanent?.mobile2 || "",
//       email:data.permanent?.email || "",
//       website:data.permanent?.website || ""
//     }
//   };

//   // ✅ Update a field inside local/permanent
//   const update = (section, field, value) => {
//     const updated = {
//       ...safe,
//       [section]: { ...safe[section], [field]: value }
//     };

//     onChange(updated);

//     // ✅ Validate only the updated section
//     const validationErrors = {
//       ...errors,
//       [section]: validateObject(updated[section], addressSchema)
//     };

//     setErrors(validationErrors);
//   };


//   //  Render a reusable address block
//   const renderAddressBlock = (title, section) => (
//     <div className="address-block">
//       {/* <h4>{title}</h4> */}

//       <label>
//         {t("country")} :
//         <select
//           value={safe[section].country}
//           onChange={(e) => update(section, "country", e.target.value)}>
//           <option value="">{t("select")}</option>
//           <option>{t("india")}</option>
//         </select>
//         {errors?.[section]?.country && (
//           <span className="error-text">{errors[section].country}</span>
//         )}
//       </label>

//       <label>
//         {t("state")} :
//         <select
//           value={safe[section].state}
//           onChange={(e) => update(section, "state", e.target.value)}>
//           <option value="">{t("select")}</option>
//           <option>{t("maharashtra")}</option>
//         </select>
//         {errors?.[section]?.state && (
//           <span className="error-text">{errors[section].state}</span>
//         )}
//       </label>

//       <label>
//         {t("district")} :
//         <input
//           value={safe[section].district}
//           onChange={(e) => update(section, "district", e.target.value)}
//         />
//       </label>

//       <label>
//         {t("taluka")} :
//         <input
//           value={safe[section].taluka}
//           onChange={(e) => update(section, "taluka", e.target.value)}
//         />
//       </label>

//       <label>
//         {t("cityVillage")} :
//         <input
//           value={safe[section].city}
//           onChange={(e) => update(section, "city", e.target.value)}
//         />
//         {errors?.[section]?.city && (
//           <span className="error-text">{errors[section].city}</span>
//         )}
//       </label>

//       <label>
//         {t("address")} :
//         <textarea
//           value={safe[section].address}
//           onChange={(e) => update(section, "address", e.target.value)}
//         />
//         {errors?.[section]?.address && (
//           <span className="error-text">{errors[section].address}</span>
//         )}
//       </label>

//       <label>
//         {t("wardNo")} :
//         <select
//           value={safe[section].wardNo}
//           onChange={(e) => update("wardNo", e.target.value)}
         
//         >
//           <option value="">{t("select")}</option>
//           <option value="1">1</option>
//           <option value="2">2</option>
//           <option value="3">3</option>
//           <option value="4">4</option>
//           <option value="5">5</option>
//           {/* Add more wards as needed */}
//         </select>
//        {errors?.[section]?.wardNo && <span className="error-text">{errors[section].wardNo}</span>}
//       </label>


//       <label>
//         {t("pincode")} :
//         <input
//           value={safe[section].pincode}
//           onChange={(e) => update(section, "pincode", e.target.value)}
//         />
//         {errors?.[section]?.pincode && (
//           <span className="error-text">{errors[section].pincode}</span>
//         )}
//       </label>

//       <label>
//         {t("phoneNo1")} :
//         <input
//           value={safe[section].phone1}
//           onChange={(e) => update(section, "phone1", e.target.value)}
//         />
//       </label>

//       <label>
//         {t("phoneNo2")} :
//         <input
//           value={safe[section].phone2}
//           onChange={(e) => update(section, "phone2", e.target.value)}
//         />
//       </label>

//       <label>
//         {t("email")} :
//         <input type="email" value={safe[section].email} onChange={e => update(section,"email", e.target.value)} />
//         {errors?.[section]?.email && <span className="error-text">{errors?.[section]?.email}</span>}
//       </label>




//       <label>
//         {t("website")} :
//         <input
//           type="text"
//           value={safe[section].website}
//           onChange={(e) => update(section, "website", e.target.value)}

//         />
//       </label>


//       {/* <label>
//         Mobile No 1:
//         <input
//           value={safe[section].mobile1}
//           onChange={(e) => update(section, "mobile1", e.target.value)}
//         />
//       </label>

//       <label>
//         Mobile No 2:
//         <input
//           value={safe[section].mobile2}
//           onChange={(e) => update(section, "mobile2", e.target.value)}
//         />
//       </label> */}
//     </div>
//   );
//   return (
//     <div className="section">
//       <h3>{t("companyAddress")}</h3>

//       {/* {renderAddressBlock("Local Address", "local")}

//       <button type="button" onClick={copyLocalToPermanent}>
//         &gt;&gt;
//       </button> */}

//       {renderAddressBlock(t("permanentAddress"), "permanent")}
//     </div>
//   );

// };

// export default CompanyAddressSection;


//=====================================================


import React, { useState } from "react";
import { addressSchema } from "../../validation/schemas";
import { validateObject } from "../../validation/validator";
import { useTranslation } from "react-i18next";

const CompanyAddressSection = ({ data = {}, onChange }) => {
  const { i18n, t } = useTranslation();
  const isMarathi = i18n.language === "mr";

  const [errors, setErrors] = useState({});

  // ✅ FIX 1: safe moved to state so values persist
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
      mobile2: data.local?.mobile2 || "",
      email: data.local?.email || "",
      website: data.local?.website || ""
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
      mobile2: data.permanent?.mobile2 || "",
      email: data.permanent?.email || "",
      website: data.permanent?.website || ""
    }
  });

  // ✅ FIX 2: update always uses section + field
  const update = (section, field, value) => {
    const updated = {
      ...safe,
      [section]: { ...safe[section], [field]: value }
    };

    setSafe(updated);
    onChange(updated);

    setErrors({
      ...errors,
      [section]: validateObject(updated[section], addressSchema)
    });
  };

  const renderAddressBlock = (title, section) => (
    <div className="address-block">
      <h4>{title}</h4>

      <label>
        {t("country")} :
        <select
          value={safe[section].country}
          onChange={(e) => update(section, "country", e.target.value)}
        >
          <option value="">{t("select")}</option>
          <option value="India">{t("india")}</option>
        </select>
        {errors?.[section]?.country && (
          <span className="error-text">{errors[section].country}</span>
        )}
      </label>

      <label>
        {t("state")} :
        <select
          value={safe[section].state}
          onChange={(e) => update(section, "state", e.target.value)}
        >
          <option value="">{t("select")}</option>
          <option value="Maharashtra">{t("maharashtra")}</option>
        </select>
        {errors?.[section]?.state && (
          <span className="error-text">{errors[section].state}</span>
        )}
      </label>

      <label>
        {t("district")} :
        <input
          value={safe[section].district}
          onChange={(e) => update(section, "district", e.target.value)}
        />
      </label>

      <label>
        {t("taluka")} :
        <input
          value={safe[section].taluka}
          onChange={(e) => update(section, "taluka", e.target.value)}
        />
      </label>

      <label>
        {t("cityVillage")} :
        <input
          value={safe[section].city}
          onChange={(e) => update(section, "city", e.target.value)}
        />
        {errors?.[section]?.city && (
          <span className="error-text">{errors[section].city}</span>
        )}
      </label>

      <label>
        {t("address")} :
        <textarea
          value={safe[section].address}
          onChange={(e) => update(section, "address", e.target.value)}
        />
        {errors?.[section]?.address && (
          <span className="error-text">{errors[section].address}</span>
        )}
      </label>

      <label>
        {t("wardNo")} :
        <select
          value={safe[section].wardNo}
          onChange={(e) => update(section, "wardNo", e.target.value)}
        >
          <option value="">{t("select")}</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
        {errors?.[section]?.wardNo && (
          <span className="error-text">{errors[section].wardNo}</span>
        )}
      </label>

      <label>
        {t("pincode")} :
        <input
          value={safe[section].pincode}
          onChange={(e) => update(section, "pincode", e.target.value)}
        />
        {errors?.[section]?.pincode && (
          <span className="error-text">{errors[section].pincode}</span>
        )}
      </label>

      <label>
        {t("phoneNo1")} :
        <input
          value={safe[section].phone1}
          onChange={(e) => update(section, "phone1", e.target.value)}
        />
      </label>

      <label>
        {t("phoneNo2")} :
        <input
          value={safe[section].phone2}
          onChange={(e) => update(section, "phone2", e.target.value)}
        />
      </label>

      <label>
        {t("email")} :
        <input
          type="email"
          value={safe[section].email}
          onChange={(e) => update(section, "email", e.target.value)}
        />
        {errors?.[section]?.email && (
          <span className="error-text">{errors[section].email}</span>
        )}
      </label>

      <label>
        {t("website")} :
        <input
          type="text"
          value={safe[section].website}
          onChange={(e) => update(section, "website", e.target.value)}
        />
        {errors?.[section]?.website && (
          <span className="error-text">{errors[section].website}</span>
        )}
      </label>
    </div>
  );

  return (
    <div className="section">
      <h3>{t("companyAddress")}</h3>
      {renderAddressBlock(t("permanentAddress"), "permanent")}
    </div>
  );
};

export default CompanyAddressSection;
