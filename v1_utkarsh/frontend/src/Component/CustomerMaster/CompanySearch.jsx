import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const CompanySearch = ({ onBack, onCompanySelect }) => {
  const { i18n, t } = useTranslation();
  const isMarathi = i18n.language === "mr";


  const [searchValue, setSearchValue] = useState("");
  const [allCompanies, setAllCompanies] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [searchBy, setSearchBy] = useState("id");


  // Fetch companies
  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:8181/customers/v1/fullCompany");
        if (!res.ok) throw new Error("Failed to fetch companies");
        const data = await res.json();
        setAllCompanies(data);
        setResults(data);
      } catch (e) {
        alert(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  // Filter companies == This Works fine
  // useEffect(() => {
  //   const filtered = allCompanies.filter((c) => {
  //     if (!searchValue.trim()) return true;

  //     if (searchBy === "companyId") {
  //       const cid = String(c.companyId || "").replace(/^0+/, "");
  //       const val = searchValue.replace(/^0+/, "");
  //       return cid === val;
  //     }

  //     if (searchBy === "companyName") {
  //       const name = c.name || "";
  //       return name.toLowerCase().includes(searchValue.toLowerCase());
  //     }

  //     return true;
  //   });

  //   setResults(filtered);
  // }, [searchBy, searchValue, allCompanies]);

  //Added Company & customer
 useEffect(() => {
  const filtered = allCompanies.filter((c) => {
    if (!searchValue.trim()) return true;

    if (searchBy === "id") {
      return String(c.customerId || "")
        .replace(/^0+/, "")
        .includes(searchValue.replace(/^0+/, ""));
    }

    if (searchBy === "name") {
      return (c.companyName || "")
        .toLowerCase()
        .includes(searchValue.toLowerCase());
    }

    return true;
  });

  setResults(filtered);
}, [searchBy, searchValue, allCompanies]);


  const handleNew = () => {
    setSearchValue("");
  };

  return (
    <div>
      {/* Search bar */}
      <div>
        <label>
          {t("search")}
          <select value={searchBy} onChange={(e) => setSearchBy(e.target.value)}>
            <option value="id">{t("companyId")}</option>
            <option value="name">{t("companyName")}</option>
          </select>
        </label>

        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className={isMarathi ? "shivaji-font" : ""}
        />

        <button onClick={handleNew}>{t("new")}</button>
      </div>

      {/* Table */}
      <div>
        <table>
          <thead>
            <tr>
              <th>{t("companyId")}</th>
              <th>{t("companyName")}</th>
              <th>{t("constitution")}</th>
              <th>{t("natureOfBusiness")}</th>
              <th>{t("dateOfEstablishment")}</th>
            </tr>
          </thead>
          <tbody>
            {!loading && results.length === 0 && (
              <tr>
                <td colSpan={5}>{t("noRecords")}</td>
              </tr>
            )}

            {results.map((c) => (
              <tr
                key={c.companyId}
                onClick={() => {
                  setSelectedId(c.companyId);
                  onCompanySelect && onCompanySelect(c);
                }}
              >
                <td>{c.customerId}</td>
                <td className={isMarathi ? "shivaji-font" : ""}>{c.companyName}</td>
                <td>{c.constitutionType}</td>
                <td>{c.natureOfBusiness}</td>
                <td>{c.dateOfEstablishment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Back */}
      <button onClick={onBack}>{t("back")}</button>
    </div>
  );
};

export default CompanySearch;
