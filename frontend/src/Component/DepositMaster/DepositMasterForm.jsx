// import { useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import GeneralTab from "./GeneralTab";
// import PersonalInfoTab from "./PersonalInfoTab";
// import FinancialInfoTab from "./FinancialInfoTab";
// import DepositTab from "./DepositTab";
// import SavingsCurrentTab from "./SavingsCurrentTab";
// import "../../ComponentCss/DepositMasterForm.css";

// const initialFormData = {
//     // General Tab
//     ledgerNo: "",
//     accountNumber: "",
//     customerNumber: "",
//     directorNo: "",
//     englishName: "",
//     memberType: "",
//     memberNo: "",
//     depositType: "",
//     jointAccount: "",

//     // Personal Info Tab
//     address: "",
//     city: "",
//     phone: "",
//     specialInstruction: "",
//     nomineeName: "",
//     introducerName: "",
//     introducerAddress: "",
//     introducerCity: "",
//     checkBook: "",
//     form15H: "",
//     smsService: "",

//     // Financial Info Tab
//     openingDate: "",
//     ageOnDate: "",
//     termMonths: "",
//     termDays: "",
//     maturityDate: "",
//     interestPeriodMonths: "",
//     depositAmount: "",
//     interestRate: "",
//     maturityAmount: "",
//     reinvestment: "",
//     withInterest: "",
//     interestLedgerNo: "",
//     interestLedgerName: "",
//     interestAccountNo: "",
//     interestAccountName: "",
//     includeInRecovery: "",

//     // Thev Tab
//     depositReceiptNo: "",
//     deductInterest: "",
//     isPrinted: "",

//     // Savings/Current Tab
//     savingsOpeningDate: "",
//     savingsAmount: "",
//     savingsInterestRate: "",
//     isTemporaryLoan: "",
//     tempLoanLimit: "",
//     tempLoanInterestRate: "",
//     tempLoanEndDate: "",
//     isRecovery: ""
// };

// const DepositMasterForm = () => {
//     const { i18n, t } = useTranslation();
//     const isMarathi = i18n.language === "mr";
//     const navigate = useNavigate();
//     const firstFieldRef = useRef(null);

//     const [activeTab, setActiveTab] = useState(0);
//     const [message, setMessage] = useState("");
//     const [formData, setFormData] = useState(initialFormData);
//     const [formEnabled, setFormEnabled] = useState(false);
//     const [selectedDepositId, setSelectedDepositId] = useState(null);
//     const [showSearch, setShowSearch] = useState(false);

//     const showSubmitBar = formEnabled && !selectedDepositId;

//     const updateSection = (updates) => {
//         setFormData(prev => ({ ...prev, ...updates }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (!formEnabled) return;

//         try {
//             const response = await fetch('http://localhost:8181/deposits/v1/create', {
//                 method: "POST",
//                 credentials: "include",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(formData)
//             });

//             if (!response.ok) {
//                 throw new Error("Deposit creation failed");
//             }

//             const result = await response.json();
//             console.log("Deposit created:", result);
//             setMessage(t("saveSuccess"));
//             alert("Deposit created successfully ✅");
            
//             setFormEnabled(false);
//             setFormData(initialFormData);
//             setActiveTab(0);
//         } catch (error) {
//             console.error("Submit error:", error);
//             setMessage("Error: " + error.message);
//             alert("Unable to create deposit");
//         }
//     };

//     const handleNew = (e) => {
//         e.preventDefault();
//         e.stopPropagation();
//         setFormData(initialFormData);
//         setFormEnabled(true);
//         setSelectedDepositId(null);
//         setMessage("");
//         setActiveTab(0);
        
//         setTimeout(() => {
//             firstFieldRef.current?.focus();
//         }, 0);
//     };

//     const handleSearch = () => {
//         setShowSearch(true);
//     };

//     const handleUpdate = async () => {
//         if (!selectedDepositId) {
//             alert("No deposit selected for update");
//             return;
//         }

