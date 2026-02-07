import React, { useState, useRef } from 'react';
import "../../ComponentCss/LoanMaster.css";

const GoldInfoTab = ({ data, onChange, t }) => {
    const [rows, setRows] = useState([]);
    const firstInputRef = useRef(null);

    const handleNew = () => {
        const newRow = {
            id: Date.now(),
            ornamentName: '',
            dag: '',
            purity: '',
            totalWeight: '',
            netWeight: '',
            rate: '',
            goldAmount: '',
            valuation: ''
        };

        setRows(prev => [...prev, newRow]);

        setTimeout(() => firstInputRef.current?.focus(), 0);
    };

    const handleInputChange = (id, field, value) => {
        setRows(rows.map(row =>
            row.id === id ? { ...row, [field]: value } : row
        ));
    };

    const handleDeleteRow = (id) => {
        setRows(rows.filter(row => row.id !== id));
    };

    const handleKeyDown = (e, rowIndex, cellIndex) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const inputs = document.querySelectorAll('.gold-table-input');
            const currentIndex = rowIndex * 8 + cellIndex;
            const nextIndex = currentIndex + 1;
            if (inputs[nextIndex]) inputs[nextIndex].focus();
        }
    };

    return (
        <div className="tab-panel">
            <div className="gold-toolbar">
                <button
                    type="button"
                    className="btn-secondary mb-3 gold-new-btn"
                    onClick={handleNew}
                >
                    {t("new")}
                </button>
            </div>

            <div className="table-section">
                <table className="data-table gold-table">
                    <thead>
                        <tr>
                            <th>{t("ornamentName")}</th>
                            <th>{t("dag")}</th>
                            <th>{t("purity")}</th>
                            <th>{t("totalWeight")}</th>
                            <th>{t("netWeight")}</th>
                            <th>{t("rate")}</th>
                            <th>{t("goldAmount")}</th>
                            <th>{t("valuation")}</th>
                            <th>{t("action")}</th>
                        </tr>
                    </thead>

                    <tbody>
                        {rows.length === 0 ? (
                            <tr className="empty-table-body">
                                <td colSpan="9"></td>
                            </tr>
                        ) : (
                            rows.map((row, rowIndex) => (
                                <tr key={row.id}>
                                    {[
                                        'ornamentName','dag','purity','totalWeight',
                                        'netWeight','rate','goldAmount','valuation'
                                    ].map((field, i) => (
                                        <td key={field}>
                                            <input
                                                ref={rowIndex === rows.length - 1 && i === 0 ? firstInputRef : null}
                                                type="text"
                                                value={row[field]}
                                                onChange={(e) =>
                                                    handleInputChange(row.id, field, e.target.value)
                                                }
                                                onKeyDown={(e) => handleKeyDown(e, rowIndex, i)}
                                                className="gold-table-input"
                                            />
                                        </td>
                                    ))}

                                    <td>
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

export default GoldInfoTab;
