// import { useTranslation } from "react-i18next";
// import "../../ComponentCss/DepositMasterForm.css";

// const GeneralTab = ({ data, onChange, firstFieldRef }) => {
//     const { i18n, t } = useTranslation();
//     const isMarathi = i18n.language === "mr";

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         onChange({ [name]: value });
//     };

//     return (
//         <div className="tab-panel">
//             <div className="general-form-layout">
//                 <div className="form-column-main">
//                     {/* Row 1: Khatavni Kramank */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("khatavniKramank")}
//                         </label>
//                         <div className="input-group">
//                             <select
//                                 ref={firstFieldRef}
//                                 name="ledgerNo"
//                                 value={data.ledgerNo}
//                                 onChange={handleChange}
//                                 className="form-select"
//                             >
//                                 <option value="">{t("select")}</option>
//                             </select>
//                             <input type="text" className="extra-input" disabled />
//                         </div>
//                     </div>

//                     {/* Row 1.1: Pratinidhi Kramank */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("agentCode")}
//                         </label>
//                         <select
//                             name="agentCode"
//                             value={data.representativeNo}
//                             onChange={handleChange}
//                         >
//                             <option value="">{t("select")}</option>
//                         </select>
//                     </div>

//                     {/* Row 2: Khate Kramank */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("khateKramank")}
//                         </label>
//                         <input
//                             type="text"
//                             name="accountNumber"
//                             value={data.accountNumber}
//                             onChange={handleChange}
//                         />
//                     </div>

//                      {/* Row 2.1: Agent Name */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             Agent Name
//                         </label>
//                         <select
//                             name="agentName"
//                             value={data.agentName}
//                             onChange={handleChange}
//                         >
//                             <option value="">{t("select")}</option>
//                         </select>
//                     </div>

//                     {/* Row 3: Grahak Kramank + Grahakachi Mahiti */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("grahakKramank")}
//                         </label>

//                         <div className="input-with-button">
//                             <input
//                                 type="text"
//                                 name="customerNumber"
//                                 value={data.customerNumber}
//                                 onChange={handleChange}
//                             />
//                             <select className="extra-dropdown">
//                                 <option value="">{t("select")}</option>
//                             </select>

//                             {/* <button
//                                 type="button"
//                                 className={`info-btn ${isMarathi ? "shivaji-font" : ""}`}
//                             >
//                                 {t("grahakachiMahiti")}
//                             </button> */}
//                         </div>
//                     </div>

//                     {/* Row 4: Sanchalak Kramank + English Name */}
//                     {/* <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("sanchalakKramank")}
//                         </label>
//                         <div className="split-row three-items">
//                             <select className="extra-dropdown">
//                                 <option value="">{t("select")}</option>
//                             </select>
//                             <select
//                                 name="directorNo"
//                                 value={data.directorNo}
//                                 onChange={handleChange}
//                                 className="director-select"
//                             >
//                                 <option value="">{t("select")}</option>
//                             </select>


//                             <label > English Name :
//                             <input
//                                 type="text"
//                                 name="englishName"
//                                 value={data.englishName}
//                                 onChange={handleChange}
//                                 placeholder={t("englishName")}
//                                 className="english-name-input"
//                             />
//                             </label>
//                         </div>


//                     </div> */}
//                     {/* Row 4: Sanchalak Kramank + English Name */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("sanchalakKramank")}
//                         </label>
//                         <div className="split-row three-items">
//                             <select className="extra-dropdown">
//                                 <option value="">{t("select")}</option>
//                             </select>
//                             <select
//                                 name="directorNo"
//                                 value={data.directorNo}
//                                 onChange={handleChange}
//                                 className="director-select"
//                             >
//                                 <option value="">{t("select")}</option>
//                             </select>

//                             {/* English Name separated label */}
//                             <div className="input-with-label">
//                                 <label className={isMarathi ? "shivaji-font" : ""}>
//                                     {t("englishName")}:
//                                 </label>
//                                 <input
//                                     type="text"
//                                     name="englishName"
//                                     value={data.englishName}
//                                     onChange={handleChange}
//                                     placeholder={t("englishName")}
//                                     className="english-name-input"
//                                 />
//                             </div>
//                         </div>
//                     </div>


//                     {/* Row 5: Sabhasad Prakar */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("sabhasadPrakar")}
//                         </label>
//                         <div className="input-group">
//                             <select
//                                 name="memberType"
//                                 value={data.memberType}
//                                 onChange={handleChange}
//                             >
//                                 <option value="">{t("select")}</option>
//                             </select>
//                             <input type="text" className="extra-input" disabled />
//                         </div>
//                     </div>

//                     {/* Row 6: Sabhasad Number */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("sabhasadNumber")}
//                         </label>
//                         <input
//                             type="text"
//                             name="memberNo"
//                             value={data.memberNo}
//                             onChange={handleChange}
//                         />
//                     </div>

//                     {/* Row 7: Prakar */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("prakar")}
//                         </label>
//                         <select
//                             name="depositType"
//                             value={data.depositType}
//                             onChange={handleChange}
//                         >
//                             <option value="">{t("select")}</option>
//                             <option value="Fixed">Fixed</option>
//                             <option value="Recurring">Recurring</option>
//                         </select>
//                     </div>

//                     {/* Row 8: Samayik Khate */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("samayikKhate")}
//                         </label>
//                         <select
//                             name="jointAccount"
//                             value={data.jointAccount}
//                             onChange={handleChange}
//                         >
//                             <option value="">{t("select")}</option>
//                             <option value="Yes">Yes</option>
//                             <option value="No">No</option>
//                         </select>
//                     </div>
//                 </div>
//             </div>

//             {/* Customer Table */}
//             <div className="table-section">
//                 <table className="data-table">
//                     <thead>
//                         <tr>
//                             <th className={isMarathi ? "shivaji-font" : ""}>
//                                 {t("grahakKramank")}
//                             </th>
//                             <th className={isMarathi ? "shivaji-font" : ""}>
//                                 {t("customerName")}
//                             </th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {[...Array(4)].map((_, idx) => (
//                             <tr key={idx}>
//                                 <td className="empty-table-cell"></td>
//                                 <td className="empty-table-cell"></td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// };

// export default GeneralTab;


// ======== updated code above works fine just add agent code and name fun =============

// import { useTranslation } from "react-i18next";
// import "../../ComponentCss/DepositMasterForm.css";
// import { useEffect, useState } from "react";

// const GeneralTab = ({ data, onChange, firstFieldRef }) => {
//     const { i18n, t } = useTranslation();
//     const isMarathi = i18n.language === "mr";
//     const [requiredDetails, setRequiredDetails] = useState({
//         customers: [],
//         gldetails: []
//     });

//     const showAgentFields = data.ledgerNo === "230080";
//     const [showModal, setShowModal] = useState(false);
//     const [searchText, setSearchText] = useState("");
//     const [filteredLedgers, setFilteredLedgers] = useState([]);

//     // Filter ledger table based on search box
//     const handleSearchChange = (e) => {
//         const value = e.target.value;
//         setSearchText(value);

