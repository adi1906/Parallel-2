import React, { useState } from "react";
import "../../ComponentCss/UserRegister.css";

const initialUser = {
  photo: null,
  bankName: "",
  branchName: "",
  userNumber: "",
  shortName: "",
  designation: "",
  userName: "",
  mobile: "",
  debitLimit: "",
  cashier: "No",
  teller: "No",
  password: "",
  fromDate: "",
  toDate: "",
  fromTime: "",
  toTime: "",
  allowExtraTime: false,
};

const ADMIN_SECRET = "admin123"; // replace with your real password

const UserRegister = () => {
  const [user, setUser] = useState(initialUser);
  const [step, setStep] = useState("locked"); // locked | admin | form
  const [adminPassword, setAdminPassword] = useState("");

  const update = (field, value) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    console.log("Submitting user:", user);
    // TODO: send to backend
  };

  const handleNew = () => {
    setUser(initialUser);
    setStep("admin"); // enable admin password input
    setAdminPassword("");
  };

  const handleExit = () => window.location.href = "/navbar";

  const checkAdminPassword = () => {
    if (adminPassword === ADMIN_SECRET) {
      setStep("form"); // unlock full form
    } else {
      alert("Invalid administrative password");
    }
  };

  return (
    <div className="user-master-wrapper">
      <h2>ADD NEW USER</h2>

      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
        {step === "admin" && (
          <div className="form-row">
            <label>
              Administrative Password:
              <input
                type="password"
                value={adminPassword}
                onChange={e => setAdminPassword(e.target.value)}
              />
            </label>
            <button type="button" onClick={checkAdminPassword}>Confirm</button>
          </div>
        )}

        {step === "form" && (
          <>
            <div className="form-row">
              <div className="photo-upload-section">
                <div className="photo-box" onClick={() => document.getElementById("photoInput").click()}>
                  {user.photo ? (
                    <img
                      src={user.photo}
                      alt="Passport"
                      className="photo-preview"
                      onClick={(e) => {
                        e.stopPropagation();
                        const confirmDownload = window.confirm("Do you want to download this photo?");
                        if (confirmDownload) {
                          const link = document.createElement("a");
                          link.href = user.photo;
                          link.download = "passport_photo.jpg";
                          link.click();
                        }
                      }}
                    />
                  ) : (
                    <span className="photo-placeholder">Click to select photo</span>
                  )}
                </div>
                <input
                  type="file"
                  id="photoInput"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = () => update("photo", reader.result);
                      reader.readAsDataURL(file);
                    }
                  }}
                />
                <button type="button" className="photo-button" onClick={() => document.getElementById("photoInput").click()}>
                  Photo <span className="required">*</span>
                </button>
              </div>
            </div>

            <div className="form-row">
              <label>
                Bank Name:
                <input value={user.bankName} onChange={e => update("bankName", e.target.value)} />
              </label>
              <label>
                Branch Name:
                <input value={user.branchName} onChange={e => update("branchName", e.target.value)} />
              </label>
            </div>

            <div className="form-row">
              <label>
                User Number:
                <input value={user.userNumber} onChange={e => update("userNumber", e.target.value)} />
              </label>
              <label>
                Short Name:
                <input value={user.shortName} onChange={e => update("shortName", e.target.value)} />
              </label>
            </div>

            <div className="form-row">
              <label>
                User Designation:
                <select value={user.designation} onChange={e => update("designation", e.target.value)}>
                  <option value="">Select</option>
                  <option value="A">SuperUser</option>
                  <option value="L">Clerk</option>
                  <option value="M">Manager</option>
                  <option value="C">Cashier</option>
                  <option value="O">Officer</option>
                </select>
              </label>
              <label>
                User Name:
                <input value={user.userName} onChange={e => update("userName", e.target.value)} />
              </label>
            </div>

            <div className="form-row">
              <label>
                Mobile Number:
                <input value={user.mobile} onChange={e => update("mobile", e.target.value)} />
              </label>
              <label>
                Debit Amount Limit:
                <input value={user.debitLimit} onChange={e => update("debitLimit", e.target.value)} />
              </label>
            </div>

            <div className="form-row">
              <label>
                Cashier:
                <select value={user.cashier} onChange={e => update("cashier", e.target.value)}>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </label>
              <label>
                Teller:
                <select value={user.teller} onChange={e => update("teller", e.target.value)}>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </label>
            </div>

            <div className="form-row">
              <label>
                Password:
                <input type="password" value={user.password} onChange={e => update("password", e.target.value)} />
              </label>
              <label>
                From Date:
                <input type="date" value={user.fromDate} onChange={e => update("fromDate", e.target.value)} />
              </label>
            </div>

            <div className="form-row">
              <label>
                To Date:
                <input type="date" value={user.toDate} onChange={e => update("toDate", e.target.value)} />
              </label>
              <label>
                From Time:
                <input type="time" value={user.fromTime} onChange={e => update("fromTime", e.target.value)} />
              </label>
            </div>

            <div className="form-row">
              <label>
                To Time:
                <input type="time" value={user.toTime} onChange={e => update("toTime", e.target.value)} />
              </label>
              <label>
                Allow for Extra Time:
                <input type="checkbox" checked={user.allowExtraTime} onChange={e => update("allowExtraTime", e.target.checked)} />
              </label>
            </div>
          </>
        )}

        <div className="button-row">
          <button type="button" onClick={handleNew}>New</button>
          <button type="button">Search</button>
          <button type="submit" disabled={step !== "form"}>Update</button>
          <button type="button">Delete</button>
          <button type="button" onClick={handleExit}>Exit</button>
        </div>
      </form>
    </div>
  );
};

export default UserRegister;
