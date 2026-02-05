import React from 'react';

const OtherInfoTab = ({ t }) => {
    return (
        <div className="tab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {/* Row 1: Reason */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '120px', textAlign: 'right', fontWeight: 500, marginRight: '10px', fontSize: '15px' }}>{t("reason")}</label>
                <select className="form-control" style={{ width: '400px', height: '35px', padding: '6px 10px', fontSize: '15px' }}>
                    <option>{t("select")}</option>
                </select>
            </div>

            {/* Row 2: Mortgage */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '120px', textAlign: 'right', fontWeight: 500, marginRight: '10px', fontSize: '15px' }}>{t("mortgage")}</label>
                <select className="form-control" style={{ width: '400px', height: '35px', padding: '6px 10px', fontSize: '15px' }}>
                    <option>{t("select")}</option>
                </select>

                <div style={{ display: 'flex', alignItems: 'center', marginLeft: '10px', gap: '5px' }}>
                    <label style={{ whiteSpace: 'nowrap', fontWeight: 500, fontSize: '15px' }}>{t("mortgageAmount")}</label>
                    <input type="text" className="form-control" defaultValue="0.00" style={{ width: '120px', textAlign: 'right', height: '35px', fontSize: '15px' }} />
                    <label style={{ whiteSpace: 'nowrap', fontWeight: 500, marginLeft: '5px', fontSize: '15px' }}>{t("unsecuredAmount")}</label>
                    <input type="text" className="form-control" defaultValue="0.00" style={{ width: '120px', textAlign: 'right', height: '35px', fontSize: '15px' }} />
                </div>
            </div>

            {/* Row 3: Priority */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '120px', textAlign: 'right', fontWeight: 500, marginRight: '10px', fontSize: '15px' }}>{t("priority")}</label>
                <select className="form-control" style={{ width: '400px', height: '35px', padding: '6px 10px', fontSize: '15px' }}>
                    <option>{t("select")}</option>
                </select>
            </div>

            {/* Row 4: Category */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '120px', textAlign: 'right', fontWeight: 500, marginRight: '10px', fontSize: '15px' }}>{t("category")}</label>
                <select className="form-control" style={{ width: '400px', height: '35px', padding: '6px 10px', fontSize: '15px' }}>
                    <option>{t("select")}</option>
                </select>

                <div style={{ display: 'flex', alignItems: 'center', marginLeft: '10px', gap: '5px' }}>
                    <label style={{ whiteSpace: 'nowrap', fontWeight: 500, width: 'auto', marginRight: '20px', fontSize: '15px' }}>{t("depositLedger")}</label>
                    <select className="form-control" style={{ width: '120px', height: '35px', padding: '6px 10px', fontSize: '15px' }}><option></option></select>
                    <select className="form-control" style={{ width: '180px', height: '35px', padding: '6px 10px', fontSize: '15px' }}><option></option></select>
                    {/* <button className="btn-secondary" style={{ marginLeft: '5px', height: '35px', padding: '0 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>{t("saveBtn")}</button> */}
                </div>
            </div>

            {/* Row 5: Sanction Authority */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '120px', textAlign: 'right', fontWeight: 500, marginRight: '10px', fontSize: '15px' }}>{t("sanctionAuthority")}</label>
                <select className="form-control" style={{ width: '400px', height: '35px', padding: '6px 10px', fontSize: '15px' }}>
                    <option>{t("select")}</option>
                </select>

                <div style={{ display: 'flex', alignItems: 'center', marginLeft: '10px', gap: '5px' }}>
                    <label style={{ whiteSpace: 'nowrap', fontWeight: 500, width: 'auto', marginRight: '20px', fontSize: '15px' }}>{t("depositAccount")}</label>
                    <select className="form-control" style={{ width: '120px', height: '35px', padding: '6px 10px', fontSize: '15px' }}><option></option></select>
                    <select className="form-control" style={{ width: '180px', height: '35px', padding: '6px 10px', fontSize: '15px' }}><option></option></select>
                    {/* <button className="btn-secondary" style={{ marginLeft: '5px', height: '35px', padding: '0 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>{t("removeBtn")}</button> */}
                </div>
            </div>

            {/* Split Layout for Resolution & Grey Box */}
            <div style={{ display: 'flex', alignItems: 'flex-start', marginTop: '12px' }}>
                {/* Left Column: Resolution, Date, Nominee, Note */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {/* Resolution No */}
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <label style={{ width: '120px', textAlign: 'right', fontWeight: 500, marginRight: '10px', fontSize: '15px' }}>{t("resolutionNo")}</label>
                        <input type="text" className="form-control" style={{ width: '220px', height: '35px', fontSize: '15px' }} />
                    </div>
                    {/* Resolution Date */}
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <label style={{ width: '120px', textAlign: 'right', fontWeight: 500, marginRight: '10px', fontSize: '15px' }}>{t("resolutionDate")}</label>
                        <input type="date" className="form-control" style={{ width: '160px', height: '35px', fontSize: '15px' }} />
                    </div>
                    {/* Nominee Name */}
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <label style={{ width: '120px', textAlign: 'right', fontWeight: 500, marginRight: '10px', fontSize: '15px' }}>{t("nomineeName")}</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <input type="text" className="form-control" style={{ width: '300px', height: '35px', fontSize: '15px' }} />
                            {/* <button className="btn-secondary" style={{ whiteSpace: 'nowrap', height: '35px', padding: '0 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>{t("nomineeInfo")}</button> */}
                        </div>
                    </div>
                    {/* Special Note */}
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <label style={{ width: '120px', textAlign: 'right', fontWeight: 500, marginRight: '10px', fontSize: '15px' }}>{t("specialNote")}</label>
                        <input type="text" className="form-control" style={{ width: '450px', height: '35px', fontSize: '15px' }} />
                    </div>
                </div>

                {/* Right Column: Grey Box */}
                <div style={{ marginLeft: '20px' }}>
                    <div style={{
                        width: '400px',
                        height: '165px',
                        backgroundColor: '#a0a0a0',
                        border: '1px solid #999',
                        borderRadius: '4px'
                    }}></div>
                </div>
            </div>
        </div>
    );
};

export default OtherInfoTab;