//         const filtered = requiredDetails.gldetails.filter(
//             (ledger) =>
//                 ledger.glcode.startsWith(value) ||
//                 ledger.shortcode.toLowerCase().startsWith(value.toLowerCase()) ||
//                 ledger.glname.toLowerCase().includes(value.toLowerCase())
//         );
//         setFilteredLedgers(filtered);
//     };

//     // When user selects a ledger from modal
//     const handleLedgerSelect = (ledger) => {
//         onChange({ ledgerNo: ledger.glcode, ledgerName: ledger.glname });
//         setShowModal(false);
//         setSearchText("");
//     };

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         onChange({ [name]: value });
//     };

//     // Fetch ledger & customer details from backend
//     useEffect(() => {
//         const fetchAllDetails = async () => {
//             try {
//                 const response = await fetch(
//                     "http://localhost:8181/deposite/v1/alldetails"
//                 );
//                 const data = await response.json(); // parse JSON
//                 setRequiredDetails(data);
//             } catch (error) {
//                 console.error("Failed to fetch deposit details", error);
//             }
//         };

//         fetchAllDetails();
//     }, []);



//     // Enter key handler for ledgerNo
//     const handleLedgerNoEnter = () => {
//         const match = requiredDetails.gldetails.find(
//             (l) =>
//                 l.glcode.toLowerCase() === data.ledgerNo.toLowerCase() ||
//                 l.shortcode.toLowerCase() === data.ledgerNo.toLowerCase()
//         );

//         if (match) {
//             handleChange({ target: { name: "ledgerName", value: match.glname } });
//             setShowModal(false); // don't open modal
//         } else {
//             // optional: open modal if no exact match
//             setShowModal(true);
//         }
//     };
//     return (
//         <div className="tab-panel">
//             <div className="general-form-layout">
//                 <div className="form-column-main">
//                     {/* Row 1: Khatavni Kramank */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("khatavniKramank")}
//                         </label>
//                         <div className="input-group" style={{ position: "relative" }}>
//                             <input
//                                 ref={firstFieldRef}
//                                 type="text"
//                                 name="ledgerNo"
//                                 value={data.ledgerNo}
//                                 onClick={() => setShowModal(true)} // open modal on click
//                                 onKeyDown={(e) => {
//                                     if (e.key === "Enter") handleLedgerNoEnter(); // handle Enter press
//                                 }}
//                                 className={`ledger-input ${isMarathi ? "shivaji-font" : ""}`} // optional font
//                             />

//                             <input
//                                 type="text"
//                                 className={`extra-input ${isMarathi ? "shivaji-font" : ""}`}
//                                 name="ledgerName"
//                                 value={data.ledgerName || ""}
//                                 disabled
//                             />

//                             {/* Modal Table */}
//                             {showModal && (
//                                 <div className="ledger-modal">
//                                     <div className="ledger-modal-content">
//                                         <input
//                                             type="text"
//                                             placeholder="Search GL code, Short code, or Name"
//                                             value={searchText}
//                                             onChange={handleSearchChange}
//                                             className="ledger-search-box" // do not force Marathi here
//                                         />
//                                         <table className="ledger-table">
//                                             <thead>
//                                                 <tr>
//                                                     <th>GL Code</th>
//                                                     <th>Short Code</th>
//                                                     <th>Ledger Name</th>
//                                                 </tr>
//                                             </thead>
//                                             <tbody className={isMarathi ? "shivaji-font" : ""}>
//                                                 {filteredLedgers.map((ledger) => (
//                                                     <tr
//                                                         key={ledger.glcode}
//                                                         onClick={() => handleLedgerSelect(ledger)}
//                                                         className={isMarathi ? "shivaji-font" : ""}
//                                                     >
//                                                         <td>{ledger.glcode}</td>
//                                                         <td>{ledger.shortcode}</td>
//                                                         <td className={isMarathi ? "shivaji-font" : ""}>{ledger.glname}</td> {/* keep original, no Marathi font */}
//                                                     </tr>
//                                                 ))}
//                                                 {filteredLedgers.length === 0 && (
//                                                     <tr>
//                                                         <td colSpan={3} style={{ textAlign: "center" }}>
//                                                             No matching ledger found
//                                                         </td>
//                                                     </tr>
//                                                 )}
//                                             </tbody>
//                                         </table>

//                                         <button
//                                             className="ledger-modal-close"
//                                             onClick={() => setShowModal(false)}
//                                         >
//                                             Close
//                                         </button>
//                                     </div>
//                                 </div>
//                             )}
//                         </div>
//                     </div>


//                     {/* Row 1.1: Pratinidhi Kramank - Conditionally displayed */}
//                     {showAgentFields && (
//                         <div className="form-row">
//                             <label className={isMarathi ? "shivaji-font" : ""}>
//                                 {t("agentCode")}
//                             </label>
//                             <select
//                                 name="agentCode"
//                                 value={data.agentCode}
//                                 onChange={handleChange}
//                             >
//                                 <option value="">{t("select")}</option>
//                             </select>
//                         </div>
//                     )}

//                     {/* Row 2: Khate Kramank */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("khateKramank")}
//                         </label>
//                         <input
//                             type="text"
//                             name="accountNumber"
//                             value={data.accountNumber}
//                             onChange={handleChange}
//                         />
//                     </div>

//                     {/* Row 2.1: Agent Name - Conditionally displayed */}
//                     {showAgentFields && (
//                         <div className="form-row">
//                             <label className={isMarathi ? "shivaji-font" : ""}>
//                                 Agent Name
//                             </label>
//                             <select
//                                 name="agentName"
//                                 value={data.agentName}
//                                 onChange={handleChange}
//                             >
//                                 <option value="">{t("select")}</option>
//                             </select>
//                         </div>
//                     )}

//                     {/* Row 3: Grahak Kramank + Grahakachi Mahiti */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("grahakKramank")}
//                         </label>

//                         <div className="input-with-button">
//                             <input
//                                 type="text"
//                                 name="customerNumber"
//                                 value={data.customerNumber}
//                                 onChange={handleChange}
//                             />
//                             <input type="text" className="extra-input" disabled />
//                         </div>
//                     </div>

//                     {/* Row 4: Sanchalak Kramank + English Name */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("sanchalakKramank")}
//                         </label>
//                         <div className="split-row three-items">
//                             <select className="extra-dropdown" disabled>
//                                 <option value="">{t("select")}</option>
//                             </select>
//                             <select
//                                 name="directorNo"
//                                 value={data.directorNo}
//                                 onChange={handleChange}
//                                 className="director-select"

//                             >
//                                 <option value="">{t("select")}</option>
//                             </select>

//                             {/* English Name separated label */}
//                             <div className="input-with-label">
//                                 <label className={isMarathi ? "shivaji-font" : ""}>
//                                     {t("englishName")}:
//                                 </label>
//                                 <input
//                                     type="text"
//                                     name="englishName"
//                                     value={data.englishName}
//                                     onChange={handleChange}
//                                     placeholder={t("englishName")}
//                                     className="english-name-input"
//                                     disabled
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                     {/* Row 5: Sabhasad Prakar */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("sabhasadPrakar")}
//                         </label>
//                         <div className="input-group">
//                             <select
//                                 name="memberType"
//                                 value={data.memberType}
//                                 onChange={handleChange}
//                             >
//                                 <option value="">{t("select")}</option>
//                             </select>
//                             <input type="text" className="extra-input" disabled />
//                         </div>
//                     </div>

