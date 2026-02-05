import React, { useState, useRef, useEffect } from 'react';

const GoldInfoTab = ({ t }) => {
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
        setRows([...rows, newRow]);

        // Focus first input after state update
        setTimeout(() => {
            if (firstInputRef.current) {
                firstInputRef.current.focus();
            }
        }, 0);
    };

    const handleInputChange = (id, field, value) => {
        setRows(rows.map(row =>
            row.id === id ? { ...row, [field]: value } : row
        ));
    };

    const handleKeyDown = (e, rowIndex, cellIndex) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const inputs = document.querySelectorAll('.gold-table-input');
            const currentIndex = rowIndex * 8 + cellIndex;
            const nextIndex = currentIndex + 1;

            if (nextIndex < inputs.length) {
                inputs[nextIndex].focus();
            }
        }
    };

    return (
        <div className="tab-panel">
            {/* Top New Button - Left Aligned */}
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <button className="btn-secondary mb-3" onClick={handleNew} style={{ minWidth: '80px' }}>
                    {t("newBtn")}
                </button>
            </div>

            <div className="table-section">
                <table className="data-table">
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
                        </tr>
                    </thead>
                    <tbody>
                        {rows.length === 0 ? (
                            <tr className="empty-table-body">
                                <td colSpan="8"></td>
                            </tr>
                        ) : (
                            rows.map((row, rowIndex) => (
                                <tr key={row.id}>
                                    <td>
                                        <input
                                            ref={rowIndex === rows.length - 1 ? firstInputRef : null}
                                            type="text"
                                            value={row.ornamentName}
                                            onChange={(e) => handleInputChange(row.id, 'ornamentName', e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 0)}
                                            className="gold-table-input"
                                            style={{
                                                width: '100%',
                                                border: 'none',
                                                padding: '8px',
                                                fontSize: '13px',
                                                backgroundColor: 'transparent'
                                            }}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            value={row.dag}
                                            onChange={(e) => handleInputChange(row.id, 'dag', e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 1)}
                                            className="gold-table-input"
                                            style={{
                                                width: '100%',
                                                border: 'none',
                                                padding: '8px',
                                                fontSize: '13px',
                                                backgroundColor: 'transparent'
                                            }}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            value={row.purity}
                                            onChange={(e) => handleInputChange(row.id, 'purity', e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 2)}
                                            className="gold-table-input"
                                            style={{
                                                width: '100%',
                                                border: 'none',
                                                padding: '8px',
                                                fontSize: '13px',
                                                backgroundColor: 'transparent'
                                            }}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            value={row.totalWeight}
                                            onChange={(e) => handleInputChange(row.id, 'totalWeight', e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 3)}
                                            className="gold-table-input"
                                            style={{
                                                width: '100%',
                                                border: 'none',
                                                padding: '8px',
                                                fontSize: '13px',
                                                backgroundColor: 'transparent'
                                            }}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            value={row.netWeight}
                                            onChange={(e) => handleInputChange(row.id, 'netWeight', e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 4)}
                                            className="gold-table-input"
                                            style={{
                                                width: '100%',
                                                border: 'none',
                                                padding: '8px',
                                                fontSize: '13px',
                                                backgroundColor: 'transparent'
                                            }}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            value={row.rate}
                                            onChange={(e) => handleInputChange(row.id, 'rate', e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 5)}
                                            className="gold-table-input"
                                            style={{
                                                width: '100%',
                                                border: 'none',
                                                padding: '8px',
                                                fontSize: '13px',
                                                backgroundColor: 'transparent'
                                            }}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            value={row.goldAmount}
                                            onChange={(e) => handleInputChange(row.id, 'goldAmount', e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 6)}
                                            className="gold-table-input"
                                            style={{
                                                width: '100%',
                                                border: 'none',
                                                padding: '8px',
                                                fontSize: '13px',
                                                backgroundColor: 'transparent'
                                            }}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            value={row.valuation}
                                            onChange={(e) => handleInputChange(row.id, 'valuation', e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 7)}
                                            className="gold-table-input"
                                            style={{
                                                width: '100%',
                                                border: 'none',
                                                padding: '8px',
                                                fontSize: '13px',
                                                backgroundColor: 'transparent'
                                            }}
                                        />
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