//         try {
//             const response = await fetch(
//                 `http://localhost:8181/deposits/v1/update/${selectedDepositId}`,
//                 {
//                     method: "PATCH",
//                     credentials: "include",
//                     headers: { "Content-Type": "application/json" },
//                     body: JSON.stringify(formData)
//                 }
//             );

//             if (!response.ok) {
//                 throw new Error("Update failed");
//             }

//             setMessage(t("updateSuccess"));
//             alert("Deposit updated successfully ✅");
            
//             setFormEnabled(false);
//             setFormData(initialFormData);
//             setSelectedDepositId(null);
//         } catch (error) {
//             console.error("Update error:", error);
//             alert("Unable to update deposit");
//         }
//     };

//     const handleCancel = () => {
//         setFormEnabled(false);
//         setFormData(initialFormData);
//         setSelectedDepositId(null);
//         setMessage("");
//     };

//     const handleExit = () => {
//         setFormEnabled(false);
//         navigate("/navbar");
//     };

//     const tabs = [
//         { id: 0, label: t("generalTab") },
//         { id: 1, label: t("personalInfoTab") },
//         { id: 2, label: t("financialInfoTab") },
//         { id: 3, label: t("depositTab") },
//         { id: 4, label: t("savingsCurrentTab") }
//     ];

//  return (
//     <div className="deposit-master-container">
//       {/* Message */}
//       {message && (
//         <div className={`message ${message.includes("success") || message.includes("यशस्वी") ? "success" : "error"}`}>
//           {message}
//         </div>
//       )}

//       {/* Form wrapper */}
//       <div className="deposit-form-wrapper">
//         {showSearch ? (
//           <div style={{ margin: 10 }}>
//             <p>Search Component Here</p>
//             <button onClick={() => setShowSearch(false)}>{t("close")}</button>
//           </div>
//         ) : (
//           <>
//             {/* Tab Navigation: always clickable */}
//             <div className="tab-navigation">
//               {tabs.map((tab) => (
//                 <button
//                   key={tab.id}
//                   type="button"
//                   className={`tab-button ${activeTab === tab.id ? "active" : ""} ${isMarathi ? "shivaji-font" : ""}`}
//                   onClick={() => setActiveTab(tab.id)}
//                 >
//                   {tab.label}
//                 </button>
//               ))}
//             </div>

//             {/* Form fields */}
//             <form
//               id="deposit-form"
//               className="deposit-form"
//               onSubmit={handleSubmit}
//               noValidate
//               autoComplete="off"
//             >
//               <fieldset disabled={!formEnabled}>
//                 <div className="tab-content">
//                   {activeTab === 0 && <GeneralTab data={formData} onChange={updateSection} firstFieldRef={firstFieldRef} />}
//                   {activeTab === 1 && <PersonalInfoTab data={formData} onChange={updateSection} />}
//                   {activeTab === 2 && <FinancialInfoTab data={formData} onChange={updateSection} />}
//                   {activeTab === 3 && <DepositTab data={formData} onChange={updateSection} />}
//                   {activeTab === 4 && <SavingsCurrentTab data={formData} onChange={updateSection} />}
//                 </div>
//               </fieldset>
//             </form>
//           </>
//         )}
//       </div>

//       {/* Fixed Footer Buttons */}
//       {!showSearch && (
//         <div className="form-footer fixed-footer">
//           {!showSubmitBar ? (
//             <>
//               <div className="footer-left">
//                 <button type="button" className="btn-secondary" onClick={() => window.open('/customer-master', '_blank')}>
//                   {t("customerMaster")}
//                 </button>
//                 <button type="button" className="btn-secondary">{t("renewAccount")}</button>
//               </div>

