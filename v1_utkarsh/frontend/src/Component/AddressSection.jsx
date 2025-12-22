// import React from "react";

// const AddressSection = ({ data, onChange }) => {
//   const update = (section, field, value) => {
//     onChange({
//       ...data,
//       [section]: { ...data[section], [field]: value }
//     });
//   };

//   const copyLocalToPermanent = () => {
//     onChange({
//       ...data,
//       permanent: { ...data.local }
//     });
//   };

//   const renderAddressBlock = (title, section) => (
//     <div className="address-block">
//       <h4>{title}</h4>

//       <label>
//         Country:
//         <input
//           value={data[section]?.country || ""}
//           onChange={e => update(section, "country", e.target.value)}
//         />
//       </label>

//       <label>
//         State:
//         <input
//           value={data[section]?.state || ""}
//           onChange={e => update(section, "state", e.target.value)}
//         />
//       </label>

//       <label>
//         District:
//         <input
//           value={data[section]?.district || ""}
//           onChange={e => update(section, "district", e.target.value)}
//         />
//       </label>

//       <label>
//         Taluka:
//         <input
//           value={data[section]?.taluka || ""}
//           onChange={e => update(section, "taluka", e.target.value)}
//         />
//       </label>

//       <label>
//         City/Village:
//         <input
//           value={data[section]?.city || ""}
//           onChange={e => update(section, "city", e.target.value)}
//         />
//       </label>

//       <label>
//         Address:
//         <textarea
//           value={data[section]?.address || ""}
//           onChange={e => update(section, "address", e.target.value)}
//         />
//       </label>

//       <label>
//         Pincode:
//         <input
//           value={data[section]?.pincode || ""}
//           onChange={e => update(section, "pincode", e.target.value)}
//         />
//       </label>

//       <label>
//         Phone No 1:
//         <input
//           value={data[section]?.phone1 || ""}
//           onChange={e => update(section, "phone1", e.target.value)}
//         />
//       </label>

//       <label>
//         Phone No 2:
//         <input
//           value={data[section]?.phone2 || ""}
//           onChange={e => update(section, "phone2", e.target.value)}
//         />
//       </label>

//       <label>
//         Mobile No 1:
//         <input
//           value={data[section]?.mobile1 || ""}
//           onChange={e => update(section, "mobile1", e.target.value)}
//         />
//       </label>

//       <label>
//         Mobile No 2:
//         <input
//           value={data[section]?.mobile2 || ""}
//           onChange={e => update(section, "mobile2", e.target.value)}
//         />
//       </label>
//     </div>
//   );

//   return (
//     <div className="section">
//       <h3>Address Details</h3>

//       {renderAddressBlock("Local Address", "local")}

//       <button type="button" onClick={copyLocalToPermanent}>
//         &gt;&gt;
//       </button>

//       {renderAddressBlock("Permanent Address", "permanent")}
//     </div>
//   );
// };

// export default AddressSection;


import React, { useState } from "react";
import { addressSchema } from "../validation/schemas";
import { validateObject } from "../validation/validator";
import "../ComponentCss/onboarding.css";

