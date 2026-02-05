import React, { useState } from 'react';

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
            zIndex: 1001
        }}>
            <div className="modal-content" style={{
                backgroundColor: 'white',
                borderRadius: '4px',
                width: '600px',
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
                        {t("search")}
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

                {/* Search Section */}
                <div style={{
                    padding: '20px',
                    borderBottom: '1px solid #e0e0e0'
                }}>
                    {/* Search by Customer Name */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '15px'
                    }}>
                        <label style={{
                            minWidth: '150px',
                            fontWeight: '500',
                            fontSize: '14px'
                        }}>
                            {t("byCustomerName")}
                        </label>
                        <input
                            type="text"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            className="form-control"
                            style={{
                                flex: 1,
                                padding: '6px 10px',
                                border: '1px solid #ccc',
                                borderRadius: '3px',
                                fontSize: '14px'
                            }}
                        />
                    </div>

                    {/* Buttons Row */}
                    <div style={{
                        display: 'flex',
                        gap: '10px'
                    }}>
                        <button
                            onClick={handleNew}
                            className="btn-secondary"
                            style={{
                                padding: '6px 20px',
                                fontSize: '14px'
                            }}
                        >
                            {t("new")}
                        </button>
                        <button
                            onClick={handleNewIndividualAcc}
                            className="btn-secondary"
                            style={{
                                padding: '6px 20px',
                                fontSize: '14px',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            {t("newIndividualAcc")}
                        </button>
                    </div>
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
                                    {t("customerId")}
                                </th>
                                <th style={{
                                    padding: '10px',
                                    fontSize: '13px',
                                    fontWeight: '600',
                                    color: '#333'
                                }}>
                                    {t("customerName")}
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
            </div>
        </div>
    );
};

export default CustomerSearchModal;
