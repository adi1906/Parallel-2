import GeneralTabFields from './GeneralTabFields';
import FindLedgerModal from './FindLedgerModal';
import CoBorrowerModal from './CoBorrowerModal';
import "../../ComponentCss/LoanMaster.css";
import CustomerSearchModal from './CustomerSearchModal';
const GeneralTab = ({
    data,
    onChange,
    firstFieldRef,
    t,
    isMarathi,
    isLedgerModalOpen,
    setIsLedgerModalOpen,
    onLedgerSelect,
    isCoBorrowerModalOpen,
    setIsCoBorrowerModalOpen,
    formEnabled,
    isCustomerSearchModalOpen,
    setIsCustomerSearchModalOpen,
    onCustomerSelect,
    requiredDetails
}) => {
    return (
        <div className="tab-panel">
            <div className="general-form-layout">
                <div className="form-column-main">
                    <GeneralTabFields
                        data={data}
                        onChange={onChange}
                        t={t}
                        isMarathi={isMarathi}
                        setIsLedgerModalOpen={setIsLedgerModalOpen}
                        setIsCoBorrowerModalOpen={setIsCoBorrowerModalOpen}
                        firstFieldRef={firstFieldRef}
                        formEnabled={formEnabled}
                        setIsCustomerSearchModalOpen={setIsCustomerSearchModalOpen}
                        directors={requiredDetails.directors}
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

            {isCustomerSearchModalOpen && (
                <CustomerSearchModal
                    t={t}
                    isMarathi={isMarathi}
                    onClose={() => setIsCustomerSearchModalOpen(false)}
                    onSelect={onCustomerSelect}
                />
            )}

        </div>
    );
};

export default GeneralTab;