//                     {/* Row 6: Sabhasad Number */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("sabhasadNumber")}
//                         </label>
//                         <input
//                             type="text"
//                             name="memberNo"
//                             value={data.memberNo}
//                             onChange={handleChange}
//                         />
//                     </div>

//                     {/* Row 7: Prakar */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("prakar")}
//                         </label>
//                         <select
//                             name="depositType"
//                             value={data.depositType}
//                             onChange={handleChange}
//                         >
//                             <option value="">{t("select")}</option>
//                             <option value="General">General</option>
//                             <option value="Staff">Staff</option>
//                             <option value="Senior_Citizen">Senior Citizen</option>
//                             <option value="Society">Society</option>
//                             <option value="Special_Offer">Special Offer</option>
//                         </select>
//                     </div>

//                     {/* Row 8: Samayik Khate */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("samayikKhate")}
//                         </label>
//                         <select
//                             name="jointAccount"
//                             value={data.jointAccount}
//                             onChange={handleChange}
//                         >
//                             <option value="">{t("select")}</option>
//                             <option value="Yes">Yes</option>
//                             <option value="No">No</option>
//                         </select>
//                     </div>
//                 </div>
//             </div>

//             {/* Customer Table */}
//             <div className="table-section">
//                 <table className="data-table">
//                     <thead>
//                         <tr>
//                             <th className={isMarathi ? "shivaji-font" : ""}>
//                                 {t("grahakKramank")}
//                             </th>
//                             <th className={isMarathi ? "shivaji-font" : ""}>
//                                 {t("customerName")}
//                             </th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {[...Array(4)].map((_, idx) => (
//                             <tr key={idx}>
//                                 <td className="empty-table-cell"></td>
//                                 <td className="empty-table-cell"></td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// };

// export default GeneralTab;

//======================= above code works fine just adding improve search fun ====================================


// import { useTranslation } from "react-i18next";
// import "../../ComponentCss/DepositMasterForm.css";
// import { useEffect, useState, useRef } from "react";
// import CustomerSearchModal from "./CustomerSearchModal";

// const GeneralTab = ({ data, onChange, firstFieldRef }) => {
//     const { i18n, t } = useTranslation();
//     const isMarathi = i18n.language === "mr";
//     const [requiredDetails, setRequiredDetails] = useState({
//         gldetails: [],
//         agents: [],
//         directors: []
//     });

//     const showAgentFields = data.ledgerNo === "230080";
//     const [showModal, setShowModal] = useState(false);
//     const [searchText, setSearchText] = useState("");
//     const [filteredLedgers, setFilteredLedgers] = useState([]);
//     const [showCustomerPopup, setShowCustomerPopup] = useState(false);
//     const [showCustomerModal, setShowCustomerModal] = useState(false);
//     const [tableCustomers, setTableCustomers] = useState([]);
//     // Create ref for search input
//     const searchInputRef = useRef(null);
//     const [searchCode, setSearchCode] = useState(data.agentCode || "");
//     const [searchName, setSearchName] = useState(data.agentName || "");
//     const [filteredAgents, setFilteredAgents] = useState(requiredDetails.agents);



//     const handleJointAccountChange = (e) => {
//         const val = e.target.value;
//         onChange({ jointAccount: val });
//         if (val === "Yes") {
//             setShowCustomerModal(true);
//         }
//         else if (val === "No") {
//             setTableCustomers([]);
//         }
//     };

//     const handleCustomerSelect = (customer) => {
//         // avoid duplicates
//         if (!tableCustomers.some((c) => c.customerId === customer.customerId)) {
//             setTableCustomers((prev) => [...prev, customer]);
//         }
//     };
//     // Auto-focus search input when modal opens
//     useEffect(() => {
//         if (showModal && searchInputRef.current) {
//             searchInputRef.current.focus();
//         }
//     }, [showModal]);


//     useEffect(() => {
//         const filtered = requiredDetails.agents.filter(
//             (a) =>
//                 a.agentCode.toLowerCase().includes(searchCode.toLowerCase()) ||
//                 a.agentName.toLowerCase().includes(searchCode.toLowerCase()) ||
//                 a.agentName.toLowerCase().includes(searchName.toLowerCase()) ||
//                 a.agentCode.toLowerCase().includes(searchName.toLowerCase())
//         );
//         setFilteredAgents(filtered);
//     }, [searchCode, searchName, requiredDetails.agents]);

//     // When user selects or types a code
//     const handleSelectByCode = (e) => {
//         const value = e.target.value;
//         setSearchCode(value);

//         const matched = requiredDetails.agents.find(
//             (a) =>
//                 a.agentCode.toLowerCase() === value.toLowerCase() ||
//                 a.agentName.toLowerCase() === value.toLowerCase()
//         );

//         if (matched) {
//             setSearchCode(matched.agentCode);
//             setSearchName(matched.agentName);
//             onChange({ agentCode: matched.agentCode, agentName: matched.agentName });
//         } else {
//             onChange({ agentCode: value, agentName: "" });
//         }
//     };

//     // When user selects or types a name
//     const handleSelectByName = (e) => {
//         const value = e.target.value;
//         setSearchName(value);

//         const matched = requiredDetails.agents.find(
//             (a) =>
//                 a.agentName.toLowerCase() === value.toLowerCase() ||
//                 a.agentCode.toLowerCase() === value.toLowerCase()
//         );

//         if (matched) {
//             setSearchCode(matched.agentCode);
//             setSearchName(matched.agentName);
//             onChange({ agentCode: matched.agentCode, agentName: matched.agentName });
//         } else {
//             onChange({ agentCode: "", agentName: value });
//         }
//     };

//     const handleSearchChange = (e) => {
//         const value = e.target.value;
//         setSearchText(value);

//         if (!value) {
//             // Show full list if search box is empty
//             setFilteredLedgers(requiredDetails.gldetails);
//             return;
//         }

//         const filtered = requiredDetails.gldetails.filter(
//             (ledger) =>
//                 ledger.glcode.toLowerCase().startsWith(value.toLowerCase()) ||
//                 ledger.shortcode.toLowerCase().startsWith(value.toLowerCase()) ||
//                 ledger.glname.toLowerCase().includes(value.toLowerCase())
//         );
//         setFilteredLedgers(filtered);
//     };


//     // When user selects a ledger from modal
//     const handleLedgerSelect = (ledger) => {
//         onChange({ ledgerNo: ledger.glcode, ledgerName: ledger.glname });
//         setShowModal(false);
//         setSearchText("");
//     };

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         onChange({ [name]: value });
//     };

    

