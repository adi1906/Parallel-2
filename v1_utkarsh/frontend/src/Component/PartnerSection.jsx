// import React, { useState } from "react";

// const PartnerSection = ({ data = [], onChange }) => {
//   const [partner, setPartner] = useState({
//     customerId: "",
//     name: "",
//     pan: "",
//     mobile: ""
//   });

//   const updatePartner = (field, value) => {
//     setPartner(prev => ({ ...prev, [field]: value }));
//   };

//   const addPartner = () => {
//     if (!partner.customerId || !partner.name) return;

//     onChange([...data, partner]);
//     setPartner({ customerId: "", name: "", pan: "", mobile: "" });
//   };

//   return (
//     <div className="section">
//       <h3>Partners</h3>

//       <label>
//         Customer ID:
//         <input
//           value={partner.customerId}
//           onChange={e => updatePartner("customerId", e.target.value)}
//         />
//       </label>

//       <label>
//         Name:
//         <input
//           value={partner.name}
//           onChange={e => updatePartner("name", e.target.value)}
//         />
//       </label>

//       <label>
//         PAN:
//         <input
//           value={partner.pan}
//           onChange={e => updatePartner("pan", e.target.value)}
//         />
//       </label>

//       <label>
//         Mobile:
//         <input
//           value={partner.mobile}
//           onChange={e => updatePartner("mobile", e.target.value)}
//         />
//       </label>

//       <button type="button" onClick={addPartner}>
//         Add Partner
//       </button>

//       <table>
//         <thead>
//           <tr>
//             <th>Customer ID</th>
//             <th>Name</th>
//             <th>PAN</th>
//             <th>Mobile</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((p, i) => (
//             <tr key={i}>
//               <td>{p.customerId}</td>
//               <td>{p.name}</td>
//               <td>{p.pan}</td>
//               <td>{p.mobile}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default PartnerSection;

import React, { useState } from "react";
import { partnerSchema } from "../validation/schemas";
import { validateObject } from "../validation/validator";

const PartnerSection = ({ data = [], onChange }) => {
  const [partner, setPartner] = useState({
    customerId: "",
    name: "",
    pan: "",
    mobile: ""
  });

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
      <h3>Partners</h3>

      <label>
        Customer ID:
        <input
          value={partner.customerId}
          onChange={(e) => updatePartner("customerId", e.target.value)}
        />
        {errors.customerId && <span className="error-text">{errors.customerId}</span>}
      </label>

      <label>
        Name:
        <input
          value={partner.name}
          onChange={(e) => updatePartner("name", e.target.value)}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </label>

      <label>
        PAN:
        <input
          value={partner.pan}
          onChange={(e) => updatePartner("pan", e.target.value)}
        />
      </label>

      <label>
        Mobile:
        <input
          value={partner.mobile}
          onChange={(e) => updatePartner("mobile", e.target.value)}
        />
        {errors.mobile && <span className="error-text">{errors.mobile}</span>}
      </label>

      <button type="button" onClick={addPartner}>
        Add Partner
      </button>

      <table>
        <thead>
          <tr>
            <th>Customer ID</th>
            <th>Name</th>
            <th>PAN</th>
            <th>Mobile</th>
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
