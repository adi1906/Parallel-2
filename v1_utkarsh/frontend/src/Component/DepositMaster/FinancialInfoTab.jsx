import { useTranslation } from "react-i18next";
import "../../ComponentCss/DepositMasterForm.css";
import { useEffect } from "react";

const FinancialInfoTab = ({ data, onChange }) => {
    const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";

    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange({ [name]: value });
    };

    useEffect(()=>{
  if (data.customerNumber) {
            fetchStartDate();
        }
    },[data.customerNumber]);

    const fetchStartDate = async ()=>{
 try {
            if (!data.customerNumber) return;

            console.log("branchId is = "+ localStorage.getItem("branchId"))
            const response = await fetch(`http://localhost:8181/deposite/v1/startdate?branchId=${localStorage.getItem("branchId")}`);

            if (!response.ok) {
                throw new Error("Failed to fetch start date");
            }

            // 🔴 BACKEND RETURNS STRING, NOT JSON
            const startDate = await response.json();;

            handleChange({
                target: {
                    name: "openingDate",
                    value: startDate || ""
                }
            });

               handleChange({
                target: {
                    name: "asOnDate",
                    value: startDate || ""
                }
            });
        } catch (err) {
            console.error("Error fetching member number:", err);
        }
    }
    return (
        <div className="tab-panel">
            <div className="personal-info-form">
                {/* Suruvatichi Dinak (Start Date) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("suruvatichiDinak")}
                    </label>
                    <input
                        type="date"
                        name="openingDate"
                        value={data.openingDate}
                        onChange={handleChange}
                        className="half-width-input"
                    />
                </div>

                {/* As on Date */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("asOnDate")}
                    </label>
                    <input
                        type="date"
                        name="asOnDate"
                        value={data.asOnDate}
                        onChange={handleChange}
                        className="half-width-input"
                    />
                </div>

                {/* Kalavadhi (Period) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("kalavadhi")}
                    </label>
                    <div className="split-row">
                        <div className="input-with-label">
                            <input
                                type="number"
                                name="termMonths"
                                value={data.termMonths}
                                onChange={handleChange}
                                className="small-input"
                            />
                            <span className={isMarathi ? "shivaji-font" : ""}>
                                {t("mahine")}
                            </span>
                        </div>
                        <div className="input-with-label">
                            <input
                                type="number"
                                name="termDays"
                                value={data.termDays}
                                onChange={handleChange}
                                className="small-input"
                            />
                            <span className={isMarathi ? "shivaji-font" : ""}>
                                {t("divas")}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Shevatchi Dinak (End Date) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("shevatchiDinak")}
                    </label>
                    <input
                        type="date"
                        name="maturityDate"
                        value={data.maturityDate}
                        onChange={handleChange}
                        className="half-width-input"
                    />
                </div>

                {/* Vyaj Varga Kalavadhi */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("interestFrequency")}
                    </label>
                    <div className="input-with-label">
                        {/* <input
                            type="number"
                            name="interestFrequency"
                            value={data.interestPeriodMonths}
                            onChange={handleChange}
                            className="small-input"
                        /> */}
                        <select
                             name="interestFrequency"
                            value={data.interestPeriodMonths}
                            onChange={handleChange}
                            className="small-select"
                        >
                            <option value="">{t("select")}</option>
                            <option value="0">0</option>
                            <option value="1">1</option>
                             <option value="3">3</option>
                            <option value="6">6</option>
                             <option value="12">12</option>
                        </select>
                        <span className={isMarathi ? "shivaji-font" : ""}>
                            {t("mahine")}
                        </span>
                    </div>
                </div>

                {/* Thevnichi Rakkam (Deposit Amount) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("thevnichiRakkam")}
                    </label>
                    <input
                        type="number"
                        name="depositAmount"
                        value={data.depositAmount}
                        onChange={handleChange}
                        className="amount-field half-width-input"
                    />
                </div>

                {/* Vyajacha Dar (Interest Rate) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("vyajachaDar")}
                    </label>
                    <input
                        type="number"
                        name="interestRate"
                        value={data.interestRate}
                        onChange={handleChange}
                        className="amount-field half-width-input"
                    />
                </div>

                {/* Mudatiantan Deya Rakkam (Maturity Amount) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("mudatiantanDeyaRakkam")}
                    </label>
                    <input
                        type="number"
                        name="maturityAmount"
                        value={data.maturityAmount}
                        onChange={handleChange}
                        className="amount-field half-width-input"
                        readOnly
                    />
                </div>

                {/* Purnaguntavnuk (Reinvestment) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("autoRenewal")}
                    </label>
                    <select
                        name="autoRenewal"
                        value={data.autoRenewal}
                        onChange={handleChange}
                        className="small-select"
                    >
                        <option value="">{t("select")}</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>

                {/* Vyajasaha (With Interest) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("vyajasaha")}
                    </label>
                    <select
                        name="withInterest"
                        value={data.withInterest}
                        onChange={handleChange}
                        className="small-select"
                    >
                        <option value="">{t("select")}</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>

                {/* Vyaj Varga Khtavni (Interest Ledger) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("vyajVargaKhtavni")}
                    </label>
                    <div className="split-row">
                        <select
                            name="interestLedgerNo"
                            value={data.interestLedgerNo}
                            onChange={handleChange}
                            className="small-select"
                        >
                            <option value="">{t("select")}</option>
                        </select>
                        <select
                            name="interestLedgerName"
                            value={data.interestLedgerName}
                            onChange={handleChange}
                            className="form-select flex-1"
                        >
                            <option value="">{t("select")}</option>
                        </select>
                    </div>
                </div>

                {/* Vyaj Varga Khate (Interest Account) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("vyajVargaKhate")}
                    </label>
                    <div className="split-row">
                        <select
                            name="interestAccountNo"
                            value={data.interestAccountNo}
                            onChange={handleChange}
                            className="small-select"
                        >
                            <option value="">{t("select")}</option>
                        </select>
                        <select
                            name="interestAccountName"
                            value={data.interestAccountName}
                            onChange={handleChange}
                            className="form-select flex-1"
                        >
                            <option value="">{t("select")}</option>
                        </select>
                    </div>
                </div>

                {/* Vasuli Patrakat... (Include in Recovery) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("vasuliPatrakatGhyayacheKa")}
                    </label>
                    <select
                        name="includeInRecovery"
                        value={data.includeInRecovery}
                        onChange={handleChange}
                        className="small-select"
                    >
                        <option value="">{t("select")}</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FinancialInfoTab;