//     // Fetch ledger & customer details from backend
//     useEffect(() => {
//         const fetchAllDetails = async () => {
//             try {
//                 const response = await fetch(
//                     "http://localhost:8181/deposite/v1/alldetails"
//                 );
//                 const data = await response.json(); // parse JSON
//                 setRequiredDetails(data);
//             } catch (error) {
//                 console.error("Failed to fetch deposit details", error);
//             }
//         };

//         fetchAllDetails();
//     }, []);


//     const openLedgerModal = () => {
//         setShowModal(true);

//         // Show full list initially
//         setFilteredLedgers(requiredDetails.gldetails);
//         setSearchText(""); // optional, reset search box
//     };
//     useEffect(() => {
//         if (data.customerNumber) {
//             fetchMemberNumber();
//         }
//     }, [data.customerNumber])

//     const fetchMemberNumber = async () => {
//         try {
//             if (!data.customerNumber) return;

//             const response = await fetch(
//                 `http://localhost:8181/deposite/v1/share?customerId=${data.customerNumber}`
//             );

//             if (!response.ok) {
//                 throw new Error("Failed to fetch member number");
//             }

//             // 🔴 BACKEND RETURNS STRING, NOT JSON
//             const memberNo = await response.text();

//             handleChange({
//                 target: {
//                     name: "memberNo",
//                     value: memberNo || ""
//                 }
//             });

//         } catch (err) {
//             console.error("Error fetching member number:", err);
//         }
//     };

//     const handleLedgerNoEnter = () => {
//         const match = requiredDetails.gldetails.find(
//             (l) =>
//                 l.glcode.toLowerCase() === data.ledgerNo.toLowerCase() ||
//                 l.shortcode.toLowerCase() === data.ledgerNo.toLowerCase()
//         );

//         if (match) {
//             handleChange({ target: { name: "ledgerName", value: match.glname } });
//             setShowModal(false); // don't open modal
//         } else {
//             // optional: open modal if no exact match
//             setShowModal(true);
//         }
//     };

//     const handleLedgerNoChange = (e) => {
//         const value = e.target.value;
//         onChange({ ledgerNo: value }); // update the value

//         // check if typed value matches an existing ledger
//         const match = requiredDetails.gldetails.find(
//             (l) =>
//                 l.glcode.toLowerCase() === value.toLowerCase() ||
//                 l.shortcode.toLowerCase() === value.toLowerCase()
//         );

//         if (match) {
//             onChange({ ledgerNo: match.glcode, ledgerName: match.glname });
//             setShowModal(false); // close modal if open
//         } else {
//             onChange({ ledgerNo: value, ledgerName: "" });
//         }
//     };

//     //     const handleCustomerNumberChange = async (e) => {
//     //     const value = e.target.value;
//     //     onChange({ customerNumber: value });

//     //     // Check if typed value matches a customer in your fetched list
//     //     const match = tableCustomers.find(
//     //         (c) => c.customerId.toLowerCase() === value.toLowerCase()
//     //     );

//     //     if (match) {
//     //         onChange({
//     //             customerNumber: match.customerId,
//     //             customerName: `${match.firstName} ${match.middleName || ""} ${match.lastName}`
//     //         });
//     //         setShowCustomerModal(false);
//     //     } else {
//     //         // Optionally fetch from backend if not in local table
//     //         try {
//     //             const response = await fetch(
//     //                 `http://localhost:8181/deposite/v1/customer?customerId=${value}`
//     //             );
//     //             if (response.ok) {
//     //                 const customer = await response.json();
//     //                 if (customer) {
//     //                     onChange({
//     //                         customerNumber: customer.customerId,
//     //                         customerName: `${customer.firstName} ${customer.middleName || ""} ${customer.lastName}`
//     //                     });
//     //                 }
//     //             }
//     //         } catch (err) {
//     //             console.error("Customer fetch error:", err);
//     //         }
//     //     }
//     // };

//     const handleCustomerNumberChange = async (e) => {
//         const value = e.target.value.trim();
//         onChange({ customerNumber: value, customerName: "" });

//         if (!value) return;

//         // Step 1: Check already selected tableCustomers
//         let match = tableCustomers.find(
//             (c) => c.customerId.toLowerCase() === value.toLowerCase()
//         );

//         if (match) {
//             onChange({
//                 customerNumber: match.customerId,
//                 customerName: `${match.firstName} ${match.middleName || ""} ${match.lastName}`
//             });
//             // setShowCustomerModal(false);
//             setShowCustomerPopup(false);
//             return;
//         }

//         // Step 2: Fetch from backend
//         try {
//             const response = await fetch(
//                 `http://localhost:8181/deposite/v1/customer?customerId=${value}`
//             );
//             if (response.ok) {
//                 const customer = await response.json();
//                 if (customer) {
//                     onChange({
//                         customerNumber: customer.customerId,
//                         customerName: `${customer.firstName} ${customer.middleName || ""} ${customer.lastName}`
//                     });
//                     // setShowCustomerModal(false);
//                     setShowCustomerPopup(false);
//                     return;
//                 }
//             }
//         } catch (err) {
//             console.error("Customer fetch error:", err);
//         }

//         // Step 3: Not found → open modal for search
//         // setShowCustomerModal(true);
//         setShowCustomerPopup(true);
//     };


//     return (
//         <div className="tab-panel">
//             <div className="general-form-layout">
//                 <div className="form-column-main">
//                     {/* Row 1: Khatavni Kramank */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("khatavniKramank")}
//                         </label>
//                         <div className="input-group" style={{ position: "relative" }}>
//                             <input
//                                 ref={firstFieldRef}
//                                 type="text"
//                                 name="ledgerNo"
//                                 value={data.ledgerNo}

//                                 // onClick={openLedgerModal} // open modal with full list
//                                 // onChange={handleChange}
//                                 onChange={handleLedgerNoChange}
//                                 onKeyDown={(e) => {
//                                     if (e.key === "Enter") {
//                                         e.preventDefault(); // prevent form submission
//                                         handleLedgerNoEnter();
//                                         openLedgerModal();
//                                     }
//                                 }}

//                             />

//                             <input
//                                 type="text"
//                                 className={`extra-input ${isMarathi ? "shivaji-font" : ""}`}
//                                 name="ledgerName"
//                                 value={data.ledgerName || ""}
//                                 disabled
//                             />

//                             {/* Modal Table */}
//                             {showModal && (
//                                 <div className="ledger-modal">
//                                     <div className="ledger-modal-content">

//                                         {/* 🔹 HEADER */}
//                                         <div className="ledger-modal-header">
//                                             <h3 className={isMarathi ? "shivaji-font" : ""}>
//                                                 {t("searchgl")}
//                                             </h3>
//                                         </div>

//                                         {/* 🔹 SEARCH */}
//                                         <input
//                                             ref={searchInputRef}
//                                             type="text"
//                                             placeholder={t("search")}
//                                             value={searchText}
//                                             onChange={handleSearchChange}
//                                             className="ledger-search-box"
//                                         />

