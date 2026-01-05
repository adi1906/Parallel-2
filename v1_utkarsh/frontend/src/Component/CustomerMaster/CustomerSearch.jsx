import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const CustomerSearch = ({ onBack, onCustomerSelect }) => {
  const { i18n, t } = useTranslation();
  const isMarathi = i18n.language === "mr";

  const [searchBy, setSearchBy] = useState("customerId");
  const [searchValue, setSearchValue] = useState("");
  const [status, setStatus] = useState("ALL"); // PASS | UNPASS | ALL
  const [allCustomers, setAllCustomers] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  // Fetch customers
  useEffect(() => {
    const fetchCustomers = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:8181/customers/v1");
        if (!res.ok) throw new Error("Failed to fetch customers");
        const data = await res.json();
        setAllCustomers(data);
        setResults(data);
        console.log("customer search :",data);
      } catch (e) {
        alert(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  // Filtering
  useEffect(() => {
    const filtered = allCustomers.filter((c) => {
      // status filter
      if (status !== "ALL" && c.status !== status) return false;

      if (!searchValue.trim()) return true;

      if (searchBy === "customerId") {
        const cid = String(c.customerId || "").replace(/^0+/, "");
        const val = searchValue.replace(/^0+/, "");
        return cid === val;
      }

      if (searchBy === "name") {
        const fullName = `${c.firstName || ""} ${c.middleName || ""} ${c.lastName || ""}`;
        return fullName.toLowerCase().includes(searchValue.toLowerCase());
      }

      return true;
    });

    setResults(filtered);
  }, [searchBy, searchValue, status, allCustomers]);

  const handleNew = () => {
    setSearchValue("");
    setStatus("ALL");
  };

  return (
    <div style={{ padding: 15 }}>
      {/* SEARCH BAR */}
      <div
        style={{
          border: "1px solid #999",
          padding: 10,
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 10
        }}
      >
        <label>
          {t("search")}
          <select
            value={searchBy}
            onChange={(e) => setSearchBy(e.target.value)}
            style={{ marginLeft: 5 }}
          >
            <option value="customerId">{t("customerId")}</option>
            <option value="name">{t("customerName")}</option>
          </select>
        </label>

        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className={isMarathi ? "shivaji-font" : ""}
          style={{ flex: 1 }}
        />

        <button onClick={handleNew}>{t("new")}</button>
      </div>

      {/* STATUS */}
      <div style={{ marginBottom: 10 }}>
        <label>
          <input
            type="radio"
            checked={status === "PASS"}
            onChange={() => setStatus("PASS")}
          />{" "}
          {t("pass")}
        </label>

        <label style={{ marginLeft: 15 }}>
          <input
            type="radio"
            checked={status === "UNPASS"}
            onChange={() => setStatus("UNPASS")}
          />{" "}
          {t("unpass")}
        </label>

        <label style={{ marginLeft: 15 }}>
          <input
            type="radio"
            checked={status === "ALL"}
            onChange={() => setStatus("ALL")}
          />{" "}
          {t("all")}
        </label>
      </div>

      {/* TABLE */}
      <div style={{ maxHeight: 320, overflowY: "auto", border: "1px solid #999" }}>
        <table width="100%" cellPadding="5" style={{ borderCollapse: "collapse" }}>
          <thead style={{ background: "#e6eef7" }}>
            <tr>
              <th>Customer Id</th>
              <th>Title</th>
              <th>First Name</th>
              <th>Middle Name</th>
              <th>Last Name</th>
              <th>Acc. Opening Date</th>
              <th>Date Of Birth</th>
            </tr>
          </thead>

          <tbody>
            {!loading && results.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>
                  {t("noRecords")}
                </td>
              </tr>
            )}

            {results.map((c) => (
              <tr
                key={c.customerId}
                onClick={() => {
                  setSelectedId(c.customerId);
                  onCustomerSelect && onCustomerSelect(c);
                }}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    selectedId === c.customerId ? "#ffd966" : "transparent"
                }}
              >
                <td>{c.customerId}</td>
                <td>{c.title}</td>
                <td className={isMarathi ? "shivaji-font" : ""}>{c.firstName}</td>
                <td className={isMarathi ? "shivaji-font" : ""}>{c.middleName}</td>
                <td className={isMarathi ? "shivaji-font" : ""}>{c.lastName}</td>
                <td>{c.accountOpenDate}</td>
                <td>{c.dateOfBirth}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BACK */}
      <button onClick={onBack} style={{ marginTop: 10 }}>
        {t("back")}
      </button>
    </div>
  );
};

export default CustomerSearch;
