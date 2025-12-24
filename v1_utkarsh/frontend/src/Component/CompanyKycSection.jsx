
// ==========================================================================


// import React, { useState } from "react";
// import { kycSchema } from "../validation/schemas";
// import { validateObject } from "../validation/validator";
// import "../ComponentCss/onboarding.css";

// const CompanyKycSection = ({ data, onChange }) => {
//   /* ---------- Company Level Fields ---------- */
//   const [companyIds, setCompanyIds] = useState({
//     panNo: "",
//     exciseNo: "",
//     faxNo: "",
//     tanNo: "",
//     salesNo: ""
//   });

//   const handleCompanyChange = (field, value) => {
//     setCompanyIds({ ...companyIds, [field]: value });
//   };

//   /* ---------- KYC Document Entry ---------- */
//   const [entry, setEntry] = useState({
//     name: "",
//     number: "",
//     image: null
//   });

//   const [errors, setErrors] = useState({});

//   const updateEntry = (field, value) => {
//     const updated = { ...entry, [field]: value };
//     setEntry(updated);

//     const validationErrors = validateObject(updated, kycSchema);
//     setErrors(validationErrors);
//   };

//   const addKyc = () => {
//     const validationErrors = validateObject(entry, kycSchema);
//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length > 0) return;

//     onChange([...data, entry]);
//     setEntry({ name: "", number: "", image: null });
//   };

//   return (
//     <div className="section">
//       <h3>Company Identification Details</h3>

//       <div className="grid-2">
//         <label>
//           PAN Card No.
//           <input
//             value={companyIds.panNo}
//             onChange={(e) => handleCompanyChange("panNo", e.target.value)}
//           />
//         </label>

//         <label>
//           Excise No.
//           <input
//             value={companyIds.exciseNo}
//             onChange={(e) => handleCompanyChange("exciseNo", e.target.value)}
//           />
//         </label>

//         <label>
//           Fax No.
//           <input
//             value={companyIds.faxNo}
//             onChange={(e) => handleCompanyChange("faxNo", e.target.value)}
//           />
//         </label>

//         <label>
//           TAN No.
//           <input
//             value={companyIds.tanNo}
//             onChange={(e) => handleCompanyChange("tanNo", e.target.value)}
//           />
//         </label>

//         <label>
//           Sales No.
//           <input
//             value={companyIds.salesNo}
//             onChange={(e) => handleCompanyChange("salesNo", e.target.value)}
//           />
//         </label>
//       </div>

//       <hr />

//       <h3>KYC Documents</h3>

//       <label>
//         Document Name:
//         <input
//           value={entry.name}
//           onChange={(e) => updateEntry("name", e.target.value)}
//         />
//         {errors.name && <span className="error-text">{errors.name}</span>}
//       </label>

//       <label>
//         Document Number:
//         <input
//           value={entry.number}
//           onChange={(e) => updateEntry("number", e.target.value)}
//         />
//         {errors.number && <span className="error-text">{errors.number}</span>}
//       </label>

//       <label>
//         Upload Image:
//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) => updateEntry("image", e.target.files[0])}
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

// export default CompanyKycSection;


//=======================================================================




//========== only companykycsection remaining data is not changing =======================


// import React, { useState, useEffect } from "react";
// import { kycSchema } from "../validation/schemas";
// import { validateObject } from "../validation/validator";
// import "../ComponentCss/onboarding.css";

// const CompanyKycSection = ({
//   data,
//   onChange,
//   onCompanyChange // NEW PROP: parent will receive company-level fields
// }) => {

//   /* =====================================================
//       NEW: Company-level identification fields
//      ===================================================== */
//   const [companyIds, setCompanyIds] = useState({
//     panNo: "",
//     exciseNo: "",
//     faxNo: "",
//     tanNo: "",
//     salesNo: ""
//   });

//   /*  NEW: Send companyIds to parent whenever they change */
//   useEffect(() => {
//     if (onCompanyChange) {
//       onCompanyChange(companyIds);
//     }
//   }, [companyIds, onCompanyChange]);

//   const handleCompanyChange = (field, value) => {
//     setCompanyIds(prev => ({ ...prev, [field]: value }));
//   };

//   /* =====================================================
//      Existing KYC document entry state
//      ===================================================== */
//   const [entry, setEntry] = useState({
//     name: "",
//     number: "",
//     image: null
//   });

//   const [errors, setErrors] = useState({});

//   const updateEntry = (field, value) => {
//     const updated = { ...entry, [field]: value };
//     setEntry(updated);

//     const validationErrors = validateObject(updated, kycSchema);
//     setErrors(validationErrors);
//   };

//   const addKyc = () => {
//     const validationErrors = validateObject(entry, kycSchema);
//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length > 0) return;

//     /*  CHANGED: only KYC doc is added (company data is NOT mixed here) */
//     onChange([...data, entry]);

//     setEntry({ name: "", number: "", image: null });
//   };

//   return (
//     <div className="section">

//       {/* =====================================================
//           NEW UI: Company Identification Section
//          ===================================================== */}
//       <h3>Company Identification Details</h3>

//       <div className="grid-2">
//         <label>
//           PAN Card No.
//           <input
//             value={companyIds.panNo}
//             onChange={(e) => handleCompanyChange("panNo", e.target.value)}
//           />
//         </label>

//         <label>
//           Excise No.
//           <input
//             value={companyIds.exciseNo}
//             onChange={(e) => handleCompanyChange("exciseNo", e.target.value)}
//           />
//         </label>

//         <label>
//           Fax No.
//           <input
//             value={companyIds.faxNo}
//             onChange={(e) => handleCompanyChange("faxNo", e.target.value)}
//           />
//         </label>