//               <div className="button-group">
//                 <button type="button" onClick={handleNew} className="btn-action">{t("new")}</button>
//                 <button type="button" onClick={handleSearch} className="btn-action">{t("search")}</button>
//                 <button type="button" onClick={handleUpdate} className="btn-action" disabled={!selectedDepositId}>{t("update")}</button>
//                 <button type="button" onClick={handleExit} className="btn-action">{t("close")}</button>
//               </div>
//             </>
//           ) : (
//             <div className="button-group">
//               <button type="submit" form="deposit-form" className="btn-action">{t("submit")}</button>
//               <button type="button" className="btn-action" onClick={handleCancel}>{t("cancel")}</button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default DepositMasterForm;

//========== updated for css =========================

import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import GeneralTab from "./GeneralTab";
import PersonalInfoTab from "./PersonalInfoTab";
import FinancialInfoTab from "./FinancialInfoTab";
import DepositTab from "./DepositTab";
import SavingsCurrentTab from "./SavingsCurrentTab";
import "../../ComponentCss/DepositMasterForm.css";

const initialFormData = {
    // General Tab
    ledgerNo: "",
    agentCode: "",
    agentName: "",
    accountNumber: "",
    customerNumber: "",
    directorNo: "",
    englishName: "",
    memberType: "",
    memberNo: "",
    depositType: "",
    jointAccount: "",

    // Personal Info Tab
    address: "",
    city: "",
    phone: "",
    specialInstruction: "",
    nomineeName: "",
    introducerName: "",
    introducerAddress: "",
    introducerCity: "",
    checkBook: "",
    form15H: "",
    smsService: "",

    // Financial Info Tab
    openingDate: "",
    ageOnDate: "",
    termMonths: "",
    termDays: "",
    maturityDate: "",
    interestPeriodMonths: "",
    depositAmount: "",
    interestRate: "",
    maturityAmount: "",
    reinvestment: "",
    withInterest: "",
    interestLedgerNo: "",
    interestLedgerName: "",
    interestAccountNo: "",
    interestAccountName: "",
    includeInRecovery: "",

    // Thev Tab
    depositReceiptNo: "",
    deductInterest: "",
    isPrinted: "N",

    // Savings/Current Tab
    savingsOpeningDate: "",
    savingsAmount: "",
    savingsInterestRate: "",
    isTemporaryLoan: "",
    tempLoanLimit: "",
    tempLoanInterestRate: "",
    tempLoanEndDate: "",
    isRecovery: ""
};

