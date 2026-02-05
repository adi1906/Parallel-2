import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "../../ComponentCss/LoanMaster.css";

// Import Tab Components
import GeneralTab from "./GeneralTab";
import GoldInfoTab from "./GoldInfoTab";
import DepositInfoTab from "./DepositInfoTab";
import FinancialInfoTab from "./FinancialInfoTab";
import OtherInfoTab from "./OtherInfoTab";
import GuarantorInfoTab from "./GuarantorInfoTab";
import InsuranceInfoTab from "./InsuranceInfoTab";
import SecurityTab from "./SecurityTab";

const LoanMaster = () => {
    const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";

    const [activeTab, setActiveTab] = useState(0);
    const [message, setMessage] = useState("");
    const [isLedgerModalOpen, setIsLedgerModalOpen] = useState(false);
    const [isCoBorrowerModalOpen, setIsCoBorrowerModalOpen] = useState(false);
    const [requiredDetails, setRequiredDetails] = useState({
        gldetails: [],
        agents: [],
        directors: []
    });
    // Form data state
    const [formData, setFormData] = useState({
        ledgerNo: "",
        accountNumber: "",
        customerNumber: "",
        customerName: "",
        directorNo: "",
        memberType: "",
        memberNo: "",
        loanType: "",
        coBorrower: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleLedgerSelect = (ledger) => {
        setFormData({
            ...formData,
            ledgerNo: ledger.ledgerName,
            accountNumber: "" // Dummy auto-fetch logic as requested
        });
        setIsLedgerModalOpen(false);
    };

    const handleSubmit = async () => {
        setMessage(t("saveSuccess"));
    };

    const handleSearch = async () => {
        setMessage("Searching...");
    };

    const handleNew = () => {
        setFormData({
            ledgerNo: "",
            accountNumber: "",
            customerNumber: "",
            customerName: "",
            directorNo: "",
            memberType: "",
            memberNo: "",
            loanType: "",
            coBorrower: ""
        });
        setMessage("");
    };

    const tabs = [
        { id: 0, label: t("generalTab") }, // General
        { id: 1, label: t("goldInfoTab") }, // Sonayachi Mahiti
        { id: 2, label: t("depositInfoTab") }, // Thevichi Mahiti
        { id: 3, label: t("financialInfoTab") }, // Arthik Mahiti
        { id: 4, label: t("otherInfoTab") }, // Itar Mahiti
        { id: 5, label: t("guarantorInfoTab") }, // Jamindar
        { id: 6, label: t("insuranceInfoTab") }, // Vima
        { id: 7, label: t("securityTab") } // Security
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

    return (
        <div className="loan-master-container">
            <div className="loan-master-header">
                <h2 className={isMarathi ? "shivaji-font" : ""}>{t("loanMaster")}</h2>
            </div>

            {message && (
                <div className={`message ${message.includes("success") || message.includes("यशस्वी") ? "success" : "error"}`}>
                    {message}
                </div>
            )}

            <div className="loan-tabs-wrapper">
                {/* Tab Navigation */}
                <div className="tab-navigation">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`tab-button ${activeTab === tab.id ? "active" : ""} ${isMarathi ? "shivaji-font" : ""}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="tab-content">
                    {activeTab === 0 && (
                        <GeneralTab
                            formData={formData}
                            handleChange={handleChange}
                            t={t}
                            isMarathi={isMarathi}
                            isLedgerModalOpen={isLedgerModalOpen}
                            setIsLedgerModalOpen={setIsLedgerModalOpen}
                            onLedgerSelect={handleLedgerSelect}
                            isCoBorrowerModalOpen={isCoBorrowerModalOpen}
                            setIsCoBorrowerModalOpen={setIsCoBorrowerModalOpen}
                            requiredDetails={requiredDetails}
                        />
                    )}
                    {activeTab === 1 && <GoldInfoTab t={t} handleNew={handleNew} />}
                    {activeTab === 2 && <DepositInfoTab t={t} />}
                    {activeTab === 3 && <FinancialInfoTab t={t} />}
                    {activeTab === 4 && <OtherInfoTab t={t} />}
                    {activeTab === 5 && <GuarantorInfoTab t={t} />}
                    {activeTab === 6 && <InsuranceInfoTab t={t} />}
                    {activeTab === 7 && <SecurityTab t={t} />}
                </div>

                {/* Bottom Actions Footer */}
                <div className="form-footer">
                    {/* Left Side Buttons */}
                    <div className="footer-left">
                        {/* Buttons removed as per request */}
                    </div>

                    {/* Right Side Buttons (Main Actions) */}
                    <div className="button-group">
                        <button type="button" onClick={handleNew} className="btn-action">
                            {t("newBtn")}
                        </button>
                        <button type="button" onClick={handleSearch} className="btn-action">
                            {t("shodhBtn")}
                        </button>
                        <button type="button" onClick={handleSubmit} className="btn-action">
                            {t("changeBtn")}
                        </button>
                        <button type="button" className="btn-action">
                            {t("exitBtn")}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoanMaster;
