// import React from "react";

// const CustomerBasicInfo = ({ customerType, customerId, onTypeChange, onIdChange }) => {
//   return (
//     <div className="section">
//       <h3>Basic Customer Informaton</h3>

//       {/* Customer Type */}
//       <label>
//         Customer Type:
//         <select
//           value={customerType}
//           onChange={(e) => onTypeChange(e.target.value)}
//         >
//           <option value="Individual">Individual</option>
//           <option value="Company">Company</option>
//         </select>
//       </label>

//       {/* Customer ID */}
//       <label>
//         Customer ID:
//         <input
//           type="text"
//           value={customerId}
//           onChange={(e) => onIdChange(e.target.value)}
//         />
//       </label>
//     </div>
//   );
// };

// export default CustomerBasicInfo;


//============================================================================

import React from "react";

const CustomerBasicInfo = ({
  customerType = "Individual",
  customerId = "",
  onTypeChange,
  onIdChange
}) => {
  return (
    <div className="section">
      <h3>Basic Customer Information</h3>

      <label>
        Customer Type:
        <select
          value={customerType}
          onChange={(e) => onTypeChange(e.target.value)}
        >
          <option value="Individual">Individual</option>
          <option value="Company">Company</option>
        </select>
      </label>

      <label>
        Customer ID:
        <input
          type="text"
          value={customerId}
          onChange={(e) => onIdChange(e.target.value)}
        />
      </label>
    </div>
  );
};

export default CustomerBasicInfo;
