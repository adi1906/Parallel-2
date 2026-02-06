import React, { useState } from 'react';
import "../../ComponentCss/LoanMaster.css";
const CustomerSearchModal = ({ t, isMarathi, onClose, onSelect }) => {
    const [searchValue, setSearchValue] = useState('');

    const handleNew = () => {
        console.log('New clicked');
    };

    const handleNewIndividualAcc = () => {
        console.log('New Individual Acc clicked');
    };

    const handleSearch = () => {
        console.log('Search:', searchValue);
    };

    return (
        <div className="modal-overlay higher-zindex">
            <div className="modal-content customer-search-modal">

                {/* Header */}
                <div className="modal-header blue-header">
                    <h3 className={isMarathi ? "shivaji-font" : ""}>
                        {t("search")}
                    </h3>
                    <button
                        type="button"
                        className="modal-close-btn"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                {/* Search Section */}
                <div className="search-section">
                    <div className="search-row">
                        <label className="search-label">
                            {t("byCustomerName")}
                        </label>

                        <input
                            type="text"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            className="form-control search-input"
                        />
                    </div>

                    <div className="search-actions">
                        <button
                            type="button"
                            onClick={handleNew}
                            className="btn-secondary"
                        >
                            {t("new")}
                        </button>

                        <button
                            type="button"
                            onClick={handleNewIndividualAcc}
                            className="btn-secondary nowrap"
                        >
                            {t("newIndividualAcc")}
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="modal-body">
                    <table className="customer-search-table">
                        <thead>
                            <tr>
                                <th>{t("customerId")}</th>
                                <th>{t("customerName")}</th>
                            </tr>
                        </thead>
                    </table>

                    <div className="table-empty-area"></div>
                </div>

            </div>
        </div>
    );
};

export default CustomerSearchModal;