//         <label>
//           TAN No.
//           <input
//             value={companyIds.tanNo}
//             onChange={(e) => handleCompanyChange("tanNo", e.target.value)}
//           />
//         </label>

//         <label>
//           Sales No.
//           <input
//             value={companyIds.salesNo}
//             onChange={(e) => handleCompanyChange("salesNo", e.target.value)}
//           />
//         </label>
//       </div>

//       <hr />

//       {/* =====================================================
//           Existing KYC Document Section
//          ===================================================== */}
//       <h3>KYC Documents</h3>

//       <label>
//         Document Name:
//         <input
//           value={entry.name}
//           onChange={(e) => updateEntry("name", e.target.value)}
//         />
//         {errors.name && <span className="error-text">{errors.name}</span>}
//       </label>

//       <label>
//         Document Number:
//         <input
//           value={entry.number}
//           onChange={(e) => updateEntry("number", e.target.value)}
//         />
//         {errors.number && <span className="error-text">{errors.number}</span>}
//       </label>

//       <label>
//         Upload Image:
//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) => updateEntry("image", e.target.files[0])}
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

// export default CompanyKycSection;





//=========== Structure Changed ====================================================================


// import React, { useState } from "react";
// import "../ComponentCss/onboarding.css";

// const CompanyKycSection = ({
//   data,
//   onChange,
//   companyData,
//   onCompanyChange
// }) => {
//   const [entry, setEntry] = useState({
//     name: "",
//     number: "",
//     image: null
//   });

//   const updateCompany = (field, value) => {
//     onCompanyChange(field, value);
//   };

//   const addKyc = () => {
//     if (!entry.name || !entry.number) return;
//     onChange([...data, entry]);
//     setEntry({ name: "", number: "", image: null });
//   };

//   return (
//     <div className="section">
//       <h3>Company Identification Details</h3>

//       <div className="grid-2">
//         <input
//           placeholder="PAN No"
//           value={companyData.panNo}
//           onChange={(e) => updateCompany("panNo", e.target.value)}
//         />
//         <input
//           placeholder="Excise No"
//           value={companyData.exciseNo}
//           onChange={(e) => updateCompany("exciseNo", e.target.value)}
//         />
//         <input
//           placeholder="Fax No"
//           value={companyData.faxNo}
//           onChange={(e) => updateCompany("faxNo", e.target.value)}
//         />
//         <input
//           placeholder="TAN No"
//           value={companyData.tanNo}
//           onChange={(e) => updateCompany("tanNo", e.target.value)}
//         />
//         <input
//           placeholder="Sales No"
//           value={companyData.salesNo}
//           onChange={(e) => updateCompany("salesNo", e.target.value)}
//         />
//       </div>

//       <hr />

//       <h3>KYC Documents</h3>

//       <input
//         placeholder="Document Name"
//         value={entry.name}
//         onChange={(e) => setEntry({ ...entry, name: e.target.value })}
//       />

//       <input
//         placeholder="Document Number"
//         value={entry.number}
//         onChange={(e) => setEntry({ ...entry, number: e.target.value })}
//       />

//       <input
//         type="file"
//         accept="image/*"
//         onChange={(e) => setEntry({ ...entry, image: e.target.files[0] })}
//       />

//       <button type="button" onClick={addKyc}>Save</button>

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

// export default CompanyKycSection;





//==================================================================================


import React, { useState, useEffect } from "react";
import { kycSchema } from "../validation/schemas";
import { validateObject } from "../validation/validator";
import "../ComponentCss/onboarding.css";

const CompanyKycSection = ({
  data,              // KYC documents array
  onChange,          // updates KYC documents
  companyData,       //  NEW: company-level object from parent
  onCompanyChange    //  NEW: updates company-level object
}) => {

  /* =====================================================
      Company-level identification fields
     ===================================================== */
  const [companyIds, setCompanyIds] = useState({
    panNo: "",
    exciseNo: "",
    faxNo: "",
    tanNo: "",
    salesNo: ""
  });

  /* =====================================================
      Sync local companyIds with parent object
     ===================================================== */
  useEffect(() => {
    if (onCompanyChange) {
      onCompanyChange({
        ...companyData,
        companyIds //  merged properly
      });
    }
  }, [companyIds]);

  const handleCompanyChange = (field, value) => {
    setCompanyIds(prev => ({
      ...prev,
      [field]: value
    }));
  };

  /* =====================================================
      Existing KYC document logic (UNCHANGED)
     ===================================================== */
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

    // 🔹 Only KYC documents are added here (correct)
    onChange([...data, entry]);

    setEntry({ name: "", number: "", image: null });
  };

  return (
    <div className="section">

      {/* =====================================================
          Company Identification Details
         ===================================================== */}
      <h3>Company Identification Details</h3>

      <div className="grid-2">
        <label>
          PAN Card No.
          <input
            value={companyIds.panNo}
            onChange={(e) => handleCompanyChange("panNo", e.target.value)}
          />
        </label>

        <label>
          Excise No.
          <input
            value={companyIds.exciseNo}
            onChange={(e) => handleCompanyChange("exciseNo", e.target.value)}
          />
        </label>

        <label>
          Fax No.
          <input
            value={companyIds.faxNo}
            onChange={(e) => handleCompanyChange("faxNo", e.target.value)}
          />
        </label>

        <label>
          TAN No.
          <input
            value={companyIds.tanNo}
            onChange={(e) => handleCompanyChange("tanNo", e.target.value)}
          />
        </label>

        <label>
          Sales No.
          <input
            value={companyIds.salesNo}
            onChange={(e) => handleCompanyChange("salesNo", e.target.value)}
          />
        </label>
      </div>

      <hr />

      {/* =====================================================
          KYC Documents (UNCHANGED)
         ===================================================== */}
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

export default CompanyKycSection;
