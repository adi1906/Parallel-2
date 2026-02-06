import React, { useState } from 'react';
import CustomerSearchModal from './CustomerSearchModal';
import "../../ComponentCss/LoanMaster.css";
const GuarantorInfoTab = ({ data, onChange, t }) => {
    const [isCustomerSearchOpen, setIsCustomerSearchOpen] = useState(false);

    const handleFillGuarantorInfo = () => {
        setIsCustomerSearchOpen(true);
    };

    const handleCustomerSelect = (customer) => {
        console.log('Guarantor selected:', customer);
        setIsCustomerSearchOpen(false);
        // TODO: Add selected customer to guarantor table
    };

    return (
        <>
            <div className="tab-panel guarantor-tab-panel">
                {/* Top Action Button */}
                <div className="guarantor-action">
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={handleFillGuarantorInfo}
                    >
                        {t("fillGuarantorInfo")}
                    </button>
                </div>

                {/* Data Grid */}
                <div className="table-container guarantor-table-container">
                    <table className="data-table guarantor-table">
                        <thead>
                            <tr>
                                <th></th>
                                <th>{t("guarantorId")}</th>
                                <th>{t("guarantorName")}</th>
                                <th>{t("date")}</th>
                                <th>{t("netWorth")}</th>
                                <th>{t("income")}</th>
                                <th>{t("memberNo")}</th>
                                <th>{t("policyNo")}</th>
                                <th>{t("address")}</th>
                                <th>{t("mobileNo")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Grey empty body as requested */}
                            <tr className="guarantor-empty-row">
                                <td colSpan="10"></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Customer Search Modal for Guarantor Selection */}
            {isCustomerSearchOpen && (
                <CustomerSearchModal
                    t={t}
                    isMarathi={false}
                    onClose={() => setIsCustomerSearchOpen(false)}
                    onSelect={handleCustomerSelect}
                />
            )}
        </>
    );
};

export default GuarantorInfoTab;
