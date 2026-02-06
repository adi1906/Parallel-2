import "../../ComponentCss/LoanMaster.css";
const DepositInfoTab = ({ data, onChange, t }) => {
    return (
        <div className="tab-panel">
            <div className="table-section" style={{ marginTop: '10px' }}>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>{t("khateKramank")}</th>
                            <th>{t("loanDepositAmount")}</th>
                            <th>{t("suruvatichiDinak")}</th>
                            <th>{t("shevatchiDinak")}</th>
                            <th>{t("loanInterestRate")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Empty Grey Body */}
                        <tr className="empty-table-body">
                            <td colSpan="5" style={{ height: '150px' }}></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DepositInfoTab;
