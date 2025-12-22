// import React from "react";

// const CompanyDetailsSection = ({ data = {}, onChange }) => {
//   const safe = {
//     name: "",
//     constitution: "",
//     nature: "",
//     estDate: "",
//     ...data
//   };

//   const update = (field, value) => {
//     onChange({ ...safe, [field]: value });
//   };

//   return (
//     <div className="section">
//       <h3>Company / Firm Details</h3>

//       <label>
//         Company/Firm Name:
//         <input
//           value={safe.name}
//           onChange={e => update("name", e.target.value)}
//         />
//       </label>

//       <label>
//         Constitution:
//         <select
//           value={safe.constitution}
//           onChange={e => update("constitution", e.target.value)}
//         >
//           <option value="">Select</option>
//           <option>Sole Proprietorship</option>
//           <option>Partnership</option>
//           <option>Pvt Ltd</option>
//         </select>
//       </label>

//       <label>
//         Nature of Business:
//         <input
//           value={safe.nature}
//           onChange={e => update("nature", e.target.value)}
//         />
//       </label>

//       <label>
//         Date of Establishment:
//         <input
//           type="date"
//           value={safe.estDate}
//           onChange={e => update("estDate", e.target.value)}
//         />
//       </label>
//     </div>
//   );
// };

// export default CompanyDetailsSection;

import React, { useState } from "react";
import { companySchema } from "../validation/schemas";
import { validateObject } from "../validation/validator";

const CompanyDetailsSection = ({ data, onChange }) => {
  const [errors, setErrors] = useState({});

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
      <h3>Company / Firm Details</h3>

      <label>
        Company/Firm Name:
        <input
          value={safe.name}
          onChange={(e) => update("name", e.target.value)}
        />
      </label>

      <label>
        Constitution:
        <select
          value={safe.constitution}
          onChange={(e) => update("constitution", e.target.value)}
        >
          <option value="">Select</option>
          <option>Sole Proprietorship</option>
          <option>Partnership</option>
          <option>Pvt Ltd</option>
        </select>
      </label>

      <label>
        Nature of Business:
        <input
          value={safe.nature}
          onChange={(e) => update("nature", e.target.value)}
        />
      </label>

      <label>
        Date of Establishment:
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

