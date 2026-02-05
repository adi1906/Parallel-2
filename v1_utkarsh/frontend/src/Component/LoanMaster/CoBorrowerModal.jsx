import React, { useState } from 'react';
import CustomerSearchModal from './CustomerSearchModal';

const CoBorrowerModal = ({ t, isMarathi, onClose }) => {
    const [isCustomerSearchOpen, setIsCustomerSearchOpen] = useState(false);

    const handleSearch = () => {
        setIsCustomerSearchOpen(true);
    };

    const handleDelete = () => {
        // Delete functionality placeholder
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
            <div className="modal-overlay" style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000
            }}>
                <div className="modal-content" style={{
                    backgroundColor: 'white',
                    borderRadius: '4px',
                    width: '700px',
                    maxHeight: '600px',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                    {/* Modal Header */}
                    <div style={{
                        backgroundColor: '#4a90e2',
                        color: 'white',
                        padding: '12px 20px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderRadius: '4px 4px 0 0'
                    }}>
                        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }} className={isMarathi ? "shivaji-font" : ""}>
                            {t("coBorrower")}
                        </h3>
                        <button
                            onClick={onClose}
                            style={{
                                border: 'none',
                                background: 'none',
                                color: 'white',
                                fontSize: '20px',
                                cursor: 'pointer',
                                padding: '0 5px'
                            }}
                        >
                            ×
                        </button>
                    </div>

                    {/* Button Row */}
                    <div style={{
                        padding: '15px 20px',
                        display: 'flex',
                        gap: '10px',
                        borderBottom: '1px solid #e0e0e0'
                    }}>
                        <button
                            onClick={handleSearch}
                            className="btn-secondary"
                            style={{
                                padding: '6px 20px',
                                fontSize: '14px'
                            }}
                        >
                            {t("search")}
                        </button>
                        <button
                            onClick={handleDelete}
                            className="btn-secondary"
                            style={{
                                padding: '6px 20px',
                                fontSize: '14px'
                            }}
                        >
                            {t("delete")}
                        </button>
                    </div>

                    {/* Table */}
                    <div style={{
                        flex: 1,
                        overflow: 'auto',
                        padding: '20px'
                    }}>
                        <table style={{
                            width: '100%',
                            borderCollapse: 'collapse',
                            border: '1px solid #999'
                        }}>
                            <thead>
                                <tr style={{
                                    backgroundColor: '#d0d0d0',
                                    textAlign: 'left',
                                    borderBottom: '2px solid #999'
                                }}>
                                    <th style={{
                                        padding: '10px',
                                        borderRight: '1px solid #999',
                                        fontSize: '13px',
                                        fontWeight: '600',
                                        color: '#333'
                                    }}>
                                        {t("coBorrowerId")}
                                    </th>
                                    <th style={{
                                        padding: '10px',
                                        borderRight: '1px solid #999',
                                        fontSize: '13px',
                                        fontWeight: '600',
                                        color: '#333'
                                    }}>
                                        {t("coBorrowerName")}
                                    </th>
                                    <th style={{
                                        padding: '10px',
                                        borderRight: '1px solid #999',
                                        fontSize: '13px',
                                        fontWeight: '600',
                                        color: '#333'
                                    }}>
                                        {t("joinDate")}
                                    </th>
                                    <th style={{
                                        padding: '10px',
                                        borderRight: '1px solid #999',
                                        fontSize: '13px',
                                        fontWeight: '600',
                                        color: '#333'
                                    }}>
                                        {t("isOperated")}
                                    </th>
                                    <th style={{
                                        padding: '10px',
                                        fontSize: '13px',
                                        fontWeight: '600',
                                        color: '#333'
                                    }}>
                                        {t("priority")}
                                    </th>
                                </tr>
                            </thead>
                        </table>
                        {/* Empty grey background */}
                        <div style={{
                            height: '300px',
                            backgroundColor: '#a0a0a0',
                            border: '1px solid #999',
                            borderTop: 'none'
                        }}></div>
                    </div>

                    {/* Footer with Ok Button */}
                    <div style={{
                        padding: '15px 20px',
                        borderTop: '1px solid #e0e0e0',
                        display: 'flex',
                        justifyContent: 'flex-start'
                    }}>
                        <button
                            onClick={handleOk}
                            className="btn-action"
                            style={{
                                padding: '8px 30px',
                                fontSize: '14px'
                            }}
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
