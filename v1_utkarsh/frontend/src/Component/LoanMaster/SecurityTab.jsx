import React from 'react';

const SecurityTab = ({ t }) => {
    return (
        <div className="tab-panel" style={{ padding: '10px 20px', height: '100%' }}>
            {/* Top Action Button */}
            <div style={{ marginBottom: '10px' }}>
                <button className="btn-secondary" style={{ padding: '5px 15px', fontSize: '14px', border: '1px solid #999', borderRadius: '4px' }}>
                    {t("addSecurityDetails")}
                </button>
            </div>

            {/* Data Grid */}
            <div className="table-container" style={{ width: '100%', height: '350px', overflowY: 'auto', borderRadius: '0' }}>
                <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ccc' }}>
                    <thead style={{ position: 'sticky', top: 0, backgroundColor: '#e0e0e0', zIndex: 1 }}>
                        <tr>
                            <th style={{ width: '30px', borderRight: '1px solid #999', backgroundColor: '#d0d0d0', borderRadius: '0', borderTop: '1px solid #999' }}></th> {/* Empty col */}
                            <th style={{ borderRight: '1px solid #999', padding: '5px', width: '50%', borderTop: '1px solid #999' }}>{t("securityName")}</th>
                            <th style={{ padding: '5px', width: '50%', borderTop: '1px solid #999' }}>{t("securityValue")}</th>
                        </tr>
                    </thead>
                    <tbody style={{ backgroundColor: '#a0a0a0', height: '300px' }}>
                        {/* Grey empty body as requested */}
                        <tr>
                            <td colSpan="3" style={{ height: '300px' }}></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SecurityTab;
