// import React from "react";

// const BusinessSection = ({ data, onChange }) => {
//   const update = (field, value) => {
//     onChange({ ...data, [field]: value });
//   };

//   return (
//     <div className="section">
//       <h3>Business Information</h3>

//       <label>
//         Occupation:
//         <select
//           value={data.occupation || ""}
//           onChange={e => update("occupation", e.target.value)}
//         >
//           <option value="">Select</option>
//           <option>Farmer</option>
//           <option>Business</option>
//           <option>Service</option>
//         </select>
//       </label>

//       <label>
//         Address:
//         <textarea
//           value={data.address || ""}
//           onChange={e => update("address", e.target.value)}
//         />
//       </label>

//       <label>
//         Occupation Type:
//         <input
//           value={data.occupationType || ""}
//           onChange={e => update("occupationType", e.target.value)}
//         />
//       </label>

//       <label>
//         Email:
//         <input
//           value={data.email || ""}
//           onChange={e => update("email", e.target.value)}
//         />
//       </label>

//       <label>
//         Phone No 1:
//         <input
//           value={data.phone1 || ""}
//           onChange={e => update("phone1", e.target.value)}
//         />
//       </label>

//       <label>
//         Phone No 2:
//         <input
//           value={data.phone2 || ""}
//           onChange={e => update("phone2", e.target.value)}
//         />
//       </label>
//     </div>
//   );
// };

// export default BusinessSection;


import React, { useState } from "react";
import { businessSchema } from "../validation/schemas";
import { validateObject } from "../validation/validator";

const BusinessSection = ({ data = {}, onChange }) => {
  const [errors, setErrors] = useState({});

  const safe = {
    occupation: data.occupation || "",
    address: data.address || "",
    occupationType: data.occupationType || "",
    email: data.email || "",
    phone1: data.phone1 || "",
    phone2: data.phone2 || ""
  };

  const update = (field, value) => {
    const updated = { ...safe, [field]: value };
    onChange(updated);

    const validationErrors = validateObject(updated, businessSchema);
    setErrors(validationErrors);
  };

  return (
    <div className="section">
      <h3>Business Information</h3>

      <label>
        Occupation:
        <select
          value={safe.occupation}
          onChange={(e) => update("occupation", e.target.value)}
        >
          <option value="">Select</option>
          <option>Farmer</option>
          <option>Business</option>
          <option>Service</option>
        </select>
        {errors.occupation && <span className="error-text">{errors.occupation}</span>}
      </label>

      <label>
        Address:
        <textarea
          value={safe.address}
          onChange={(e) => update("address", e.target.value)}
        />
        {errors.address && <span className="error-text">{errors.address}</span>}
      </label>

      <label>
        Occupation Type:
        <input
          value={safe.occupationType}
          onChange={(e) => update("occupationType", e.target.value)}
        />
      </label>

      <label>
        Email:
        <input
          value={safe.email}
          onChange={(e) => update("email", e.target.value)}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </label>

      <label>
        Phone No 1:
        <input
          value={safe.phone1}
          onChange={(e) => update("phone1", e.target.value)}
        />
      </label>

      <label>
        Phone No 2:
        <input
          value={safe.phone2}
          onChange={(e) => update("phone2", e.target.value)}
        />
      </label>
    </div>
  );
};

export default BusinessSection;