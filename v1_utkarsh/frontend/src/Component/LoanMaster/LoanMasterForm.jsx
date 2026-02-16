import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import GeneralTab from "./GeneralTab";
import GoldInfoTab from "./GoldInfoTab";
import DepositInfoTab from "./DepositInfoTab";
import FinancialInfoTab from "./FinancialInfoTab";
import OtherInfoTab from "./OtherInfoTab";
import GuarantorInfoTab from "./GuarantorInfoTab";
import InsuranceInfoTab from "./InsuranceInfoTab";
import SecurityTab from "./SecurityTab";
import "../../ComponentCss/LoanMaster.css";

const initialFormData = {
    // General Tab
    ledgerNo: "",
    accountNumber: "",
    customerNumber: "",
    customerName: "",
    directorNo: "",
    directorName: "",
    memberType: "",
    memberNo: "",
    loanType: "",
    coBorrower: "",
    ledgerType: "",

    // Gold Information Tab
    goldItems: [],

    // Deposit Information Tab
    depositDetails: "",

    // Financial Information Tab
    sanctionedAmount: "0.00",
    termMonths: "",
    termDays: "",
    startDate: "",
    installmentPeriod: "1",
    moratoriumMonths: "0",
    moratoriumDays: "",
    firstInstallmentDate: "",
    endDate: "",
    loanInterestRate: "0.00",
    receiptNo: "",
    installmentAmount: "",
    includeInRecovery: "",
    calculateInterest: "Y",
    sms: "",

    // Other Information Tab
    remarks: "",
    specialInstructions: "",
    depositLedgerName: "",
    depositLedgerNo: "",
    // depositAccount:"",
    // depositAccountName:"",
    // Guarantor Information Tab
    guarantors: [],

    // Insurance Information Tab
    insuranceDetails: {},

    // Security Tab
    securityDetails: {}
};