//                                         {/* 🔹 SCROLLABLE TABLE */}
//                                         <div className="ledger-table-wrapper">
//                                             <table className="ledger-table">
//                                                 <thead>
//                                                     <tr>
//                                                         <th>GL Code</th>
//                                                         <th>Short Code</th>
//                                                         <th>Ledger Name</th>
//                                                     </tr>
//                                                 </thead>
//                                                 <tbody>
//                                                     {filteredLedgers.map((ledger) => (
//                                                         <tr
//                                                             key={ledger.glcode}
//                                                             onClick={() => handleLedgerSelect(ledger)}
//                                                         >
//                                                             <td>{ledger.glcode}</td>
//                                                             <td>{ledger.shortcode}</td>
//                                                             <td className={isMarathi ? "shivaji-font" : ""}>
//                                                                 {ledger.glname}
//                                                             </td>
//                                                         </tr>
//                                                     ))}

//                                                     {filteredLedgers.length === 0 && (
//                                                         <tr>
//                                                             <td colSpan={3} style={{ textAlign: "center" }}>
//                                                                 {t("noRecordFound")}
//                                                             </td>
//                                                         </tr>
//                                                     )}
//                                                 </tbody>
//                                             </table>
//                                         </div>

//                                         {/* 🔹 FOOTER */}
//                                         <div className="ledger-modal-footer">
//                                             <button
//                                                 className="ledger-modal-close"
//                                                 onClick={() => setShowModal(false)}
//                                             >
//                                                 {t("close")}
//                                             </button>
//                                         </div>

//                                     </div>
//                                 </div>
//                             )}

//                         </div>
//                     </div>


//                     {/* Row 1.1: Pratinidhi Kramank - Conditionally displayed */}
//                     {showAgentFields && (
//                         <div className="form-row">
//                             <label className={isMarathi ? "shivaji-font" : ""}>
//                                 {t("agentCode")}
//                             </label>

//                             <input
//                                 type="text"
//                                 value={searchCode}
//                                 onChange={handleSelectByCode}
//                                 list="agent-codes"

//                             />
//                             <datalist id="agent-codes" >
//                                 {filteredAgents.map((a) => (
//                                     <option key={a.agentCode} value={a.agentCode} className={isMarathi ? "shivaji-font" : ""}>
//                                         {a.agentName}
//                                     </option>
//                                 ))}
//                             </datalist>
//                         </div>
//                     )}

//                     {/* Row 2: Khate Kramank */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("khateKramank")}
//                         </label>
//                         <input
//                             type="text"
//                             name="accountNumber"
//                             value={data.accountNumber}
//                             onChange={handleChange}
//                             disabled
//                         />
//                     </div>

//                     {/* Row 2.1: Agent Name - Conditionally displayed */}
//                     {showAgentFields && (
//                         <div className="form-row">
//                             <label >
//                                 Agent Name
//                             </label>

//                             <input
//                                 type="text"
//                                 value={searchName}
//                                 onChange={handleSelectByName}
//                                 list="agent-names"
//                                 className={isMarathi ? "shivaji-font" : ""}
//                             />
//                             <datalist id="agent-names" >
//                                 {filteredAgents.map((a) => (
//                                     <option key={a.agentName} className={isMarathi ? "shivaji-font" : ""} value={a.agentName}>
//                                         {a.agentCode}
//                                     </option>
//                                 ))}
//                             </datalist>
//                         </div>
//                     )}

//                     {/* Row 3: Grahak Kramank + Grahakachi Mahiti */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("grahakKramank")}
//                         </label>

//                         <div className="input-with-button">
//                             <input
//                                 type="text"
//                                 name="customerNumber"
//                                 value={data.customerNumber || ""}
//                                 // readOnly
//                                 // onClick={() => setShowCustomerPopup(true)}
//                                 onChange={handleCustomerNumberChange}
//                                 onKeyDown={(e) => {
//                                     if (e.key === "Enter") {
//                                         e.preventDefault(); // prevent form submission
//                                         setShowCustomerPopup(true);
//                                         // setShowCustomerModal(true); // open modal
//                                     }
//                                 }}
//                             />

//                             <input
//                                 type="text"
//                                 className={`extra-input ${isMarathi ? "shivaji-font" : ""}`}
//                                 value={data.customerName || ""}
//                                 disabled
//                             />

//                             {/* English Name separated label */}
//                             {showAgentFields && (<div className="input-with-label">
//                                 <label >
//                                     English Name :
//                                 </label>
//                                 <input
//                                     type="text"
//                                     name="englishName"
//                                     value={data.englishName}
//                                     onChange={handleChange}
//                                     className="english-name-input"
//                                     disabled={!showAgentFields}
//                                 />
//                             </div>)}
//                         </div>

//                         {showCustomerPopup && (
//                             <CustomerSearchModal
//                                 onClose={() => setShowCustomerPopup(false)}
//                                 onSelect={(customer) => {
//                                     onChange({
//                                         customerNumber: customer.customerId,
//                                         customerName: `${customer.firstName} ${customer.middleName || ""} ${customer.lastName}`
//                                         // memberNo: customer
//                                     });
//                                 }}
//                             />
//                         )}
//                     </div>



//                     {/* Row 4: Sanchalak Kramank + English Name */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("sanchalakKramank")}
//                         </label>
//                         <div className="split-row three-items">
//                             <input
//                                 type="text"
//                                 className="extra-dropdown"
//                                 value={data.directorCode || ""}
//                                 disabled
//                             />
//                             <select
//                                 name="directorNo"
//                                 value={data.directorNo || ""}
//                                 onChange={(e) => {
//                                     const selectedName = e.target.value;
//                                     const director = requiredDetails.directors.find(
//                                         (d) => d.directorName === selectedName
//                                     );
//                                     if (director) {
//                                         onChange({
//                                             directorNo: director.directorName,
//                                             directorCode: director.directorCode
//                                         });
//                                     } else {
//                                         onChange({ directorNo: "", directorCode: "" });
//                                     }
//                                 }}
//                                 className={`director-select ${isMarathi ? "shivaji-font" : ""}`}
//                             >
//                                 <option value="">{t("select")}</option>
//                                 {requiredDetails.directors.map((d) => (
//                                     <option
//                                         key={d.directorCode}
//                                         value={d.directorName}
//                                         className={isMarathi ? "shivaji-font" : ""}
//                                     >
//                                         {d.directorName}
//                                     </option>
//                                 ))}
//                             </select>


//                         </div>
//                     </div>

//                     {/* Row 5: Sabhasad Prakar */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("sabhasadNumber")}
//                         </label>

//                         {/* <div className="input-group"> */}
//                         <div className="form-row">
//                             {/* Share No (click opens table) */}
//                             <input
//                                 type="text"
//                                 name="memberNo"
//                                 value={data.memberNo || ""}
//                                 disabled
//                             />
//                         </div>
//                     </div>

//                     {/* Row 7: Prakar */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("prakar")}
//                         </label>
//                         <select
//                             name="depositType"
//                             value={data.depositType}
//                             onChange={handleChange}
//                         >
//                             <option value="">{t("select")}</option>
//                             <option value="General">General</option>
//                             <option value="Staff">Staff</option>
//                             <option value="Senior_Citizen">Senior Citizen</option>
//                             <option value="Society">Society</option>
//                             <option value="Special_Offer">Special Offer</option>
//                         </select>
//                     </div>