const AddressSection = ({ data = {}, onChange }) => {
  const [errors, setErrors] = useState({});

  // ✅ Safe defaults for both address blocks
  const safe = {
    local: {
      country: data.local?.country || "",
      state: data.local?.state || "",
      district: data.local?.district || "",
      taluka: data.local?.taluka || "",
      city: data.local?.city || "",
      address: data.local?.address || "",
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
      pincode: data.permanent?.pincode || "",
      phone1: data.permanent?.phone1 || "",
      phone2: data.permanent?.phone2 || "",
      mobile1: data.permanent?.mobile1 || "",
      mobile2: data.permanent?.mobile2 || ""
    }
  };

  // ✅ Update a field inside local/permanent
  const update = (section, field, value) => {
    const updated = {
      ...safe,
      [section]: { ...safe[section], [field]: value }
    };

    onChange(updated);

    // ✅ Validate only the updated section
    const validationErrors = {
      ...errors,
      [section]: validateObject(updated[section], addressSchema)
    };

    setErrors(validationErrors);
  };

  // ✅ Copy local → permanent
  const copyLocalToPermanent = () => {
    const updated = {
      ...safe,
      permanent: { ...safe.local }
    };

    onChange(updated);

    const validationErrors = {
      ...errors,
      permanent: validateObject(updated.permanent, addressSchema)
    };

    setErrors(validationErrors);
  };
  const copyPermanentToLocal = () => {
    const updated = {
      ...safe,
      local: { ...safe.permanent }
    };

    onChange(updated);

    const validationErrors = {
      ...errors,
      local: validateObject(updated.local, addressSchema)
    };

    setErrors(validationErrors);
  };


  // ✅ Render a reusable address block
  const renderAddressBlock = (title, section) => (
    <div className="address-block">
      <h4>{title}</h4>

      <label>
        Country:
        <input
          value={safe[section].country}
          onChange={(e) => update(section, "country", e.target.value)}
        />
        {errors?.[section]?.country && (
          <span className="error-text">{errors[section].country}</span>
        )}
      </label>

      <label>
        State:
        <input
          value={safe[section].state}
          onChange={(e) => update(section, "state", e.target.value)}
        />
        {errors?.[section]?.state && (
          <span className="error-text">{errors[section].state}</span>
        )}
      </label>

      <label>
        District:
        <input
          value={safe[section].district}
          onChange={(e) => update(section, "district", e.target.value)}
        />
      </label>

      <label>
        Taluka:
        <input
          value={safe[section].taluka}
          onChange={(e) => update(section, "taluka", e.target.value)}
        />
      </label>

      <label>
        City/Village:
        <input
          value={safe[section].city}
          onChange={(e) => update(section, "city", e.target.value)}
        />
        {errors?.[section]?.city && (
          <span className="error-text">{errors[section].city}</span>
        )}
      </label>

      <label>
        Address:
        <textarea
          value={safe[section].address}
          onChange={(e) => update(section, "address", e.target.value)}
        />
        {errors?.[section]?.address && (
          <span className="error-text">{errors[section].address}</span>
        )}
      </label>

      <label>
        Pincode:
        <input
          value={safe[section].pincode}
          onChange={(e) => update(section, "pincode", e.target.value)}
        />
        {errors?.[section]?.pincode && (
          <span className="error-text">{errors[section].pincode}</span>
        )}
      </label>

      <label>
        Phone No 1:
        <input
          value={safe[section].phone1}
          onChange={(e) => update(section, "phone1", e.target.value)}
        />
      </label>

      <label>
        Phone No 2:
        <input
          value={safe[section].phone2}
          onChange={(e) => update(section, "phone2", e.target.value)}
        />
      </label>

      <label>
        Mobile No 1:
        <input
          value={safe[section].mobile1}
          onChange={(e) => update(section, "mobile1", e.target.value)}
        />
      </label>

      <label>
        Mobile No 2:
        <input
          value={safe[section].mobile2}
          onChange={(e) => update(section, "mobile2", e.target.value)}
        />
      </label>
    </div>
  );

  return (
    // <div className="section">
    //   <h3>Address Details</h3>

    //   {renderAddressBlock("Local Address", "local")}

    //   <button type="button" onClick={copyLocalToPermanent}>
    //     &gt;&gt;
    //   </button>

    //   {renderAddressBlock("Permanent Address", "permanent")}
    // </div>

    // <div className="section">
    //   <h3>Address Details</h3>

    //   {/* ✅ New flex container */}
    //   <div className="address-container">
    //     {renderAddressBlock("Local Address", "local")}

    //     {/* ✅ Copy button moved into its own flex div */}
    //     <div className="copy-button">
    //       <button type="button" onClick={copyLocalToPermanent}>
    //         &gt;&gt;
    //       </button>
    //     </div>

    //     {renderAddressBlock("Permanent Address", "permanent")}
    //   </div>
    // </div>

    // <div className="section">
    //   <h3>Address Details</h3>

    //   {/* ✅ Flex container for side-by-side layout */}
    //   <div className="address-container">
    //     {/* Local Address */}
    //     {renderAddressBlock("Local Address", "local")}

    //     {/* Copy buttons in the middle */}
    //     <div className="copy-button">
    //       <button type="button" onClick={copyLocalToPermanent}>
    //         &gt;&gt; 
    //       </button>
    //       <button type="button" onClick={copyPermanentToLocal}>
    //         &lt;&lt; 
    //       </button>
    //     </div>

    //     {/* Permanent Address */}
    //     {renderAddressBlock("Permanent Address", "permanent")}
    //   </div>
    // </div>

    <div className="section">
  <h3>Address Details</h3>

  <div className="address-container">
    {/* Local Address */}
    {renderAddressBlock("Local Address", "local")}

    {/* Copy buttons in the middle */}
    <div className="copy-button">
      <button type="button" onClick={copyLocalToPermanent}>
        &gt;&gt;
      </button>
      <button type="button" onClick={copyPermanentToLocal}>
        &lt;&lt;
      </button>
    </div>

    {/* Permanent Address */}
    {renderAddressBlock("Permanent Address", "permanent")}
  </div>
</div>



  );
};

export default AddressSection;
