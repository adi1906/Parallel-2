import React, { useState } from 'react';
import CustomerSearchModal from './CustomerSearchModal';
import "../../ComponentCss/LoanMaster.css";
const CoBorrowerModal = ({ t, isMarathi, onClose }) => {
    const [isCustomerSearchOpen, setIsCustomerSearchOpen] = useState(false);

    const handleSearch = () => {
        setIsCustomerSearchOpen(true);
    };

    const handleDelete = () => {
        console.log('Delete clicked');
    };

    const handleOk = () => {
        onClose();
    };

    const handleCustomerSelect = (customer) => {
        console.log('Customer selected:', customer);
        setIsCustomerSearchOpen(false);
    };

    return (
        <>
            <div className="modal-overlay">
                <div className="modal-content co-borrower-modal">

                    {/* Header */}
                    <div className="modal-header blue-header">
                        <h3 className={isMarathi ? "shivaji-font" : ""}>
                            {t("coBorrower")}
                        </h3>
                        <button
                            type="button"
                            className="modal-close-btn"
                            onClick={onClose}
                        >
                            ×
                        </button>
                    </div>

                    {/* Button Row */}
                    <div className="modal-toolbar">
                        <button
                            type="button"
                            onClick={handleSearch}
                            className="btn-secondary"
                        >
                            {t("search")}
                        </button>

                        <button
                            type="button"
                            onClick={handleDelete}
                            className="btn-secondary"
                        >
                            {t("delete")}
                        </button>
                    </div>

                    {/* Table */}
                    <div className="modal-body">
                        <table className="co-borrower-table">
                            <thead>
                                <tr>
                                    <th>{t("coBorrowerId")}</th>
                                    <th>{t("coBorrowerName")}</th>
                                    <th>{t("joinDate")}</th>
                                    <th>{t("isOperated")}</th>
                                    <th>{t("priority")}</th>
                                </tr>
                            </thead>
                        </table>

                        {/* Empty Grey Area */}
                        <div className="table-empty-area"></div>
                    </div>

                    {/* Footer */}
                    <div className="modal-footer left-align">
                        <button
                            type="button"
                            onClick={handleOk}
                            className="btn-action"
                        >
                            {t("ok")}
                        </button>
                    </div>

                </div>
            </div>

            {/* Customer Search Modal */}
            {isCustomerSearchOpen && (
                <CustomerSearchModal
                    t={t}
                    isMarathi={isMarathi}
                    onClose={() => setIsCustomerSearchOpen(false)}
                    onSelect={handleCustomerSelect}
                />
            )}
        </>
    );
};

export default CoBorrowerModal;