//                     {/* Row 8: Samayik Khate */}
//                     <div className="form-row">
//                         <label className={isMarathi ? "shivaji-font" : ""}>
//                             {t("samayikKhate")}
//                         </label>
//                         <select
//                             name="jointAccount"
//                             value={data.jointAccount}
//                             onChange={handleJointAccountChange}
//                         >
//                             <option value="">{t("select")}</option>
//                             <option value="Yes">Yes</option>
//                             <option value="No">No</option>
//                         </select>
//                         {data.jointAccount === "Yes" && (<button type="button" className="btn-action" onClick={() => setShowCustomerModal(true)}>Joint Acc. </button>)}
//                     </div>
//                 </div>
//             </div>

//             {/* Customer Table */}
//             <div className="table-section">
//                 <table className="data-table">
//                     <thead>
//                         <tr>
//                             <th className={isMarathi ? "shivaji-font" : ""}>
//                                 {t("grahakKramank")}
//                             </th>
//                             <th className={isMarathi ? "shivaji-font" : ""}>
//                                 {t("customerName")}
//                             </th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {tableCustomers.length === 0 && (
//                             <tr>
//                                 <td colSpan={2} style={{ textAlign: "center", fontStyle: "italic" }}>
//                                     No customers selected
//                                 </td>
//                             </tr>
//                         )}
//                         {tableCustomers.map((c) => (
//                             <tr key={c.customerId}>
//                                 <td>{c.customerId}</td>
//                                 <td className={isMarathi ? "shivaji-font" : ""}>
//                                     {c.firstName} {c.lastName}
//                                 </td>
//                             </tr>
//                         ))}

//                     </tbody>
//                 </table>
//             </div>
//             {/* Customer Search Modal */}
//             {showCustomerModal && (
//                 <CustomerSearchModal
//                     onClose={() => setShowCustomerModal(false)}
//                     onSelect={(customer) => {
//                         handleCustomerSelect(customer);
//                         setShowCustomerModal(false); // close modal after selection
//                     }}
//                 />
//             )}
//         </div>
//     );
// };

// export default GeneralTab;


//===========================above code works fine for ledger search ==========================
//=============================================================================================


import { useTranslation } from "react-i18next";
import "../../ComponentCss/DepositMasterForm.css";
import { useEffect, useState, useRef } from "react";
import CustomerSearchModal from "./CustomerSearchModal";

