import React from 'react';

const LoanMasterForm = ({ t, isMarathi, formData, handleChange, setIsLedgerModalOpen, setIsCoBorrowerModalOpen }) => {
    return (
        <>
            {/* Row 1: Khatavni Kramank (Ledger No) */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    <span className="label-inline">
                        {t("khatavniKramank")} <span className="required-asterisk">*</span>
                    </span>
                </label>
                <input
                    type="text"
                    name="ledgerNo"
                    value={formData.ledgerNo}
                    readOnly
                    placeholder={t("select")}
                    onClick={() => setIsLedgerModalOpen(true)}
                    className="form-control"
                    style={{ cursor: 'pointer', backgroundColor: 'white' }}
                />
            </div>

            {/* Row 2: Khate Kramank (Account No) */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    <span className="label-inline">
                        {t("khateKramank")} <span className="required-asterisk">*</span>
                    </span>
                </label>
                <input
                    type="text"
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleChange}
                    disabled={true} // Disabled as requested
                    style={{ backgroundColor: '#e9ecef', cursor: 'not-allowed' }}
                />
            </div>

            {/* Row 3: Grahak Kramank (Customer No) */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    <span className="label-inline">
                        {t("grahakKramank")} <span className="required-asterisk">*</span>
                    </span>
                </label>
                <div className="split-row">
                    <input
                        type="text"
                        name="customerNumber"
                        value={formData.customerNumber}
                        onChange={handleChange}
                        style={{ flex: 1 }}
                        disabled
                    />
                    <select style={{ flex: 1.5 }}>
                        <option value="">{t("select")}</option>
                    </select>
                  
                </div>
            </div>

            {/* Row 4: Sanchalak Kramank */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>{t("sanchalakKramank")}</label>
                <div className="split-row">
                    <input
                        name="directorNo"
                        value={formData.directorNo}
                        onChange={handleChange}
                        className="form-select"
                        disabled
                    />
                    <select className="form-select">
                        <option value="">{t("select")}</option>
                    </select>
                </div>
            </div>

            {/* Row 5: Sabhasad Prakar */}
            {/* <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>{t("sabhasadPrakar")}</label>
                <div className="input-group">
                    <select
                        name="memberType"
                        value={formData.memberType}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value="">{t("select")}</option>
                    </select>
                    <input type="text" className="extra-input" disabled />
                </div>
            </div> */}

            {/* Row 6: Sabhasad No */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>{t("sabhasadNumber")}</label>
                <div className="input-group">
                    <input
                        name="memberNo"
                        value={formData.memberNo}
                        onChange={handleChange}
                        className="form-select"
                        disabled
                    />
                </div>
            </div>

            {/* Row 7: Prakar */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>{t("prakar")}</label>
                <div className="input-group">
                    <select
                        name="loanType"
                        value={formData.loanType}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value="">{t("select")}</option>
                        <option value="General">General</option>
                        <option value="Staff">Staff</option>
                        <option value="Senior_Citizen">Senior Citizen</option>
                        <option value="Society">Society</option>
                        <option value="Special_Offer">Special Offer</option>
                    </select>
                </div>
            </div>

            {/* Row 8: Co-Borrower */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>{t("coBorrower")}</label>
                <button className="info-btn" onClick={() => setIsCoBorrowerModalOpen(true)}>
                    {t("addCoBorrowerDetails")}
                </button>
            </div>
        </>
    );
};

export default LoanMasterForm;
