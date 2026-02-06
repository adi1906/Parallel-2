import React from 'react';
import "../../ComponentCss/LoanMaster.css";

const FinancialInfoTab = ({ data, onChange, t }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange({ [name]: value });
    };

    return (
        <div className="tab-panel">
            {/* Row 1: Sanctioned Amount & Previous Info Button */}
            <div className="form-row">
                <label>
                    <span className="label-inline">
                        {t("manjurRakkam")} <span className="required-asterisk">*</span>
                    </span>
                </label>
                <div className="financial-row-with-button">
                    <input
                        type="text"
                        name="sanctionedAmount"
                        value={data.sanctionedAmount}
                        onChange={handleChange}
                        className="form-control amount-input"
                    />
                    {/* <button type="button" className="btn-secondary">{t("previousInformation")}</button> */}
                </div>
            </div>

            {/* Row 2: Duration (Months / Days) */}
            <div className="form-row">
                <label>{t("kalavadhi")}</label>
                <div className="duration-input">
                    <input
                        type="text"
                        name="termMonths"
                        value={data.termMonths}
                        onChange={handleChange}
                        className="form-control small-input"
                    />
                    <span>{t("mahine")}</span>
                    <input
                        type="text"
                        name="termDays"
                        value={data.termDays}
                        onChange={handleChange}
                        className="form-control small-input"
                    />
                    <span>{t("divas")}</span>
                </div>
            </div>

            {/* Row 3: Start Date */}
            <div className="form-row">
                <label>{t("suruvatichiDinak")}</label>
                <div className="input-group">
                    <input
                        type="date"
                        name="startDate"
                        value={data.startDate}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>
            </div>

            {/* Row 4: Installment Period */}
            <div className="form-row">
                <label>{t("haptyachiKalavadhi")}</label>
                <input
                    type="text"
                    name="installmentPeriod"
                    value={data.installmentPeriod}
                    onChange={handleChange}
                    className="form-control small-input"
                />
            </div>

            {/* Row 5: Moratorium Period */}
            <div className="form-row">
                <label>{t("moratoriumPeriod")}</label>
                <div className="duration-input">
                    <input
                        type="text"
                        name="moratoriumMonths"
                        value={data.moratoriumMonths}
                        onChange={handleChange}
                        className="form-control small-input"
                    />
                    <span>{t("mahine")}</span>
                    <input
                        type="text"
                        name="moratoriumDays"
                        value={data.moratoriumDays}
                        onChange={handleChange}
                        className="form-control small-input"
                    />
                    <span>{t("divas")}</span>
                </div>
            </div>

            {/* Row 6: First Installment Date */}
            <div className="form-row">
                <label>{t("pahilyaHaptyachiDinak")}</label>
                <div className="input-group">
                    <input
                        type="date"
                        name="firstInstallmentDate"
                        value={data.firstInstallmentDate}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>
            </div>

            {/* Row 7: End Date */}
            <div className="form-row">
                <label>{t("shevatchiDinak")}</label>
                <div className="input-group">
                    <input
                        type="date"
                        name="endDate"
                        value={data.endDate}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>
            </div>

            {/* Row 8: Interest Rate & Receipt No */}
            <div className="form-row">
                <label>{t("loanInterestRate")}</label>
                <div className="financial-row-with-button">
                    <input
                        type="text"
                        name="loanInterestRate"
                        value={data.loanInterestRate}
                        onChange={handleChange}
                        className="form-control rate-input"
                    />
                    <span>%</span>
                    <span className="inline-label">{t("pavtiKramank")}</span>
                    <input
                        type="text"
                        name="receiptNo"
                        value={data.receiptNo}
                        onChange={handleChange}
                        className="form-control medium-input"
                    />
                </div>
            </div>

            {/* Row 9: Installment Rs. */}
            <div className="form-row">
                <label>{t("haptaRupaye")}</label>
                <input
                    type="text"
                    name="installmentAmount"
                    value={data.installmentAmount}
                    onChange={handleChange}
                    className="form-control amount-input"
                />
            </div>

            {/* Row 10: Recovery Sheet & Calc Interest Dropdowns */}
            <div className="form-row">
                <label>{t("vasuliPatrakatGhyayacheKa")}</label>
                <div className="financial-row-with-button">
                    <select
                        name="includeInRecovery"
                        value={data.includeInRecovery}
                        onChange={handleChange}
                        className="form-control tiny-select"
                    >
                        <option></option>
                        <option>Y</option>
                        <option>N</option>
                    </select>
                    <span className="inline-label">{t("vyajKadhayacheKa")}</span>
                    <select
                        name="calculateInterest"
                        value={data.calculateInterest}
                        onChange={handleChange}
                        className="form-control tiny-select"
                    >
                        <option>Y</option>
                        <option>N</option>
                    </select>
                </div>
            </div>

            {/* Row 11: SMS */}
            <div className="form-row">
                <label>{t("sms")}</label>
                <select
                    name="sms"
                    value={data.sms}
                    onChange={handleChange}
                    className="form-control tiny-select"
                >
                    <option></option>
                    <option>Y</option>
                    <option>N</option>
                </select>
            </div>
        </div>
    );
};

export default FinancialInfoTab;
