import React, { useState } from 'react';

const FindLedgerModal = ({ t, isMarathi, onClose, onSelect, gldetails }) => {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredLedgers = gldetails.filter(l =>
        l.glname.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.glcode.includes(searchTerm) ||
        l.shortcode.includes(searchTerm)
    );

    return (
        <div className="modal-overlay" style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex',
            justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
            <div className="modal-content" style={{
                backgroundColor: 'white', padding: '20px', borderRadius: '4px',
                width: '600px', maxHeight: '500px', display: 'flex', flexDirection: 'column',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }} className={isMarathi ? "shivaji-font" : ""}>
                        {t("findGeneralLedger")}
                    </h3>
                    <button onClick={onClose} style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }}>×</button>
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <input
                        type="text"
                        placeholder={t("search")}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="form-control"
                        style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                    />
                </div>

                <div style={{ flex: 1, overflowY: 'auto', border: '1px solid #ddd', maxHeight: '300px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ position: 'sticky', top: 0, backgroundColor: '#f0f0f0' }}>
                            <tr style={{ textAlign: 'left' }}>
                                <th style={{ padding: '8px', borderBottom: '1px solid #ccc' }}>{t("glCode")}</th>
                                <th style={{ padding: '8px', borderBottom: '1px solid #ccc' }}>{t("shortCode")}</th>
                                <th style={{ padding: '8px', borderBottom: '1px solid #ccc' }}>{t("ledgerName")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLedgers.map((ledger, index) => (
                                <tr
                                    key={index}
                                    onClick={() => onSelect(ledger)}
                                    style={{
                                        cursor: 'pointer',
                                        backgroundColor: index % 2 === 0 ? '#fff' : '#f9f9f9',
                                        transition: 'background-color 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e6f7ff'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#fff' : '#f9f9f9'}
                                >
                                    <td style={{ padding: '8px', borderBottom: '1px solid #eee' }}>{ledger.glcode}</td>
                                    <td style={{ padding: '8px', borderBottom: '1px solid #eee' }}>{ledger.shortcode}</td>
                                    <td style={{ padding: '8px', borderBottom: '1px solid #eee' }}>{ledger.glname}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                        onClick={onClose}
                        className="btn-secondary"
                        style={{ padding: '6px 15px', borderRadius: '4px' }}
                    >
                        {t("close")}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FindLedgerModal;
