// import React, { useState } from "react";

// const KYCSection = ({ data, onChange }) => {
//   const [entry, setEntry] = useState({
//     name: "",
//     number: "",
//     image: null
//   });

//   const updateEntry = (field, value) => {
//     setEntry(prev => ({ ...prev, [field]: value }));
//   };

//   const addKyc = () => {
//     if (!entry.name || !entry.number) return;

//     onChange([...data, entry]);
//     setEntry({ name: "", number: "", image: null });
//   };

//   return (
//     <div className="section">
//       <h3>KYC Documents</h3>

//       <label>
//         Document Name:
//         <input
//           value={entry.name}
//           onChange={e => updateEntry("name", e.target.value)}
//         />
//       </label>

//       <label>
//         Document Number:
//         <input
//           value={entry.number}
//           onChange={e => updateEntry("number", e.target.value)}
//         />
//       </label>

//       <label>
//         Upload Image:
//         <input
//           type="file"
//           accept="image/*"
//           onChange={e => updateEntry("image", e.target.files[0])}
//         />
//       </label>

//       <button type="button" onClick={addKyc}>
//         Save
//       </button>

//       <table className="kyc-table">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Number</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((doc, i) => (
//             <tr key={i}>
//               <td>{doc.name}</td>
//               <td>{doc.number}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default KYCSection;

import React, { useState } from "react";
import { kycSchema } from "../validation/schemas";
import { validateObject } from "../validation/validator";
import "../ComponentCss/onboarding.css";

const KYCSection = ({ data, onChange }) => {
  const [entry, setEntry] = useState({
    name: "",
    number: "",
    image: null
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

    onChange([...data, entry]);
    setEntry({ name: "", number: "", image: null });
  };

  return (
    <div className="section">
      <h3>KYC Documents</h3>

      <label>
        Document Name:
        <input
          value={entry.name}
          onChange={(e) => updateEntry("name", e.target.value)}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </label>

      <label>
        Document Number:
        <input
          value={entry.number}
          onChange={(e) => updateEntry("number", e.target.value)}
        />
        {errors.number && <span className="error-text">{errors.number}</span>}
      </label>

      <label>
        Upload Image:
        <input
          type="file"
          accept="image/*"
          onChange={(e) => updateEntry("image", e.target.files[0])}
        />
      </label>

      <button type="button" onClick={addKyc}>
        Save
      </button>

      <table className="kyc-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Number</th>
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