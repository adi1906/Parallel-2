import React from 'react';
import GeneralTabFields from './GeneralTabFields';
import FindLedgerModal from './FindLedgerModal';
import CoBorrowerModal from './CoBorrowerModal';
import "../../ComponentCss/LoanMaster.css";
const GeneralTab = ({
    data,
    handleChange,
    firstFieldRef,
    t,
    isMarathi,
    isLedgerModalOpen,
    setIsLedgerModalOpen,
    onLedgerSelect,
    isCoBorrowerModalOpen,
    setIsCoBorrowerModalOpen,
    formEnabled,
    requiredDetails
}) => {
    return (
        <div className="tab-panel">
            <div className="general-form-layout">
                <div className="form-column-main">
                    <GeneralTabFields
                        data={data}
                        onChange={handleChange}
                        t={t}
                        isMarathi={isMarathi}
                        setIsLedgerModalOpen={setIsLedgerModalOpen}
                        setIsCoBorrowerModalOpen={setIsCoBorrowerModalOpen}
                        firstFieldRef={firstFieldRef}
                        formEnabled={formEnabled}
                        
                    />
                </div>
            </div>

            {isLedgerModalOpen && (
                <FindLedgerModal
                    t={t}
                    isMarathi={isMarathi}
                    onClose={() => setIsLedgerModalOpen(false)}
                    onSelect={onLedgerSelect}
                    gldetails={requiredDetails.gldetails}
                />
            )}

            {isCoBorrowerModalOpen && (
                <CoBorrowerModal
                    t={t}
                    isMarathi={isMarathi}
                    onClose={() => setIsCoBorrowerModalOpen(false)}
                />
            )}
        </div>
    );
};

export default GeneralTab;
