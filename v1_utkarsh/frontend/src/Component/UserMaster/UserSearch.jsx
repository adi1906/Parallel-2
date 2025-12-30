
//========== in above component when trying to search map error is giving ============================

import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const UserSearch = ({ onBack, onUserSelect }) => {
  const [searchBy, setSearchBy] = useState("By User_ID");
  const [searchValue, setSearchValue] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  // const { t } = useTranslation();
  const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";
  const handleNew = () => {
    setSearchValue("");
    setResults([]);
  };

  const handleSearch = async () => {
    if (!searchValue.trim()) {
      alert("Please enter a value to search");
      return;
    }

    setLoading(true);
    try {
      let url = "";
      if (searchBy === "By User_ID") {
        url = `http://localhost:8181/users/v1/userid/${encodeURIComponent(searchValue)}`;
      } else {
        url = `http://localhost:8181/users/v1/username/${encodeURIComponent(searchValue)}`;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch users");

      const data = await res.json();

      console.log("Fetched data:", data);

      // 🔹 Keep all functionality, just normalize to array
      if (Array.isArray(data)) {
        setResults(data);
      } else if (data) {
        setResults([data]); // wrap single object
      } else {
        setResults([]);
      }

    } catch (err) {
      alert(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  // return (
  //   <div style={{ padding: 20 }}>
  //     <div
  //       style={{
  //         marginBottom: 15,
  //         display: "flex",
  //         alignItems: "center",
  //         gap: "10px",
  //       }}
  //     >
  //       <label>
  //         Find:
  //         <select
  //           value={searchBy}
  //           onChange={(e) => setSearchBy(e.target.value)}
  //           style={{ marginLeft: 5 }}
  //         >
  //           <option>By User_ID</option>
  //           <option>By User_Name</option>
  //         </select>
  //       </label>
  //       <input
  //         type="text"
  //         value={searchValue}
  //         placeholder={`Enter ${searchBy === "By User_ID" ? "User ID" : "User Name"}`}
  //         onChange={(e) => setSearchValue(e.target.value)}
  //         style={{ flex: 1, padding: 5 }}
  //       />
  //       <button onClick={handleNew}>New</button>
  //       <button onClick={handleSearch} disabled={loading}>
  //         {loading ? "Searching..." : "Search"}
  //       </button>
  //     </div>

  //     <div style={{ maxHeight: 300, overflowY: "auto", border: "1px solid #ccc" }}>
  //       <table
  //         width="100%"
  //         cellPadding="5"
  //         border="1"
  //         style={{ borderCollapse: "collapse" }}
  //       >
  //         <thead style={{ backgroundColor: "#f0f0f0" }}>
  //           <tr>
  //             <th>Bank Name</th>
  //             <th>Branch Name</th>
  //             <th>ID</th>
  //             <th>Short Name</th>
  //             <th>User Designation</th>
  //             <th>User Name</th>
  //             <th>Mobile Number</th>
  //           </tr>
  //         </thead>
  //         <tbody>
  //           {results.length === 0 && !loading && (
  //             <tr>
  //               <td colSpan={7} style={{ textAlign: "center" }}>
  //                 No records found.
  //               </td>
  //             </tr>
  //           )}
            
  //           {results.map((u) => (
  //             <tr
  //               key={u.cuserId}
  //               onClick={() => onUserSelect(u)}
  //               style={{ cursor: "pointer" }}
  //               title="Click to select this user"
  //             >
  //               <td>{u.cbankId}</td>
  //               <td>{u.cbranId}</td>
  //               <td>{u.cuserId}</td>
  //               <td>{u.cuserinit}</td>
  //               <td>{u.cuserStat}</td>
  //               <td>{u.cuserName}</td>
  //               <td>{u.mobno}</td>
  //             </tr>
  //           ))}

  //         </tbody>
  //       </table>
  //     </div>

  //     <button onClick={onBack} style={{ marginTop: 15 }}>
  //       Back
  //     </button>
  //   </div>
  // );

  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 15, display: "flex", alignItems: "center", gap: "10px" }}>
        <label>
          {t("find")}:
          <select value={searchBy} onChange={(e) => setSearchBy(e.target.value)} style={{ marginLeft: 5 }}>
            <option>{t("byUserId")}</option>
            <option>{t("byUserName")}</option>
          </select>
        </label>
        <input
          type="text"
          // className={isMarathi ? "shivaji-font" : ""}
          value={searchValue}
          placeholder={searchBy === t("byUserId") ? t("enterUserId") : t("enterUserName")}
          onChange={(e) => setSearchValue(e.target.value)}
          style={{ flex: 1, padding: 5 }}
        />
        <button onClick={handleNew}>{t("new")}</button>
        <button onClick={handleSearch} disabled={loading}>
          {loading ? t("searching") : t("search")}
        </button>
      </div>

      <div style={{ maxHeight: 300, overflowY: "auto", border: "1px solid #ccc" }}>
        <table width="100%" cellPadding="5" border="1" style={{ borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#f0f0f0" }}>
            <tr>
              <th>{t("bankNameCol")}</th>
              <th>{t("branchNameCol")}</th>
              <th>{t("idCol")}</th>
              <th>{t("shortNameCol")}</th>
              <th>{t("designationCol")}</th>
              <th>{t("userNameCol")}</th>
              <th>{t("mobileCol")}</th>
            </tr>
          </thead>
          <tbody>
            {results.length === 0 && !loading && (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>
                  {t("noRecords")}
                </td>
              </tr>
            )}

            {results.map((u) => (
              <tr key={u.cuserId} onClick={() => onUserSelect(u)} style={{ cursor: "pointer" }} title={t("clickToSelect")}>
                <td>{u.cbankId}</td>
                <td>{u.cbranId}</td>
                <td>{u.cuserId}</td>
                <td>{u.cuserInit}</td>
                <td>{u.cuserStat}</td>
                <td>{u.cuserName}</td>
                <td>{u.mobno}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button onClick={onBack} style={{ marginTop: 15 }}>
        {t("back")}
      </button>
    </div>
  );
};


export default UserSearch;
