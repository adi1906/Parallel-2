import React, { useState } from "react";
import "../../ComponentCss/UserRegister.css";

const initialUser = {
    adminPassword: "",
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

const UserRegister = () => {
    const [user, setUser] = useState(initialUser);

    const update = (field, value) => {
        setUser(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        console.log("Submitting user:", user);
        // TODO: send to backend
    };

    const handleNew = () => setUser(initialUser);
    const handleExit = () => window.location.href = "/navbar"; // or use navigate()

    return (
        <div className="user-master-wrapper">
            <h2>ADD NEW USER </h2>

            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                <label>
                    Administrative Password:
                    <input type="password" value={user.adminPassword} onChange={e => update("adminPassword", e.target.value)} />
                </label>

                <label>
                    Bank Name:
                    <input value={user.bankName} onChange={e => update("bankName", e.target.value)} />
                </label>

                <label>
                    Branch Name:
                    <input value={user.branchName} onChange={e => update("branchName", e.target.value)} />
                </label>

                <label>
                    User Number:
                    <input value={user.userNumber} onChange={e => update("userNumber", e.target.value)} />
                </label>

                <label>
                    Short Name:
                    <input value={user.shortName} onChange={e => update("shortName", e.target.value)} />
                </label>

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

                <label>
                    Mobile Number:
                    <input value={user.mobile} onChange={e => update("mobile", e.target.value)} />
                </label>

                <label>
                    Debit Amount Limit:
                    <input value={user.debitLimit} onChange={e => update("debitLimit", e.target.value)} />
                </label>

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


                <label>
                    Password:
                    <input type="password" value={user.password} onChange={e => update("password", e.target.value)} />
                </label>

                <label>
                    From Date:
                    <input type="date" value={user.fromDate} onChange={e => update("fromDate", e.target.value)} />
                </label>

                <label>
                    To Date:
                    <input type="date" value={user.toDate} onChange={e => update("toDate", e.target.value)} />
                </label>

                <label>
                    From Time:
                    <input type="time" value={user.fromTime} onChange={e => update("fromTime", e.target.value)} />
                </label>

                <label>
                    To Time:
                    <input type="time" value={user.toTime} onChange={e => update("toTime", e.target.value)} />
                </label>

                <label>
                    Allow for Extra Time:
                    <input type="checkbox" checked={user.allowExtraTime} onChange={e => update("allowExtraTime", e.target.checked)} />
                </label>

                <div className="button-row">
                    <button type="button" onClick={handleNew}>New</button>
                    <button type="button">Search</button>
                    <button type="submit">Update</button>
                    <button type="button">Delete</button>
                    <button type="button" onClick={handleExit}>Exit</button>
                </div>
            </form>
        </div>
    );
};

export default UserRegister;


