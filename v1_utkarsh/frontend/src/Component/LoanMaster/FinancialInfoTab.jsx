import React from 'react';

const FinancialInfoTab = ({ t }) => {
    return (
        <div className="tab-panel">
            {/* Row 1: Sanctioned Amount & Previous Info Button */}
            <div className="form-row">
                <label>
                    <span className="label-inline">
                        {t("manjurRakkam")} <span className="required-asterisk">*</span>
                    </span>
                </label>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '20px' }}>
                    <input type="text" className="form-control" defaultValue="0.00" style={{ width: '150px', textAlign: 'right' }} />
                    {/* <button className="btn-secondary" style={{ whiteSpace: 'nowrap' }}>{t("previousInformation")}</button> */}
                </div>
            </div>

            {/* Row 2: Duration (Months / Days) */}
            <div className="form-row">
                <label>{t("kalavadhi")}</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <input type="text" className="form-control" style={{ width: '60px' }} />
                    <span style={{ marginRight: '10px' }}>{t("mahine")}</span>
                    <input type="text" className="form-control" style={{ width: '60px' }} />
                    <span>{t("divas")}</span>
                </div>
            </div>

            {/* Row 3: Start Date */}
            <div className="form-row">
                <label>{t("suruvatichiDinak")}</label>
                <div className="input-group">
                    <input type="date" className="form-control" />
                </div>
            </div>

            {/* Row 4: Installment Period */}
            <div className="form-row">
                <label>{t("haptyachiKalavadhi")}</label>
                <input type="text" className="form-control" style={{ width: '60px' }} defaultValue="1" />
            </div>

            {/* Row 5: Moratorium Period */}
            <div className="form-row">
                <label>{t("moratoriumPeriod")}</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <input type="text" className="form-control" style={{ width: '60px' }} defaultValue="0" />
                    <span style={{ marginRight: '10px' }}>{t("mahine")}</span>
                    <input type="text" className="form-control" style={{ width: '60px' }} />
                    <span>{t("divas")}</span>
                </div>
            </div>

            {/* Row 6: First Installment Date */}
            <div className="form-row">
                <label>{t("pahilyaHaptyachiDinak")}</label>
                <div className="input-group">
                    <input type="date" className="form-control" />
                </div>
            </div>

            {/* Row 7: End Date */}
            <div className="form-row">
                <label>{t("shevatchiDinak")}</label>
                <div className="input-group">
                    <input type="date" className="form-control" />
                </div>
            </div>

            {/* Row 8: Interest Rate & Receipt No */}
            <div className="form-row">
                <label>{t("loanInterestRate")}</label>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '20px' }}>
                    <input type="text" className="form-control" defaultValue="0.00" style={{ width: '80px', textAlign: 'right' }} />
                    <span>%</span>

                    <span style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{t("pavtiKramank")}</span>
                    <input type="text" className="form-control" style={{ width: '120px' }} />
                </div>
            </div>

            {/* Row 9: Installment Rs. */}
            <div className="form-row">
                <label>{t("haptaRupaye")}</label>
                <input type="text" className="form-control" style={{ width: '150px' }} />
            </div>

            {/* Row 10: Recovery Sheet & Calc Interest Dropdowns */}
            <div className="form-row">
                <label>{t("vasuliPatrakatGhyayacheKa")}</label>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '20px' }}>
                    <select className="form-control" style={{ width: '60px' }}>
                        <option></option>
                        <option>Y</option>
                        <option>N</option>
                    </select>

                    <span style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{t("vyajKadhayacheKa")}</span>
                    <select className="form-control" defaultValue="Y" style={{ width: '60px' }}>
                        <option>Y</option>
                        <option>N</option>
                    </select>
                </div>
            </div>

            {/* Row 11: SMS */}
            <div className="form-row">
                <label>{t("sms")}</label>
                <select className="form-control" style={{ width: '60px' }}>
                    <option></option>
                    <option>Y</option>
                    <option>N</option>
                </select>
            </div>
        </div>
    );
};

export default FinancialInfoTab;
