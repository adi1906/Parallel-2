import React, { useState, useRef } from "react";
import "../../ComponentCss/LoanMaster.css";

const DepositInfoTab = ({ data, onChange, t }) => {
    const [rows, setRows] = useState([]);
    const firstInputRef = useRef(null);

    const handleNew = () => {
        const newRow = {
            id: Date.now(),
            accountNo: "",
            depositAmount: "",
            startDate: "",
            endDate: "",
            interestRate: ""
        };

        setRows(prev => [...prev, newRow]);

        setTimeout(() => {
            firstInputRef.current?.focus();
        }, 0);
    };

    const handleInputChange = (id, field, value) => {
        setRows(rows.map(r =>
            r.id === id ? { ...r, [field]: value } : r
        ));
    };

    const handleDeleteRow = (id) => {
        setRows(rows.filter(r => r.id !== id));
    };

    return (
        <div className="tab-panel">
            {/* Toolbar */}
            <div className="gold-toolbar">
                <button
                    type="button"
                    className="btn-secondary mb-3 gold-new-btn"
                    onClick={handleNew}
                >
                    {t("new")}
                </button>
            </div>

            {/* Table */}
            <div className="table-section">
                <table className="data-table deposit-table">
                    <thead>
                        <tr>
                            <th>{t("khateKramank")}</th>
                            <th>{t("loanDepositAmount")}</th>
                            <th>{t("suruvatichiDinak")}</th>
                            <th>{t("shevatchiDinak")}</th>
                            <th>{t("loanInterestRate")}</th>
                            <th className="action-col">{t("action")}</th>
                        </tr>
                    </thead>

                    <tbody>
                        {rows.length === 0 ? (
                            <tr className="empty-table-body">
                                <td colSpan="6"></td>
                            </tr>
                        ) : (
                            rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td>
                                        <input
                                            ref={index === rows.length - 1 ? firstInputRef : null}
                                            className="table-input"
                                            value={row.accountNo}
                                            onChange={(e) =>
                                                handleInputChange(row.id, "accountNo", e.target.value)
                                            }
                                        />
                                    </td>

                                    <td>
                                        <input
                                            className="table-input"
                                            value={row.depositAmount}
                                            onChange={(e) =>
                                                handleInputChange(row.id, "depositAmount", e.target.value)
                                            }
                                        />
                                    </td>

                                    <td>
                                        <input
                                            type="date"
                                            className="table-input"
                                            value={row.startDate}
                                            onChange={(e) =>
                                                handleInputChange(row.id, "startDate", e.target.value)
                                            }
                                        />
                                    </td>

                                    <td>
                                        <input
                                            type="date"
                                            className="table-input"
                                            value={row.endDate}
                                            onChange={(e) =>
                                                handleInputChange(row.id, "endDate", e.target.value)
                                            }
                                        />
                                    </td>

                                    <td>
                                        <input
                                            className="table-input"
                                            value={row.interestRate}
                                            onChange={(e) =>
                                                handleInputChange(row.id, "interestRate", e.target.value)
                                            }
                                        />
                                    </td>

                                    <td className="action-col">
                                        <button
                                            type="button"
                                            className="delete-row-btn"
                                            onClick={() => handleDeleteRow(row.id)}
                                        >
                                            ✕
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DepositInfoTab;
