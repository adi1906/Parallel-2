import "../../ComponentCss/LoanMaster.css";
const OtherInfoTab = ({ data, onChange, t }) => {
    return (
        <div className="tab-panel other-info-tab">
            
            {/* Row 1: Reason */}
            <div className="other-row">
                <label>{t("reason")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                </select>
            </div>

            {/* Row 2: Mortgage */}
            <div className="other-row">
                <label>{t("mortgage")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                </select>

                <div className="inline-group">
                    <label>{t("mortgageAmount")}</label>
                    <input type="text" className="amount-input" defaultValue="0.00" />
                    <label>{t("unsecuredAmount")}</label>
                    <input type="text" className="amount-input" defaultValue="0.00" />
                </div>
            </div>

            {/* Row 3: Priority */}
            <div className="other-row">
                <label>{t("priority")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                </select>
            </div>

            {/* Row 4: Category */}
            <div className="other-row">
                <label>{t("category")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                </select>

                <div className="inline-group">
                    <label>{t("depositLedger")}</label>
                    <select className="small-select"></select>
                    <select className="medium-select"></select>
                </div>
            </div>

            {/* Row 5: Sanction Authority */}
            <div className="other-row">
                <label>{t("sanctionAuthority")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                </select>

                <div className="inline-group">
                    <label>{t("depositAccount")}</label>
                    <select className="small-select"></select>
                    <select className="medium-select"></select>
                </div>
            </div>

            {/* Resolution & Grey Box */}
            <div className="other-split">
                <div className="other-left">
                    <div className="other-row">
                        <label>{t("resolutionNo")}</label>
                        <input type="text" className="medium-input" />
                    </div>

                    <div className="other-row">
                        <label>{t("resolutionDate")}</label>
                        <input type="date" className="small-input" />
                    </div>

                    <div className="other-row">
                        <label>{t("nomineeName")}</label>
                        <input type="text" className="large-input" />
                    </div>

                    <div className="other-row">
                        <label>{t("specialNote")}</label>
                        <input type="text" className="xlarge-input" />
                    </div>
                </div>

                <div className="other-right">
                    <div className="grey-box"></div>
                </div>
            </div>
        </div>
    );
};

export default OtherInfoTab;
