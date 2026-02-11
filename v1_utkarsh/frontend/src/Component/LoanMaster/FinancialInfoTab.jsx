import { useEffect } from "react";
import "../../ComponentCss/LoanMaster.css";

const FinancialInfoTab = ({ data, onChange, t }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange({ [name]: value });
    };

    useEffect(() => {
        const endDate = calculateEndDate(
            data.startDate,
            data.termDays,
            data.termMonths
        );

        if (!endDate) return;

        if (endDate !== data.endDate) {
            handleChange({
                target: {
                    name: "endDate",
                    value: endDate || ""
                }
            });
        }

    }, [data.startDate, data.termDays, data.termMonths]);

    const calculateEndDate = (startDate, termDays, termMonths) => {
        if (!startDate) return "";

        const date = new Date(startDate);

        // 🔹 Day-based term
        if (termDays && Number(termDays) > 0) {
            date.setDate(date.getDate() + Number(termDays));
        }
        // 🔹 Month-based term
        else if (termMonths && Number(termMonths) > 0) {
            const originalDay = date.getDate();
            const targetMonth = date.getMonth() + Number(termMonths);

            date.setDate(1);
            date.setMonth(targetMonth);

            const lastDayOfMonth = new Date(
                date.getFullYear(),
                date.getMonth() + 1,
                0
            ).getDate();

            date.setDate(Math.min(originalDay, lastDayOfMonth));
        } else {
            return "";
        }

        return date.toISOString().split("T")[0];
    };

    useEffect(()=>{
        if(data.sanctionedAmount && data.ledgerNo && (data.termDays || data.termMonths)){
            fetchInterestRate();
        }
    },[data.sanctionedAmount, data.ledgerNo, (data.termDays || data.termMonths)])

    const fetchInterestRate = async () => {
        try {
            let forTime;
            let dayOrMonth;
            if (data.termDays) {
                forTime = data.termDays;
                dayOrMonth = "D";
            } else if (data.termMonths) {
                forTime = data.termMonths;
                dayOrMonth = "M"
            }
            const params = new URLSearchParams({
                // depositAmount: data.depositAmount,
                glCode: data.ledgerNo,
                forTime: forTime,
                dayOrMonth: dayOrMonth,
                amount: data.sanctionedAmount
            });

            const response = await fetch(
                `http://localhost:8181/loan/v1/interest?${params}`,
                {
                    method: "GET",
                    credentials: "include"
                }
            );
            if (!response.ok) {
                throw new Error("Failed to fetch interest rate");
            }

            // 🔴 BACKEND RETURNS STRING, NOT JSON
            const interest = await response.text();;

            handleChange({
                target: {
                    name: "loanInterestRate",
                    value: interest || ""
                }
            });
        } catch (err) {
            console.error("Error fetching interest rate:", err);
        }
    }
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
                        min={0}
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
                        type="number"
                        name="termMonths"
                        value={data.termMonths}
                        onChange={handleChange}
                        min={0}
                        className="form-control small-input"
                    />
                    <span>{t("mahine")}</span>
                    <input
                        type="number"
                        name="termDays"
                        value={data.termDays}
                        onChange={handleChange}
                        min={0}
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