const LoanMasterForm = () => {

    const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";
    const navigate = useNavigate();
    const firstFieldRef = useRef(null);
    const [activeTab, setActiveTab] = useState(0);
    const [message, setMessage] = useState("");
    const [formData, setFormData] = useState(initialFormData);
    const [formEnabled, setFormEnabled] = useState(false);
    const [selectedLoanId, setSelectedLoanId] = useState(null);
    const [showSearch, setShowSearch] = useState(false);
    const [isLedgerModalOpen, setIsLedgerModalOpen] = useState(false);
    const [isCoBorrowerModalOpen, setIsCoBorrowerModalOpen] = useState(false);
    const [requiredDetails, setRequiredDetails] = useState({
        gldetails: [],
        agents: [],
        directors: []
    });
    const showSubmitBar = formEnabled && !selectedLoanId;
    const [isCustomerSearchModalOpen, setIsCustomerSearchModalOpen] = useState(false);
    const updateSection = (updates) => {
        setFormData(prev => ({ ...prev, ...updates }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // TODO: Add validation

        setMessage("");

        const payload = {
            bankId: localStorage.getItem("bankId"),
            branchId: localStorage.getItem("branchId"),
            ...formData
        };

        try {
            const res = await fetch("http://localhost:8181/loan/v1/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const result = await res.json();

            if (!res.ok) {
                alert(result.message || "Loan creation failed");
                return;
            }

            alert(result.message || "Loan created successfully");
            handleCancel();

        } catch (err) {
            alert("Server error. Please try again.");
        }
    };

    const handleNew = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setFormData(initialFormData);
        setFormEnabled(true);
        setSelectedLoanId(null);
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
        if (!selectedLoanId) {
            alert("No loan selected for update");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8181/loan/v1/update/${selectedLoanId}`,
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
            alert("Loan updated successfully ✅");

            setFormEnabled(false);
            setFormData(initialFormData);
            setSelectedLoanId(null);
        } catch (error) {
            console.error("Update error:", error);
            alert("Unable to update loan");
        }
    };

    const handleCancel = () => {
        setFormEnabled(false);
        setFormData(initialFormData);
        setSelectedLoanId(null);
        setMessage("");
    };

    const handleExit = () => {
        setFormEnabled(false);
        navigate("/navbar");
    };

    const handleLedgerSelect = (ledger) => {
        setFormData({
            ...formData,
            ledgerNo: ledger.glcode,
            ledgerType: ledger.glname
        });
        setIsLedgerModalOpen(false);
    };

    const handleCustomerSelect = (customer) => {
        const fullName = [
            customer.firstName,
            customer.middleName,
            customer.lastName
        ]
            .filter(Boolean)   // removes undefined / empty values
            .join(" ");

        setFormData({
            ...formData,
            customerName: fullName,
            customerNumber: customer.customerId
        });

        setIsCustomerSearchModalOpen(false);
        console.log(customer);
    };

    const tabs = [
        { id: 0, label: t("generalTab") },
        { id: 1, label: t("goldInfoTab") },
        { id: 2, label: t("depositInfoTab") },
        { id: 3, label: t("financialInfoTab") },
        { id: 4, label: t("otherInfoTab") },
        { id: 5, label: t("guarantorInfoTab") },
        { id: 6, label: t("insuranceInfoTab") },
        { id: 7, label: t("securityTab") }
    ];

    useEffect(() => {
        const fetchAllDetails = async () => {
            try {
                const response = await fetch(
                    `http://localhost:8181/reqdetails/v1/alldetails?glcode=${14}`
                );
                const data = await response.json(); // parse JSON
                setRequiredDetails(data);
            } catch (error) {
                console.error("Failed to fetch deposit details", error);
            }
        };

        fetchAllDetails();
    }, []);

    useEffect(() => {
        if (formData.ledgerNo) {
            fetchAccountNumber();
        }

    }, [formData.ledgerNo])
    const fetchAccountNumber = async () => {
        try {
            const response = await fetch(`http://localhost:8181/reqdetails/v1/accountnumber?bankId=${localStorage.getItem("bankCode")}&branchId=${localStorage.getItem("branchId")}&glCode=${formData.ledgerNo}`);
            if (!response.ok) {
                throw new Error("Failed to fetch account number");
            }

            const accountNumber = await response.text(); // backend returns String

            setFormData(prev => ({
                ...prev,
                accountNumber: accountNumber
            }));

        } catch (error) {
            console.error("Error fetching account number:", error);
        }
    }

    useEffect(() => {
        if (formData.customerNumber) {
            fetchMemberNumber();
        }
    }, [formData.customerNumber])
    const fetchMemberNumber = async () => {
        try {
            if (!formData.customerNumber) return;

            const response = await fetch(
                `http://localhost:8181/reqdetails/v1/share?customerId=${formData.customerNumber}`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch member number");
            }

            // 🔴 BACKEND RETURNS STRING, NOT JSON
            const memberno = await response.text();

            setFormData(prev => ({
                ...prev,
                memberNo: memberno
            }));

        } catch (err) {
            console.error("Error fetching member number:", err);
        }
    };
    return (
        <div className="loan-master-container">
            <div className="loan-master-header">
                <h2 className={isMarathi ? "shivaji-font" : ""}>{t("loanAccount")}</h2>
            </div>

            {message && (
                <div className={`message ${message.includes("success") || message.includes("यशस्वी") ? "success" : "error"}`}>
                    {message}
                </div>
            )}

            <div className="loan-form-wrapper">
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
                            id="loan-form"
                            className="loan-form"
                            onSubmit={handleSubmit}
                            noValidate
                            autoComplete="off"
                        >
                            <fieldset disabled={!formEnabled} style={{ border: 'none', margin: 0, padding: 0 }}>
                                <div className="tab-content">
                                    {activeTab === 0 && (
                                        <GeneralTab
                                            data={formData}
                                            onChange={updateSection}
                                            firstFieldRef={firstFieldRef}
                                            t={t}
                                            isMarathi={isMarathi}
                                            isLedgerModalOpen={isLedgerModalOpen}
                                            setIsLedgerModalOpen={setIsLedgerModalOpen}
                                            onLedgerSelect={handleLedgerSelect}
                                            isCoBorrowerModalOpen={isCoBorrowerModalOpen}
                                            setIsCoBorrowerModalOpen={setIsCoBorrowerModalOpen}
                                            formEnabled={formEnabled}
                                            requiredDetails={requiredDetails}
                                            isCustomerSearchModalOpen={isCustomerSearchModalOpen}
                                            setIsCustomerSearchModalOpen={setIsCustomerSearchModalOpen}
                                            onCustomerSelect={handleCustomerSelect}
                                        />
                                    )}
                                    {activeTab === 1 && <GoldInfoTab data={formData} onChange={updateSection} t={t} />}
                                    {activeTab === 2 && <DepositInfoTab data={formData} onChange={updateSection} t={t} />}
                                    {activeTab === 3 && <FinancialInfoTab data={formData} onChange={updateSection} t={t} />}
                                    {activeTab === 4 && <OtherInfoTab data={formData} onChange={updateSection} t={t} isLedgerModalOpen={isLedgerModalOpen}
                                        setIsLedgerModalOpen={setIsLedgerModalOpen}
                                        onLedgerSelect={handleLedgerSelect} isMarathi={isMarathi} />}
                                    {activeTab === 5 && <GuarantorInfoTab data={formData} onChange={updateSection} t={t} />}
                                    {activeTab === 6 && <InsuranceInfoTab data={formData} onChange={updateSection} t={t} />}
                                    {activeTab === 7 && <SecurityTab data={formData} onChange={updateSection} t={t} />}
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
                        <div className="button-group">
                            <button type="button" onClick={handleNew} className="btn-action">{t("new")}</button>
                            <button type="button" onClick={handleSearch} className="btn-action">{t("search")}</button>
                            <button type="button" onClick={handleUpdate} className="btn-action" disabled={!selectedLoanId}>{t("update")}</button>
                            <button type="button" onClick={handleExit} className="btn-action btn-close">{t("close")}</button>
                        </div>
                    ) : (
                        <div className="button-group">
                            <button type="submit" form="loan-form" className="btn-action">{t("submit")}</button>
                            <button type="button" className="btn-action btn-close" onClick={handleCancel}>{t("cancel")}</button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default LoanMasterForm;
