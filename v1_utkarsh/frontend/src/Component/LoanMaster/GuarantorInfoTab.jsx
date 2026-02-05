import React, { useState } from 'react';
import CustomerSearchModal from './CustomerSearchModal';

const GuarantorInfoTab = ({ t }) => {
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
            <div className="tab-panel" style={{ padding: '10px 20px', height: '100%' }}>
                {/* Top Action Button */}
                <div style={{ marginBottom: '10px' }}>
                    <button
                        className="btn-secondary"
                        onClick={handleFillGuarantorInfo}
                        style={{ padding: '5px 15px', fontSize: '14px', border: '1px solid #999', borderRadius: '4px' }}
                    >
                        {t("fillGuarantorInfo")}
                    </button>
                </div>

                {/* Data Grid */}
                <div className="table-container" style={{ width: '100%', height: '350px', overflowY: 'auto', borderRadius: '0' }}>
                    <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ccc' }}>
                        <thead style={{ position: 'sticky', top: 0, backgroundColor: '#e0e0e0', zIndex: 1 }}>
                            <tr>
                                <th style={{ width: '30px', borderRight: '1px solid #999', backgroundColor: '#d0d0d0', borderRadius: '0', borderTop: '1px solid #999' }}></th> {/* Empty col */}
                                <th style={{ borderRight: '1px solid #999', padding: '5px', borderTop: '1px solid #999' }}>{t("guarantorId")}</th>
                                <th style={{ borderRight: '1px solid #999', padding: '5px', borderTop: '1px solid #999' }}>{t("guarantorName")}</th>
                                <th style={{ borderRight: '1px solid #999', padding: '5px', borderTop: '1px solid #999' }}>{t("date")}</th>
                                <th style={{ borderRight: '1px solid #999', padding: '5px', borderTop: '1px solid #999' }}>{t("netWorth")}</th>
                                <th style={{ borderRight: '1px solid #999', padding: '5px', borderTop: '1px solid #999' }}>{t("income")}</th>
                                <th style={{ borderRight: '1px solid #999', padding: '5px', borderTop: '1px solid #999' }}>{t("memberNo")}</th>
                                <th style={{ borderRight: '1px solid #999', padding: '5px', borderTop: '1px solid #999' }}>{t("policyNo")}</th>
                                <th style={{ borderRight: '1px solid #999', padding: '5px', borderTop: '1px solid #999' }}>{t("address")}</th>
                                <th style={{ padding: '5px', borderTop: '1px solid #999' }}>{t("mobileNo")}</th>
                            </tr>
                        </thead>
                        <tbody style={{ backgroundColor: '#a0a0a0', height: '300px' }}>
                            {/* Grey empty body as requested */}
                            <tr>
                                <td colSpan="10" style={{ height: '300px' }}></td>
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
