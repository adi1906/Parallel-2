import { useTranslation } from "react-i18next";
import "../../ComponentCss/DepositMasterForm.css";

const SavingsCurrentTab = ({ data, onChange }) => {
    const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";

    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange({ [name]: value });
    };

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
                        name="savingsOpeningDate"
                        value={data.savingsOpeningDate}
                        onChange={handleChange}
                        className="half-width-input"
                    />
                </div>

                {/* Thevnichi Rakkam (Deposit Amount) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("thevnichiRakkam")}
                    </label>
                    <input
                        type="number"
                        name="savingsAmount"
                        value={data.savingsAmount}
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
                        name="savingsInterestRate"
                        value={data.savingsInterestRate}
                        onChange={handleChange}
                        className="amount-field half-width-input"
                    />
                </div>

                {/* Tatpurte Karj (Temporary Loan) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("tatpurteKarj")}
                    </label>
                    <select
                        name="isTemporaryLoan"
                        value={data.isTemporaryLoan}
                        onChange={handleChange}
                        className="small-select"
                    >
                        <option value="">{t("select")}</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>

                {/* Tatpurte Karj Maryada (Temp Loan Limit) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("tatpurteKarjMaryada")}
                    </label>
                    <input
                        type="number"
                        name="tempLoanLimit"
                        value={data.tempLoanLimit}
                        onChange={handleChange}
                        className="amount-field half-width-input"
                    />
                </div>

                {/* Tatpurte Karj Vyaj (Temp Loan Interest) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("tatpurteKarjVyaj")}
                    </label>
                    <input
                        type="number"
                        name="tempLoanInterestRate"
                        value={data.tempLoanInterestRate}
                        onChange={handleChange}
                        className="amount-field half-width-input"
                    />
                </div>

                {/* Tatpurte Karj Antim Dinak (Temp Loan End Date) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("tatpurteKarjAntimDinak")}
                    </label>
                    <input
                        type="date"
                        name="tempLoanEndDate"
                        value={data.tempLoanEndDate}
                        onChange={handleChange}
                        className="half-width-input"
                    />
                </div>

                {/* Vasuli Karaychi Ka (Deduct Recovery?) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("vasuliKaraychiKa")}
                    </label>
                    <select
                        name="isRecovery"
                        value={data.isRecovery}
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

export default SavingsCurrentTab;