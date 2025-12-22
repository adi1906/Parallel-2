// import React, { useState } from "react";

// const AssetsSection = ({ data, onChange }) => {
//   const [asset, setAsset] = useState({ name: "", amount: "" });

//   const update = (field, value) => {
//     onChange({ ...data, [field]: value });
//   };

//   const addAsset = () => {
//     if (!asset.name || !asset.amount) return;

//     const updated = [...(data.list || []), asset];
//     onChange({ ...data, list: updated });
//     setAsset({ name: "", amount: "" });
//   };

//   return (
//     <div className="section">
//       <h3>Assets</h3>

//       <label>
//         Asset Name:
//         <input
//           value={asset.name}
//           onChange={e => setAsset({ ...asset, name: e.target.value })}
//         />
//       </label>

//       <label>
//         Amount:
//         <input
//           value={asset.amount}
//           onChange={e => setAsset({ ...asset, amount: e.target.value })}
//         />
//       </label>

//       <button type="button" onClick={addAsset}>
//         Add
//       </button>

//       <table>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Amount</th>
//           </tr>
//         </thead>
//         <tbody>
//           {(data.list || []).map((a, i) => (
//             <tr key={i}>
//               <td>{a.name}</td>
//               <td>{a.amount}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <label>
//         Annual Income:
//         <input
//           value={data.annualIncome || ""}
//           onChange={e => update("annualIncome", e.target.value)}
//         />
//       </label>

//       <label>
//         Net Worth:
//         <input
//           value={data.netWorth || ""}
//           onChange={e => update("netWorth", e.target.value)}
//         />
//       </label>

//       <label>
//         Usable Land (Acre):
//         <input
//           value={data.usableAcre || ""}
//           onChange={e => update("usableAcre", e.target.value)}
//         />
//       </label>

//       <label>
//         Usable Land (Guntha):
//         <input
//           value={data.usableGuntha || ""}
//           onChange={e => update("usableGuntha", e.target.value)}
//         />
//       </label>

//       <label>
//         Total Land (Acre):
//         <input
//           value={data.totalAcre || ""}
//           onChange={e => update("totalAcre", e.target.value)}
//         />
//       </label>

//       <label>
//         Total Land (Guntha):
//         <input
//           value={data.totalGuntha || ""}
//           onChange={e => update("totalGuntha", e.target.value)}
//         />
//       </label>

//       <label>
//         E‑Agreement End Date:
//         <input
//           type="date"
//           value={data.eAgreementDate || ""}
//           onChange={e => update("eAgreementDate", e.target.value)}
//         />
//       </label>
//     </div>
//   );
// };

// export default AssetsSection;


import React, { useState } from "react";
import { assetSchema, assetsSummarySchema } from "../validation/schemas";
import { validateObject } from "../validation/validator";

const AssetsSection = ({ data = {}, onChange }) => {
  const [asset, setAsset] = useState({ name: "", amount: "" });
  const [errors, setErrors] = useState({});
  const [summaryErrors, setSummaryErrors] = useState({});

  const safe = {
    list: data.list || [],
    annualIncome: data.annualIncome || "",
    netWorth: data.netWorth || "",
    usableAcre: data.usableAcre || "",
    usableGuntha: data.usableGuntha || "",
    totalAcre: data.totalAcre || "",
    totalGuntha: data.totalGuntha || "",
    eAgreementDate: data.eAgreementDate || ""
  };

  const updateSummary = (field, value) => {
    const updated = { ...safe, [field]: value };
    onChange(updated);

    const validationErrors = validateObject(updated, assetsSummarySchema);
    setSummaryErrors(validationErrors);
  };

  const addAsset = () => {
    const validationErrors = validateObject(asset, assetSchema);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const updatedList = [...safe.list, asset];
    onChange({ ...safe, list: updatedList });

    setAsset({ name: "", amount: "" });
  };

  return (
    <div className="section">
      <h3>Assets</h3>

      <label>
        Asset Name:
        <input
          value={asset.name}
          onChange={(e) => setAsset({ ...asset, name: e.target.value })}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </label>

      <label>
        Amount:
        <input
          value={asset.amount}
          onChange={(e) => setAsset({ ...asset, amount: e.target.value })}
        />
        {errors.amount && <span className="error-text">{errors.amount}</span>}
      </label>

      <button type="button" onClick={addAsset}>
        Add
      </button>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {safe.list.map((a, i) => (
            <tr key={i}>
              <td>{a.name}</td>
              <td>{a.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary Fields */}
      <label>
        Annual Income:
        <input
          value={safe.annualIncome}
          onChange={(e) => updateSummary("annualIncome", e.target.value)}
        />
        {summaryErrors.annualIncome && (
          <span className="error-text">{summaryErrors.annualIncome}</span>
        )}
      </label>

      <label>
        Net Worth:
        <input
          value={safe.netWorth}
          onChange={(e) => updateSummary("netWorth", e.target.value)}
        />
        {summaryErrors.netWorth && (
          <span className="error-text">{summaryErrors.netWorth}</span>
        )}
      </label>

      <label>
        Usable Land (Acre):
        <input
          value={safe.usableAcre}
          onChange={(e) => updateSummary("usableAcre", e.target.value)}
        />
      </label>

      <label>
        Usable Land (Guntha):
        <input
          value={safe.usableGuntha}
          onChange={(e) => updateSummary("usableGuntha", e.target.value)}
        />
      </label>

      <label>
        Total Land (Acre):
        <input
          value={safe.totalAcre}
          onChange={(e) => updateSummary("totalAcre", e.target.value)}
        />
      </label>

      <label>
        Total Land (Guntha):
        <input
          value={safe.totalGuntha}
          onChange={(e) => updateSummary("totalGuntha", e.target.value)}
        />
      </label>

      <label>
        E‑Agreement End Date:
        <input
          type="date"
          value={safe.eAgreementDate}
          onChange={(e) => updateSummary("eAgreementDate", e.target.value)}
        />
      </label>
    </div>
  );
};

export default AssetsSection;
