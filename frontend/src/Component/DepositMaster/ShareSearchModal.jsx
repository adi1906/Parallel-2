import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "../../ComponentCss/CustomerSearchModal.css";

const ShareSearchModal = ({ onClose, onSelect }) => {
    const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";

    const [searchText, setSearchText] = useState("");
    const [shares, setShares] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchShares("");
    }, []);

    const fetchShares = async (text) => {
        setLoading(true);
        try {
            const url = text
                ? `http://localhost:8181/deposite/v1/search?searchValue=${encodeURIComponent(text)}&limit=50`
                : `http://localhost:8181/deposite/v1/shares?limit=50`;

            // const res = await fetch(url);
            const res = await fetch(url);

            const data = await res.json();
            setShares(data);
            
        } catch (e) {
            setShares([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchShares(searchText.trim());
        }, 200);

        return () => clearTimeout(timer);
    }, [searchText]);

    return (
        <div className="customer-modal">
            <div className="customer-modal-content">
                <h3>{t("sabhasadNumber")}</h3>

                <input
                    type="text"
                    placeholder={t("search")}
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className={`customer-search-box ${isMarathi ? "shivaji-font" : ""}`}
                    autoFocus
                />

                <div className="customer-table-wrapper">
                    <table className="customer-table">
                        <thead>
                            <tr>
                                <th>{t("sabhasadNumber")}</th>
                                <th>{t("customerName")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr>
                                    <td colSpan={2} align="center">{t("loading")}...</td>
                                </tr>
                            )}

                            {!loading && shares.length === 0 && (
                                <tr>
                                    <td colSpan={2} align="center">{t("noRecords")}</td>
                                </tr>
                            )}

                            {shares.map((s, i) => (
                                <tr
                                    key={i}
                                    onClick={() => onSelect(s)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <td>{s.shareNo}</td>
                                    <td className={isMarathi ? "shivaji-font" : ""}>
                                        {s.shareHolder}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <button className="modal-close-btn" onClick={onClose}>
                    {t("close")}
                </button>
            </div>
        </div>
    );
};

export default ShareSearchModal;
