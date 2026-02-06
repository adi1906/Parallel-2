import React from 'react';
import "../../ComponentCss/LoanMaster.css";
const GeneralTabFields = ({
    t,
    isMarathi,
    data = {},
    onChange,
    setIsLedgerModalOpen,
    setIsCoBorrowerModalOpen,
    firstFieldRef,
    formEnabled
}) => {

    // ✅ FIX: pass event directly
    const handleChange = (e) => {
        onChange(e);
    };

    return (
        <>
            {/* Ledger No */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    <span className="label-inline">
                        {t("khatavniKramank")} <span className="required-asterisk">*</span>
                    </span>
                </label>
                <div className="split-row">
                    <input
                        ref={firstFieldRef}
                        type="text"
                        name="ledgerNo"
                        value={data.ledgerNo || ""}
                        readOnly
                        placeholder={t("select")}
                        onClick={() => setIsLedgerModalOpen(true)}
                        className="form-control"
                        style={{ cursor: 'pointer', backgroundColor: 'white' }}
                    />
                    <select
                        name="ledgerType"
                        value={data.ledgerType || ""}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value="">{t("select")}</option>
                    </select>
                </div>
            </div>

            {/* Account No */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    <span className="label-inline">
                        {t("khateKramank")} <span className="required-asterisk">*</span>
                    </span>
                </label>
                <input
                    type="text"
                    name="accountNumber"
                    value={data.accountNumber || ""}
                    disabled
                    className="always-disabled-field"
                />
            </div>

            {/* Customer No */}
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
                        value={data.customerNumber || ""}
                        onChange={handleChange}
                    />
                    <select
                        name="customerName"
                        value={data.customerName || ""}
                        onChange={handleChange}
                    >
                        <option value="">{t("select")}</option>
                    </select>
                </div>
            </div>

            {/* Director */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    {t("sanchalakKramank")}
                </label>
                <div className="split-row">
                    <select
                        name="directorNo"
                        value={data.directorNo || ""}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value="">{t("select")}</option>
                    </select>
                    <select
                        name="directorName"
                        value={data.directorName || ""}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value="">{t("select")}</option>
                    </select>
                </div>
            </div>

            {/* Member Type */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    {t("sabhasadPrakar")}
                </label>
                <div className="input-group">
                    <select
                        name="memberType"
                        value={data.memberType || ""}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value="">{t("select")}</option>
                    </select>
                    <input type="text" className="extra-input" disabled />
                </div>
            </div>

            {/* Member No */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    {t("sabhasadNumber")}
                </label>
                <div className="input-group">
                    <select
                        name="memberNo"
                        value={data.memberNo || ""}
                        onChange={handleChange}
                        className="form-select"
                    >
                        <option value="">{t("select")}</option>
                    </select>
                    <select className="extra-input">
                        <option value=""></option>
                    </select>
                </div>
            </div>

            {/* Loan Type */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    {t("prakar")}
                </label>
                <select
                    name="loanType"
                    value={data.loanType || ""}
                    onChange={handleChange}
                    className="form-select"
                >
                    <option value="">{t("select")}</option>
                </select>
            </div>

            {/* Co-Borrower */}
            <div className="form-row">
                <label className={isMarathi ? "shivaji-font" : ""}>
                    {t("coBorrower")}
                </label>
                <button
                    type="button"
                    className="info-btn"
                    onClick={() => setIsCoBorrowerModalOpen(true)}
                >
                    {t("addCoBorrowerDetails")}
                </button>
            </div>
        </>
    );
};

export default GeneralTabFields;
