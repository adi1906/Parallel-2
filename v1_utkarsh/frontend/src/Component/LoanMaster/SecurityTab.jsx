import React from 'react';
import "../../ComponentCss/LoanMaster.css";
const SecurityTab = ({ data, onChange, t }) => {
    return (
        <div className="tab-panel security-tab-panel">
            {/* Top Action Button */}
            <div className="security-action">
                <button type="button" className="btn-secondary">
                    {t("addSecurityDetails")}
                </button>
            </div>

            {/* Data Grid */}
            <div className="table-container security-table-container">
                <table className="data-table security-table">
                    <thead>
                        <tr>
                            <th></th>
                            <th className="security-name-col">
                                {t("securityName")}
                            </th>
                            <th className="security-value-col">
                                {t("securityValue")}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Grey empty body as requested */}
                        <tr className="security-empty-row">
                            <td colSpan="3"></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SecurityTab;
