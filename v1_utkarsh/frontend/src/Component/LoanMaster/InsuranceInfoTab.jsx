import React from 'react';
import "../../ComponentCss/LoanMaster.css";
const InsuranceInfoTab = ({ data, onChange, t }) => {
    return (
        <div className="tab-panel insurance-tab-panel">
            {/* Top Action Button */}
            <div className="insurance-action">
                <button type="button" className="btn-secondary">
                    {t("fillInsuranceInfo")}
                </button>
            </div>

            {/* Data Grid */}
            <div className="table-container insurance-table-container">
                <table className="data-table insurance-table">
                    <thead>
                        <tr>
                            <th></th>
                            <th>{t("insuranceCompanyName")}</th>
                            <th>{t("policyNo")}</th>
                            <th>{t("suruvatichiDinak")}</th>
                            <th>{t("shevatchiDinak")}</th>
                            <th>{t("policyAmount")}</th>
                            <th>{t("policyPremium")}</th>
                            <th>{t("insuranceTerm")}</th>
                            <th>{t("installmentMode")}</th>
                            <th>{t("renewalDate")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Grey empty body as requested */}
                        <tr className="insurance-empty-row">
                            <td colSpan="10"></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InsuranceInfoTab;