const DepositMasterForm = () => {
    const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";
    const navigate = useNavigate();
    const firstFieldRef = useRef(null);

    const [activeTab, setActiveTab] = useState(0);
    const [message, setMessage] = useState("");
    const [formData, setFormData] = useState(initialFormData);
    const [formEnabled, setFormEnabled] = useState(false);
    const [selectedDepositId, setSelectedDepositId] = useState(null);
    const [showSearch, setShowSearch] = useState(false);

    const showSubmitBar = formEnabled && !selectedDepositId;

    const updateSection = (updates) => {
        setFormData(prev => {
            const newData = { ...prev, ...updates };
            
            // If ledger number changes and is not 230080, clear agent fields
            if (updates.ledgerNo !== undefined && updates.ledgerNo !== "230080") {
                newData.agentCode = "";
                newData.agentName = "";
            }
            
            return newData;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formEnabled) return;

        try {
            const response = await fetch('http://localhost:8181/deposits/v1/create', {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error("Deposit creation failed");
            }

            const result = await response.json();
            console.log("Deposit created:", result);
            setMessage(t("saveSuccess"));
            alert("Deposit created successfully ✅");
            
            setFormEnabled(false);
            setFormData(initialFormData);
            setActiveTab(0);
        } catch (error) {
            console.error("Submit error:", error);
            setMessage("Error: " + error.message);
            alert("Unable to create deposit");
        }
    };

    const handleNew = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setFormData(initialFormData);
        setFormEnabled(true);
        setSelectedDepositId(null);
        setMessage("");
        setActiveTab(0);
        
        setTimeout(() => {
            firstFieldRef.current?.focus();
        }, 0);
    };

    const handleSearch = () => {
        setShowSearch(true);
    };

    const handleUpdate = async () => {
        if (!selectedDepositId) {
            alert("No deposit selected for update");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8181/deposits/v1/update/${selectedDepositId}`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                }
            );

            if (!response.ok) {
                throw new Error("Update failed");
            }

            setMessage(t("updateSuccess"));
            alert("Deposit updated successfully ✅");
            
            setFormEnabled(false);
            setFormData(initialFormData);
            setSelectedDepositId(null);
        } catch (error) {
            console.error("Update error:", error);
            alert("Unable to update deposit");
        }
    };

    const handleCancel = () => {
        setFormEnabled(false);
        setFormData(initialFormData);
        setSelectedDepositId(null);
        setMessage("");
    };

    const handleExit = () => {
        setFormEnabled(false);
        navigate("/navbar");
    };

    const tabs = [
        { id: 0, label: t("generalTab") },
        { id: 1, label: t("personalInfoTab") },
        { id: 2, label: t("financialInfoTab") },
        { id: 3, label: t("depositTab") },
        { id: 4, label: t("savingsCurrentTab") }
    ];

    return (
        <div className="deposit-master-container">
            {/* Message */}
            {message && (
                <div className={`message ${message.includes("success") || message.includes("यशस्वी") ? "success" : "error"}`}>
                    {message}
                </div>
            )}

            {/* Form wrapper */}
            <div className="deposit-form-wrapper">
                {showSearch ? (
                    <div style={{ margin: 10 }}>
                        <p>Search Component Here</p>
                        <button onClick={() => setShowSearch(false)}>{t("close")}</button>
                    </div>
                ) : (
                    <>
                        {/* Tab Navigation: always clickable */}
                        <div className="tab-navigation">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    className={`tab-button ${activeTab === tab.id ? "active" : ""} ${isMarathi ? "shivaji-font" : ""}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Form fields */}
                        <form
                            id="deposit-form"
                            className="deposit-form"
                            onSubmit={handleSubmit}
                            noValidate
                            autoComplete="off"
                        >
                            <fieldset disabled={!formEnabled}>
                                <div className="tab-content">
                                    {activeTab === 0 && <GeneralTab data={formData} onChange={updateSection} firstFieldRef={firstFieldRef} />}
                                    {activeTab === 1 && <PersonalInfoTab data={formData} onChange={updateSection} />}
                                    {activeTab === 2 && <FinancialInfoTab data={formData} onChange={updateSection} />}
                                    {activeTab === 3 && <DepositTab data={formData} onChange={updateSection} />}
                                    {activeTab === 4 && <SavingsCurrentTab data={formData} onChange={updateSection} />}
                                </div>
                            </fieldset>
                        </form>
                    </>
                )}
            </div>

            {/* Fixed Footer Buttons */}
            {!showSearch && (
                <div className="form-footer fixed-footer">
                    {!showSubmitBar ? (
                        <>
                            {/* <div className="footer-left">
                                <button type="button" className="btn-secondary" onClick={() => window.open('/customer-master', '_blank')}>
                                    {t("customerMaster")}
                                </button>
                                <button type="button" className="btn-secondary">{t("renewAccount")}</button>
                            </div> */}

                            <div className="button-group">
                                <button type="button" onClick={handleNew} className="btn-action">{t("new")}</button>
                                <button type="button" onClick={handleSearch} className="btn-action">{t("search")}</button>
                                <button type="button" onClick={handleUpdate} className="btn-action" disabled={!selectedDepositId}>{t("update")}</button>
                                <button type="button" onClick={handleExit} className="btn-action">{t("close")}</button>
                            </div>
                        </>
                    ) : (
                        <div className="button-group">
                            <button type="submit" form="deposit-form" className="btn-action">{t("submit")}</button>
                            <button type="button" className="btn-action" onClick={handleCancel}>{t("cancel")}</button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DepositMasterForm;