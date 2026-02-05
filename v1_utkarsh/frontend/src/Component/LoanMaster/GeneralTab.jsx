import React from 'react';
import LoanMasterForm from './LoanMasterForm';
import FindLedgerModal from './FindLedgerModal';
import CoBorrowerModal from './CoBorrowerModal';

const GeneralTab = ({
    formData,
    handleChange,
    t,
    isMarathi,
    isLedgerModalOpen,
    setIsLedgerModalOpen,
    onLedgerSelect,
    isCoBorrowerModalOpen,
    setIsCoBorrowerModalOpen,
    requiredDetails
}) => {
    return (
        <div className="tab-panel">
            <div className="general-form-layout">
                <div className="form-column-main">
                    <LoanMasterForm
                        formData={formData}
                        handleChange={handleChange}
                        t={t}
                        isMarathi={isMarathi}
                        setIsLedgerModalOpen={setIsLedgerModalOpen}
                        setIsCoBorrowerModalOpen={setIsCoBorrowerModalOpen}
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
