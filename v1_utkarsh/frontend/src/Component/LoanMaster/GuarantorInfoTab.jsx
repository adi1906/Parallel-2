import React, { useState } from 'react';
import CustomerSearchModal from './CustomerSearchModal';
import "../../ComponentCss/LoanMaster.css";
const GuarantorInfoTab = ({ data, onChange, t }) => {
    const [isCustomerSearchOpen, setIsCustomerSearchOpen] = useState(false);
    const [guarantors, setGuarantors] = useState([]);

    const handleFillGuarantorInfo = () => {
        
        setIsCustomerSearchOpen(true);
    };
    

    const handleCustomerSelect = (customer) => {
        console.log('Guarantor selected:', data,customer);
        onChange({
            ...data,
            guarantors:[
                ...(data.guarantors||[]),
                {...customer}
            ]
        });
        const updatedData = { 
        ...data,
        guarantors: [ 
            ...(data.guarantors || []), 
            { ...customer } 
        ] 
    };
    setIsCustomerSearchOpen(false);
        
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
                                {/* <th></th> */}
                                <th>{t("guarantorId")}</th>
                                <th>{t("guarantorName")}</th>
                                <th>{t("date")}</th>
                                <th>{t("netWorth")}</th>
                                <th>{t("income")}</th>
                                <th>{t("memberNo")}</th>
                                <th>{t("policyNo")}</th>
                                <th>{t("address")}</th>
                                <th>{t("mobileNo")}</th>
                                <th>action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* <tr className="guarantor-empty-row"></tr> */}
                                {data?.guarantors?.map((guarantor, index) => (
                                    <tr key={index}>
                                        <td>{guarantor?.customerId}</td>
                                        <td>{guarantor?.firstName}</td>
                                        <td>{guarantor?.dateOfBirth}</td>
                                        <td>{}</td>
                                        <td>{}</td>
                                        <td>{}</td>
                                        <td>{}</td>
                                        <td>{guarantor?.address}</td>
                                        <td>{guarantor?.phoneNo}</td>
                                        <td>action</td>
                                   </tr>
                                ))}
                            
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
