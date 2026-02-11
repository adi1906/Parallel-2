import { useEffect, useState } from "react";
import FindLedgerModal from './FindLedgerModal';
import "../../ComponentCss/LoanMaster.css";
import CustomerSearchModal from '../DepositMaster/CustomerSearchModal';

const OtherInfoTab = ({ data, onChange, t, isLedgerModalOpen, setIsLedgerModalOpen, onLedgerSelect, isMarathi }) => {
    const [selectedRowIndex, setSelectedRowIndex] = useState(null);
    const [otherInfo, setOtherInfo] = useState({
        securities: [],
        purposes: [],
        priority: [],
        category: [],
        gldetails: []
    });
    const [showCustomerModal, setShowCustomerModal] = useState(false);

    const [showAccountModal, setShowAccountModal] = useState(false);
    const [accounts, setAccounts] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (!showAccountModal || !data.depositLedgerNo) return;
        
        const timer = setTimeout(() => {
            fetchAccounts(searchText);
        }, 200);

        return () => clearTimeout(timer);
    }, [searchText, showAccountModal, data.depositLedgerNo]);

    /* 🔹 Fetch default 50 when ledger changes AND modal is open */
    useEffect(() => {
        if (data.depositLedgerNo && showAccountModal) {
            fetchAccounts("");
        }
    }, [data.depositLedgerNo, showAccountModal]);
    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange({ [name]: value });

    };
    const fetchAccounts = async (text = "") => {
        setLoading(true);

        try {
            const trimmedText = text?.trim() || "";

            const searchBy = /^\d+$/.test(trimmedText)
                ? "accountNumber"
                : "accountName";

            const baseUrl = "http://localhost:8181/deposite/v1/accountsforglcode";

            const url = trimmedText
                ? `${baseUrl}?branchId=${localStorage.getItem("branchId")}&glCode=${data.depositLedgerNo}&searchBy=${searchBy}&searchValue=${encodeURIComponent(trimmedText)}&limit=50`
                : `${baseUrl}?branchId=${localStorage.getItem("branchId")}&glCode=${data.depositLedgerNo}&limit=50`;

            const res = await fetch(url);
            if (!res.ok) throw new Error("Account fetch failed");

            const result = await res.json();
            setAccounts(Array.isArray(result) ? result : []);
        } catch (err) {
            console.error("Error fetching accounts:", err);
            setAccounts([]);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        const fecthOtherInfoDetails = async () => {
            try {
                const response = await fetch(`http://localhost:8181/loan/v1/otherinfo`);
                //setOtherInfo(await response.json())
                const data = await response.json();
                setOtherInfo(data);
            } catch (error) {
                console.error(error);
            }
        }
        fecthOtherInfoDetails();
    }, []);

    const handleAdd = () => {
        // Validation: Ensure at least one field is selected for GL
        if (!data.depositLedgerNo && !data.depositLedgerName) {
            alert("Please select a Deposit GL or Name.");
            return;
        }

        const newAccount = {
            accountNo: data.depositAccount || "",
            name: data.depositAccountName || ""
        };

        const updatedList = [...(data.linkedAccounts || []), newAccount];
        onChange({ linkedAccounts: updatedList });
    };

    const handleRemove = () => {
        if (selectedRowIndex === null) {
            alert("Please select a row in the table to remove.");
            return;
        }

        const currentList = data.linkedAccounts || [];
        const updatedList = currentList.filter((_, index) => index !== selectedRowIndex);

        onChange({ linkedAccounts: updatedList });
        setSelectedRowIndex(null);
    };

    const handleLedgerSelect = (ledger) => {
        onChange({
            depositLedgerNo: ledger.glcode,
            depositLedgerName: ledger.glname
        });
        setIsLedgerModalOpen(false);
    };

    return (
        <div className="tab-panel other-info-tab">

            {/* Row 1: Reason */}
            <div className="other-row">
                <label>{t("reason")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                    {otherInfo?.purposes?.map((op) => (
                        <option key={op.cpCode} value={op.cpDesc}>{op.cpDesc}</option>
                    ))}
                </select>
            </div>

            {/* Row 2: Mortgage */}
            <div className="other-row">
                <label>{t("mortgage")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                    {otherInfo?.securities?.map((s) => (
                        <option key={s.csCode} value={s.csDesc}>{s.csDesc}</option>
                    ))}
                </select>

                <div className="inline-group">
                    <label>{t("mortgageAmount")}</label>
                    <input type="text" className="amount-input" defaultValue="0.00" />
                    <label>{t("unsecuredAmount")}</label>
                    <input type="text" className="amount-input" defaultValue="0.00" />
                </div>
            </div>

            {/* Row 3: Priority */}
            <div className="other-row">
                <label>{t("priority")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                    {otherInfo?.priority?.map((p) => (
                        <option key={p.cprCode} value={p.cprDesc}>{p.cprDesc}</option>
                    ))

                    }
                </select>
            </div>

            {/* Row 4: Category & Deposit GL */}
            <div className="other-row">
                <label>{t("category")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                    {otherInfo?.category?.map((c) => (
                        <option key={c.ccastCode} value={c.ccastName}>{c.ccastName}</option>
                    ))}
                </select>

                <div className="inline-group" style={{ alignItems: 'center' }}>
                    <label>{t("ledgerNo")}</label> {/* Displaying "Deposit GL" */}
                    <div className="split-row">
                        <input
                            type="text"
                            name="depositLedgerNo"
                            value={data.depositLedgerNo || ""}
                            onClick={() => setIsLedgerModalOpen(true)}
                            className="form-control"
                            style={{ cursor: 'pointer', backgroundColor: 'white' }}
                        />
                        <input
                            name="depositLedgerName"
                            value={data.depositLedgerName || ""}
                            onChange={onChange}
                            className="form-select"
                            disabled
                        />
                    </div>

                    {isLedgerModalOpen && (
                        <FindLedgerModal
                            t={t}
                            isMarathi={isMarathi}
                            onClose={() => setIsLedgerModalOpen(false)}
                            onSelect={handleLedgerSelect}
                            gldetails={otherInfo.gldetails}
                        />
                    )}
                    <button
                        type="button"
                        className="info-btn"
                        onClick={handleAdd}
                        style={{ marginLeft: '10px' }}
                    >
                        {t("add") || "Add"}
                    </button>
                </div>
            </div>

            {/* Row 5: Sanction Authority & Deposit AC/No */}
            <div className="other-row">
                <label>{t("sanctionAuthority")}</label>
                <select className="form-control">
                    <option>{t("select")}</option>
                    <option>Manager</option>
                    <option>Board</option>
                </select>

                <div className="inline-group" style={{ alignItems: 'center' }}>
                    <label>{t("depositAccount")}</label> {/* Displaying "Deposit AC/No" */}

                    {/* First Dropdown (Small) - Account Code */}
                    <input
                        className="small-select"
                        value={data.depositAccount || ""}
                        onChange={(e) => onChange({ depositAccount: e.target.value })}
                        onFocus={() => {
                            setShowAccountModal(true);
                            setSearchText("");
                        }}
                    />

                    {/* Second Dropdown (Medium) - Account Name */}
                    <input
                        className="medium-select"
                        name="depositAccountName"
                        value={data.depositAccountName || ""}
                        onChange={(e) => onChange({ depositAccountName: e.target.value })}
                        style={{ marginLeft: '5px' }}
                        readOnly
                    />
                    {showAccountModal && (
                        <div className="customer-modal">
                            <div className="customer-modal-content">
                                <h3>{t("searchAccount")}</h3>

                                <input
                                    type="text"
                                    placeholder={t("searchAccount")}
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    className={`customer-search-box ${isMarathi ? "shivaji-font" : ""}`}
                                    autoFocus
                                />

                                <div className="customer-table-wrapper">
                                    <table className="customer-table">
                                        <thead>
                                            <tr>
                                                <th>{t("accountNo")}</th>
                                                <th>{t("accountName")}</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {loading && (
                                                <tr>
                                                    <td colSpan={2} align="center">
                                                        {t("loading")}...
                                                    </td>
                                                </tr>
                                            )}

                                            {!loading && accounts.length === 0 && (
                                                <tr>
                                                    <td colSpan={2} align="center">
                                                        {t("noRecords")}
                                                    </td>
                                                </tr>
                                            )}

                                            {accounts.map((acc) => (
                                                <tr
                                                    key={acc.caccountNo}
                                                    style={{ cursor: "pointer" }}
                                                    onClick={() => {
                                                        onChange({
                                                            depositAccount: acc.caccountNo,
                                                            depositAccountName: acc.cheadShor,
                                                        });
                                                        setShowAccountModal(false);
                                                        setSearchText("");
                                                    }}
                                                >
                                                    <td>{acc.caccountNo}</td>
                                                    <td className={isMarathi ? "shivaji-font" : ""}>
                                                        {acc.cheadShor}
                                                    </td>
                                                </tr>
                                            ))}

                                        </tbody>
                                    </table>
                                </div>

                                <button
                                    className="modal-close-btn"
                                    onClick={() => setShowAccountModal(false)}
                                >
                                    {t("close")}
                                </button>
                            </div>
                        </div>
                    )}

                    <button
                        type="button"
                        className="info-btn"
                        onClick={handleRemove}
                        style={{ marginLeft: '10px' }}
                    >
                        {t("remove") || "Remove"}
                    </button>
                </div>
            </div>

            {/* Resolution & Table */}
            <div className="other-split">
                <div className="other-left">
                    <div className="other-row">
                        <label>{t("resolutionNo")}</label>
                        <input type="text" className="medium-input" />
                    </div>

                    <div className="other-row">
                        <label>{t("resolutionDate")}</label>
                        <input type="date" style={{ width: '130px' }} value={data.startDate}   onChange={(e) => onChange({ resolutionDate: e.target.value })}/>
                    </div>

                    <div className="other-row">
                        <label>{t("nomineeName")}</label>
                        <input type="text" className="large-input" value={data.nomineeName}
                        onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault(); // prevent form submission
                                    setShowCustomerModal(true); // open modal
                                }
                            }}/>
                    </div>
                    {showCustomerModal && (
                            <CustomerSearchModal
                                onClose={() => setShowCustomerModal(false)}
                                onSelect={(customer) => {
                                    
                                    const fullName = `${customer.firstName} ${customer.middleName || ""} ${customer.lastName || ""}`.trim();
                                    handleChange({ target: { name: "nomineeName", value: fullName } });
                                

                                    setShowCustomerModal(false);
                                }}
                            />
                        )}

                    <div className="other-row">
                        <label>{t("specialNote")}</label>
                        <input type="text" className="xlarge-input" />
                    </div>
                </div>

                <div className="other-right" style={{ marginLeft: '20px', flex: 1 }}>
                    {/* Table Section */}
                    <div className="table-section" style={{ marginTop: 0, height: '165px', overflowY: 'auto', border: '1px solid #999' }}>
                        <table className="data-table">
                            <thead style={{ position: 'sticky', top: 0, zIndex: 1 }}>
                                <tr>
                                    <th>Account No.</th>
                                    <th>Name</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.linkedAccounts && data.linkedAccounts.length > 0 ? (
                                    data.linkedAccounts.map((account, index) => (
                                        <tr
                                            key={index}
                                            onClick={() => setSelectedRowIndex(index)}
                                            style={{
                                                cursor: 'pointer',
                                                backgroundColor: selectedRowIndex === index ? '#e7f1ff' : 'transparent'
                                            }}
                                        >
                                            <td>{account.accountNo}</td>
                                            <td>{account.name}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="2" style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                                            No accounts added
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OtherInfoTab;