const GeneralTab = ({ data, onChange, firstFieldRef }) => {
    const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";
    const [requiredDetails, setRequiredDetails] = useState({
        gldetails: [],
        agents: [],
        directors: []
    });

    const showAgentFields = data.ledgerNo === "230080";
    const [showModal, setShowModal] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [filteredLedgers, setFilteredLedgers] = useState([]);
    const [showCustomerPopup, setShowCustomerPopup] = useState(false);
    const [showCustomerModal, setShowCustomerModal] = useState(false);
    const [tableCustomers, setTableCustomers] = useState([]);
    // Create ref for search input
    const searchInputRef = useRef(null);
    const [searchCode, setSearchCode] = useState(data.agentCode || "");
    const [searchName, setSearchName] = useState(data.agentName || "");
    const [filteredAgents, setFilteredAgents] = useState(requiredDetails.agents);



    const handleJointAccountChange = (e) => {
        const val = e.target.value;
        onChange({ jointAccount: val });
        if (val === "Yes") {
            setShowCustomerModal(true);
        }
        else if (val === "No") {
            setTableCustomers([]);
        }
    };

    const handleCustomerSelect = (customer) => {
        // avoid duplicates
        if (!tableCustomers.some((c) => c.customerId === customer.customerId)) {
            setTableCustomers((prev) => [...prev, customer]);
        }
    };
    // Auto-focus search input when modal opens
    useEffect(() => {
        if (showModal && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [showModal]);


    useEffect(() => {
        const filtered = requiredDetails.agents.filter(
            (a) =>
                a.agentCode.toLowerCase().includes(searchCode.toLowerCase()) ||
                a.agentName.toLowerCase().includes(searchCode.toLowerCase()) ||
                a.agentName.toLowerCase().includes(searchName.toLowerCase()) ||
                a.agentCode.toLowerCase().includes(searchName.toLowerCase())
        );
        setFilteredAgents(filtered);
    }, [searchCode, searchName, requiredDetails.agents]);

    // When user selects or types a code
    const handleSelectByCode = (e) => {
        const value = e.target.value;
        setSearchCode(value);

        const matched = requiredDetails.agents.find(
            (a) =>
                a.agentCode.toLowerCase() === value.toLowerCase() ||
                a.agentName.toLowerCase() === value.toLowerCase()
        );

        if (matched) {
            setSearchCode(matched.agentCode);
            setSearchName(matched.agentName);
            onChange({ agentCode: matched.agentCode, agentName: matched.agentName });
        } else {
            onChange({ agentCode: value, agentName: "" });
        }
    };

    // When user selects or types a name
    const handleSelectByName = (e) => {
        const value = e.target.value;
        setSearchName(value);

        const matched = requiredDetails.agents.find(
            (a) =>
                a.agentName.toLowerCase() === value.toLowerCase() ||
                a.agentCode.toLowerCase() === value.toLowerCase()
        );

        if (matched) {
            setSearchCode(matched.agentCode);
            setSearchName(matched.agentName);
            onChange({ agentCode: matched.agentCode, agentName: matched.agentName });
        } else {
            onChange({ agentCode: "", agentName: value });
        }
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchText(value);

        if (!value) {
            // Show full list if search box is empty
            setFilteredLedgers(requiredDetails.gldetails);
            return;
        }

        const filtered = requiredDetails.gldetails.filter(
            (ledger) =>
                ledger.glcode.toLowerCase().startsWith(value.toLowerCase()) ||
                ledger.shortcode.toLowerCase().startsWith(value.toLowerCase()) ||
                ledger.glname.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredLedgers(filtered);
    };


    // When user selects a ledger from modal
    const handleLedgerSelect = (ledger) => {
        onChange({ ledgerNo: ledger.glcode, ledgerName: ledger.glname });
        setShowModal(false);
        setSearchText("");
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange({ [name]: value });
    };

    

    // Fetch ledger & customer details from backend
    useEffect(() => {
        const fetchAllDetails = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8181/deposite/v1/alldetails"
                );
                const data = await response.json(); // parse JSON
                setRequiredDetails(data);
            } catch (error) {
                console.error("Failed to fetch deposit details", error);
            }
        };

        fetchAllDetails();
    }, []);


    const openLedgerModal = () => {
        setShowModal(true);

        // Show full list initially
        setFilteredLedgers(requiredDetails.gldetails);
        setSearchText(""); // optional, reset search box
    };
    useEffect(() => {
        if (data.customerNumber) {
            fetchMemberNumber();
        }
    }, [data.customerNumber])

    const fetchMemberNumber = async () => {
        try {
            if (!data.customerNumber) return;

            const response = await fetch(
                `http://localhost:8181/deposite/v1/share?customerId=${data.customerNumber}`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch member number");
            }

            // 🔴 BACKEND RETURNS STRING, NOT JSON
            const memberNo = await response.text();

            handleChange({
                target: {
                    name: "memberNo",
                    value: memberNo || ""
                }
            });

        } catch (err) {
            console.error("Error fetching member number:", err);
        }
    };

    const handleLedgerNoEnter = () => {
        const match = requiredDetails.gldetails.find(
            (l) =>
                l.glcode.toLowerCase() === data.ledgerNo.toLowerCase() ||
                l.shortcode.toLowerCase() === data.ledgerNo.toLowerCase()
        );

        if (match) {
            handleChange({ target: { name: "ledgerName", value: match.glname } });
            setShowModal(false); // don't open modal
        } else {
            // optional: open modal if no exact match
            setShowModal(true);
        }
    };

    const handleLedgerNoChange = (e) => {
        const value = e.target.value;
        onChange({ ledgerNo: value }); // update the value

        // check if typed value matches an existing ledger
        const match = requiredDetails.gldetails.find(
            (l) =>
                l.glcode.toLowerCase() === value.toLowerCase() ||
                l.shortcode.toLowerCase() === value.toLowerCase()
        );

        if (match) {
            onChange({ ledgerNo: match.glcode, ledgerName: match.glname });
            setShowModal(false); // close modal if open
        } else {
            onChange({ ledgerNo: value, ledgerName: "" });
        }
    };

    //     const handleCustomerNumberChange = async (e) => {
    //     const value = e.target.value;
    //     onChange({ customerNumber: value });

    //     // Check if typed value matches a customer in your fetched list
    //     const match = tableCustomers.find(
    //         (c) => c.customerId.toLowerCase() === value.toLowerCase()
    //     );

    //     if (match) {
    //         onChange({
    //             customerNumber: match.customerId,
    //             customerName: `${match.firstName} ${match.middleName || ""} ${match.lastName}`
    //         });
    //         setShowCustomerModal(false);
    //     } else {
    //         // Optionally fetch from backend if not in local table
    //         try {
    //             const response = await fetch(
    //                 `http://localhost:8181/deposite/v1/customer?customerId=${value}`
    //             );
    //             if (response.ok) {
    //                 const customer = await response.json();
    //                 if (customer) {
    //                     onChange({
    //                         customerNumber: customer.customerId,
    //                         customerName: `${customer.firstName} ${customer.middleName || ""} ${customer.lastName}`
    //                     });
    //                 }
    //             }
    //         } catch (err) {
    //             console.error("Customer fetch error:", err);
    //         }
    //     }
    // };

    const handleCustomerNumberChange = async (e) => {
        const value = e.target.value.trim();
        onChange({ customerNumber: value, customerName: "" });

        if (!value) return;

        // Step 1: Check already selected tableCustomers
        let match = tableCustomers.find(
            (c) => c.customerId.toLowerCase() === value.toLowerCase()
        );

        if (match) {
            onChange({
                customerNumber: match.customerId,
                customerName: `${match.firstName} ${match.middleName || ""} ${match.lastName}`
            });
            // setShowCustomerModal(false);
            setShowCustomerPopup(false);
            return;
        }

        // Step 2: Fetch from backend
        try {
            const response = await fetch(
                `http://localhost:8181/deposite/v1/customer?customerId=${value}`
            );
            if (response.ok) {
                const customer = await response.json();
                if (customer) {
                    onChange({
                        customerNumber: customer.customerId,
                        customerName: `${customer.firstName} ${customer.middleName || ""} ${customer.lastName}`
                    });
                    // setShowCustomerModal(false);
                    setShowCustomerPopup(false);
                    return;
                }
            }
        } catch (err) {
            console.error("Customer fetch error:", err);
        }

        // Step 3: Not found → open modal for search
        // setShowCustomerModal(true);
        setShowCustomerPopup(true);
    };


    return (
        <div className="tab-panel">
            <div className="general-form-layout">
                <div className="form-column-main">
                    {/* Row 1: Khatavni Kramank */}
                    <div className="form-row">
                        <label className={isMarathi ? "shivaji-font" : ""}>
                            {t("khatavniKramank")}
                        </label>
                        <div className="input-group" style={{ position: "relative" }}>
                            <input
                                ref={firstFieldRef}
                                type="text"
                                name="ledgerNo"
                                value={data.ledgerNo}

                                // onClick={openLedgerModal} // open modal with full list
                                // onChange={handleChange}
                                onChange={handleLedgerNoChange}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault(); // prevent form submission
                                        handleLedgerNoEnter();
                                        openLedgerModal();
                                    }
                                }}

                            />

                            <input
                                type="text"
                                className={`extra-input ${isMarathi ? "shivaji-font" : ""}`}
                                name="ledgerName"
                                value={data.ledgerName || ""}
                                disabled
                            />

                            {/* Modal Table */}
                            {showModal && (
                                <div className="ledger-modal">
                                    <div className="ledger-modal-content">

                                        {/* 🔹 HEADER */}
                                        <div className="ledger-modal-header">
                                            <h3 className={isMarathi ? "shivaji-font" : ""}>
                                                {t("searchgl")}
                                            </h3>
                                        </div>

                                        {/* 🔹 SEARCH */}
                                        <input
                                            ref={searchInputRef}
                                            type="text"
                                            placeholder={t("search")}
                                            value={searchText}
                                            onChange={handleSearchChange}
                                            className="ledger-search-box"
                                        />

                                        {/* 🔹 SCROLLABLE TABLE */}
                                        <div className="ledger-table-wrapper">
                                            <table className="ledger-table">
                                                <thead>
                                                    <tr>
                                                        <th>GL Code</th>
                                                        <th>Short Code</th>
                                                        <th>Ledger Name</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredLedgers.map((ledger) => (
                                                        <tr
                                                            key={ledger.glcode}
                                                            onClick={() => handleLedgerSelect(ledger)}
                                                        >
                                                            <td>{ledger.glcode}</td>
                                                            <td>{ledger.shortcode}</td>
                                                            <td className={isMarathi ? "shivaji-font" : ""}>
                                                                {ledger.glname}
                                                            </td>
                                                        </tr>
                                                    ))}

                                                    {filteredLedgers.length === 0 && (
                                                        <tr>
                                                            <td colSpan={3} style={{ textAlign: "center" }}>
                                                                {t("noRecordFound")}
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* 🔹 FOOTER */}
                                        <div className="ledger-modal-footer">
                                            <button
                                                className="ledger-modal-close"
                                                onClick={() => setShowModal(false)}
                                            >
                                                {t("close")}
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            )}

                        </div>
                    </div>


                    {/* Row 1.1: Pratinidhi Kramank - Conditionally displayed */}
                    {showAgentFields && (
                        <div className="form-row">
                            <label className={isMarathi ? "shivaji-font" : ""}>
                                {t("agentCode")}
                            </label>

                            <input
                                type="text"
                                value={searchCode}
                                onChange={handleSelectByCode}
                                list="agent-codes"

                            />
                            <datalist id="agent-codes" >
                                {filteredAgents.map((a) => (
                                    <option key={a.agentCode} value={a.agentCode} className={isMarathi ? "shivaji-font" : ""}>
                                        {a.agentName}
                                    </option>
                                ))}
                            </datalist>
                        </div>
                    )}

                    {/* Row 2: Khate Kramank */}
                    <div className="form-row">
                        <label className={isMarathi ? "shivaji-font" : ""}>
                            {t("khateKramank")}
                        </label>
                        <input
                            type="text"
                            name="accountNumber"
                            value={data.accountNumber}
                            onChange={handleChange}
                            disabled
                        />
                    </div>

                    {/* Row 2.1: Agent Name - Conditionally displayed */}
                    {showAgentFields && (
                        <div className="form-row">
                            <label >
                                Agent Name
                            </label>

                            <input
                                type="text"
                                value={searchName}
                                onChange={handleSelectByName}
                                list="agent-names"
                                className={isMarathi ? "shivaji-font" : ""}
                            />
                            <datalist id="agent-names" >
                                {filteredAgents.map((a) => (
                                    <option key={a.agentName} className={isMarathi ? "shivaji-font" : ""} value={a.agentName}>
                                        {a.agentCode}
                                    </option>
                                ))}
                            </datalist>
                        </div>
                    )}

                    {/* Row 3: Grahak Kramank + Grahakachi Mahiti */}
                    <div className="form-row">
                        <label className={isMarathi ? "shivaji-font" : ""}>
                            {t("grahakKramank")}
                        </label>

                        <div className="input-with-button">
                            <input
                                type="text"
                                name="customerNumber"
                                value={data.customerNumber || ""}
                                // readOnly
                                // onClick={() => setShowCustomerPopup(true)}
                                onChange={handleCustomerNumberChange}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault(); // prevent form submission
                                        setShowCustomerPopup(true);
                                        // setShowCustomerModal(true); // open modal
                                    }
                                }}
                            />

                            <input
                                type="text"
                                className={`extra-input ${isMarathi ? "shivaji-font" : ""}`}
                                value={data.customerName || ""}
                                disabled
                            />

                            {/* English Name separated label */}
                            {showAgentFields && (<div className="input-with-label">
                                <label >
                                    English Name :
                                </label>
                                <input
                                    type="text"
                                    name="englishName"
                                    value={data.englishName}
                                    onChange={handleChange}
                                    className="english-name-input"
                                    disabled={!showAgentFields}
                                />
                            </div>)}
                        </div>

                        {showCustomerPopup && (
                            <CustomerSearchModal
                                onClose={() => setShowCustomerPopup(false)}
                                onSelect={(customer) => {
                                    onChange({
                                        customerNumber: customer.customerId,
                                        customerName: `${customer.firstName} ${customer.middleName || ""} ${customer.lastName}`
                                        // memberNo: customer
                                    });
                                }}
                            />
                        )}
                    </div>



                    {/* Row 4: Sanchalak Kramank + English Name */}
                    <div className="form-row">
                        <label className={isMarathi ? "shivaji-font" : ""}>
                            {t("sanchalakKramank")}
                        </label>
                        <div className="split-row three-items">
                            <input
                                type="text"
                                className="extra-dropdown"
                                value={data.directorCode || ""}
                                disabled
                            />
                            <select
                                name="directorNo"
                                value={data.directorNo || ""}
                                onChange={(e) => {
                                    const selectedName = e.target.value;
                                    const director = requiredDetails.directors.find(
                                        (d) => d.directorName === selectedName
                                    );
                                    if (director) {
                                        onChange({
                                            directorNo: director.directorName,
                                            directorCode: director.directorCode
                                        });
                                    } else {
                                        onChange({ directorNo: "", directorCode: "" });
                                    }
                                }}
                                className={`director-select ${isMarathi ? "shivaji-font" : ""}`}
                            >
                                <option value="">{t("select")}</option>
                                {requiredDetails.directors.map((d) => (
                                    <option
                                        key={d.directorCode}
                                        value={d.directorName}
                                        className={isMarathi ? "shivaji-font" : ""}
                                    >
                                        {d.directorName}
                                    </option>
                                ))}
                            </select>


                        </div>
                    </div>

                    {/* Row 5: Sabhasad Prakar */}
                    <div className="form-row">
                        <label className={isMarathi ? "shivaji-font" : ""}>
                            {t("sabhasadNumber")}
                        </label>

                        {/* <div className="input-group"> */}
                        <div className="form-row">
                            {/* Share No (click opens table) */}
                            <input
                                type="text"
                                name="memberNo"
                                value={data.memberNo || ""}
                                disabled
                            />
                        </div>
                    </div>

                    {/* Row 7: Prakar */}
                    <div className="form-row">
                        <label className={isMarathi ? "shivaji-font" : ""}>
                            {t("prakar")}
                        </label>
                        <select
                            name="depositType"
                            value={data.depositType}
                            onChange={handleChange}
                        >
                            <option value="">{t("select")}</option>
                            <option value="General">General</option>
                            <option value="Staff">Staff</option>
                            <option value="Senior_Citizen">Senior Citizen</option>
                            <option value="Society">Society</option>
                            <option value="Special_Offer">Special Offer</option>
                        </select>
                    </div>

                    {/* Row 8: Samayik Khate */}
                    <div className="form-row">
                        <label className={isMarathi ? "shivaji-font" : ""}>
                            {t("samayikKhate")}
                        </label>
                        <select
                            name="jointAccount"
                            value={data.jointAccount}
                            onChange={handleJointAccountChange}
                        >
                            <option value="">{t("select")}</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                        </select>
                        {data.jointAccount === "Yes" && (<button type="button" className="btn-action" onClick={() => setShowCustomerModal(true)}>Joint Acc. </button>)}
                    </div>
                </div>
            </div>

            {/* Customer Table */}
            <div className="table-section">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th className={isMarathi ? "shivaji-font" : ""}>
                                {t("grahakKramank")}
                            </th>
                            <th className={isMarathi ? "shivaji-font" : ""}>
                                {t("customerName")}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {tableCustomers.length === 0 && (
                            <tr>
                                <td colSpan={2} style={{ textAlign: "center", fontStyle: "italic" }}>
                                    No customers selected
                                </td>
                            </tr>
                        )}
                        {tableCustomers.map((c) => (
                            <tr key={c.customerId}>
                                <td>{c.customerId}</td>
                                <td className={isMarathi ? "shivaji-font" : ""}>
                                    {c.firstName} {c.lastName}
                                </td>
                            </tr>
                        ))}

                    </tbody>
                </table>
            </div>
            {/* Customer Search Modal */}
            {showCustomerModal && (
                <CustomerSearchModal
                    onClose={() => setShowCustomerModal(false)}
                    onSelect={(customer) => {
                        handleCustomerSelect(customer);
                        setShowCustomerModal(false); // close modal after selection
                    }}
                />
            )}
        </div>
    );
};

export default GeneralTab;