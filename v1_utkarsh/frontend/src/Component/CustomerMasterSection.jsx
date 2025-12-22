
// import React from "react";
// import { useState } from "react";
// import { customerMasterSchema } from "../validation/schemas";
// import { validateObject } from "../validation/validator";


// const CustomerMasterSection = ({ data = {}, onChange }) => {

//     const [errors, setErrors] = useState({});


//     const validateSection = () => {
//         const validationErrors = validateObject(safe, customerMasterSchema);
//         setErrors(validationErrors);
//         return validationErrors;
//     };

//     //  Age calculator
//     const calculateAge = (dob) => {
//         if (!dob) return null;
//         const birth = new Date(dob);
//         const today = new Date();

//         let age = today.getFullYear() - birth.getFullYear();
//         const m = today.getMonth() - birth.getMonth();

//         if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
//             age--;
//         }

//         return age;
//     };

//     //  Safe defaults (NO overwriting DOB)
//     const safe = {
//         customerType: data.customerType || "Individual",
//         customerId: data.customerId || "",
//         name: {
//             first: data.name?.first || "",
//             middle: data.name?.middle || "",
//             last: data.name?.last || ""
//         },
//         guardianName: data.guardianName || "",
//         gender: data.gender || "",
//         dob: data.dob || "",
//         minor: data.minor || "",
//         parentName: data.parentName || "",
//         address: data.address || "",
//         phone: data.phone || "",
//         email: data.email || "",
//         homeType: data.homeType || "",
//         pan: data.pan || "",
//         gst: data.gst || "",
//         aadhaar: data.aadhaar || "",
//         email1: data.email1 || "",
//         email2: data.email2 || "",
//         introducerId: data.introducerId || "",
//         education: data.education || "",
//         maritalStatus: data.maritalStatus || "",
//         religion: data.religion || "",
//         caste: data.caste || "",
//         subCaste: data.subCaste || "",
//         bloodGroup: data.bloodGroup || "",
//         photo: data.photo || null,
//         signature: data.signature || null
//     };

//     const update = (field, value) => {
//         onChange({ ...safe, [field]: value });
//     };

//     const updateName = (part, value) => {
//         onChange({
//             ...safe,
//             name: { ...safe.name, [part]: value }
//         });
//     };

//     const validateDOB = (dob) => {
//         const error = {};

//         if (!dob) {
//             error.dob = "Date of birth is required";
//             return error;
//         }

//         const age = calculateAge(dob);

//         if (age < 0) {
//             error.dob = "Date of birth cannot be in the future";
//         } else if (age > 120) {
//             error.dob = "Invalid age";
//         }

//         return error;
//     };


//     return (
//         <div className="section">
//             <h3>Customer Master</h3>

//             {/* Customer Type */}
//             <label>
//                 Customer Type:
//                 <select
//                     value={safe.customerType}
//                     onChange={(e) => update("customerType", e.target.value)}
//                 >
//                     <option value="Individual">Individual</option>
//                     <option value="Company">Company</option>
//                 </select>
//             </label>

//             {/* Customer ID */}
//             <label>
//                 Customer ID:
//                 <input
//                     type="text"
//                     value={safe.customerId}
//                     onChange={(e) => update("customerId", e.target.value)}
//                 />
//             </label>

//             {/* Name */}
//             <div className="row">
//                 <label>
//                     First Name:
//                     <input
//                         value={safe.name.first}
//                         onChange={(e) => updateName("first", e.target.value)}
//                     />
//                 </label>

//                 <label>
//                     Middle Name:
//                     <input
//                         value={safe.name.middle}
//                         onChange={(e) => updateName("middle", e.target.value)}
//                     />
//                 </label>

//                 <label>
//                     Last Name:
//                     <input
//                         value={safe.name.last}
//                         onChange={(e) => updateName("last", e.target.value)}
//                     />
//                 </label>
//             </div>

//             {/* Guardian Name */}
//             <label>
//                 Father/Husband Name:
//                 <input
//                     value={safe.guardianName}
//                     onChange={(e) => update("guardianName", e.target.value)}
//                 />
//             </label>

//             {/* Gender */}
//             <label>
//                 Gender:
//                 <select
//                     value={safe.gender}
//                     onChange={(e) => update("gender", e.target.value)}
//                 >
//                     <option value="">Select</option>
//                     <option>Male</option>
//                     <option>Female</option>
//                     <option>Other</option>
//                 </select>
//             </label>

//             {/*  DOB with auto-minor logic */}
//             <label>
//                 Date of Birth:
//                 <input
//                     type="date"
//                     value={safe.dob}
//                     onChange={(e) => {
//                         const dob = e.target.value;
//                         const age = calculateAge(dob);

//                         //  Validate DOB
//                         const validation = validateDOB(dob);
//                         setErrors(validation);

//                         //  Update DOB + minor in one go
//                         const updated = {
//                             ...safe,
//                             dob,
//                             minor: age !== null ? (age < 18 ? "Yes" : "No") : safe.minor
//                         };

//                         onChange(updated);
//                     }}
//                 />

//                 {/*  Show validation message */}
//                 {errors.dob && (
//                     <span style={{ color: "red", fontSize: "12px" }}>{errors.dob}</span>
//                 )}
//             </label>


//             {/*  Minor (read-only) */}
//             <label>
//                 Minor:
//                 <input
//                     type="text"
//                     value={safe.minor}
//                     readOnly
//                     style={{ background: "#f3f3f3", cursor: "not-allowed" }}
//                 />
//             </label>

//             {/* Parent Name */}
//             <label>
//                 Parent Name:
//                 <input
//                     value={safe.parentName}
//                     onChange={(e) => update("parentName", e.target.value)}
//                 />
//             </label>

//             {/* Address */}
//             <label>
//                 Address:
//                 <textarea
//                     value={safe.address}
//                     onChange={(e) => update("address", e.target.value)}
//                 />
//             </label>

//             {/* Contact */}
//             <div className="row">
//                 <label>
//                     Phone No:
//                     <input
//                         value={safe.phone}
//                         onChange={(e) => update("phone", e.target.value)}
//                     />
//                 </label>

//                 <label>
//                     Email:
//                     <input
//                         type="email"
//                         value={safe.email}
//                         onChange={(e) => update("email", e.target.value)}
//                     />
//                 </label>
//             </div>

//             {/* Home Type */}
//             <label>
//                 Home:
//                 <select
//                     value={safe.homeType}
//                     onChange={(e) => update("homeType", e.target.value)}
//                 >
//                     <option value="">Select</option>
//                     <option>Owned</option>
//                     <option>Rented</option>
//                 </select>
//             </label>

//             {/* PAN / GST / Aadhaar */}
//             <div className="row">
//                 <label>
//                     PAN Card No:
//                     <input
//                         value={safe.pan}
//                         onChange={(e) => update("pan", e.target.value)}
//                     />
//                 </label>

//                 <label>
//                     GST No:
//                     <input
//                         value={safe.gst}
//                         onChange={(e) => update("gst", e.target.value)}
//                     />
//                 </label>

//                 <label>
//                     Aadhaar No:
//                     <input
//                         value={safe.aadhaar}
//                         onChange={(e) => update("aadhaar", e.target.value)}
//                     />
//                 </label>
//             </div>

//             {/* Additional Emails */}
//             <div className="row">
//                 <label>
//                     Email ID 1:
//                     <input
//                         value={safe.email1}
//                         onChange={(e) => update("email1", e.target.value)}
//                     />
//                 </label>

//                 <label>
//                     Email ID 2:
//                     <input
//                         value={safe.email2}
//                         onChange={(e) => update("email2", e.target.value)}
//                     />
//                 </label>
//             </div>

//             {/* Introducer */}
//             <label>
//                 Introducer ID:
//                 <select
//                     value={safe.introducerId}
//                     onChange={(e) => update("introducerId", e.target.value)}
//                 >
//                     <option value="">Select</option>
//                     <option>1001</option>
//                     <option>1002</option>
//                 </select>
//             </label>

//             {/* Education */}
//             <label>
//                 Education:
//                 <select
//                     value={safe.education}
//                     onChange={(e) => update("education", e.target.value)}
//                 >
//                     <option value="">Select</option>
//                     <option>SSC</option>
//                     <option>HSC</option>
//                     <option>Graduate</option>
//                     <option>Post Graduate</option>
//                 </select>
//             </label>

//             {/* Marital Status */}
//             <label>
//                 Marital Status:
//                 <select
//                     value={safe.maritalStatus}
//                     onChange={(e) => update("maritalStatus", e.target.value)}
//                 >
//                     <option value="">Select</option>
//                     <option>Single</option>
//                     <option>Married</option>
//                     <option>Divorced</option>
//                 </select>
//             </label>

//             {/* Religion */}
//             <label>
//                 Religion:
//                 <select
//                     value={safe.religion}
//                     onChange={(e) => update("religion", e.target.value)}
//                 >
//                     <option value="">Select</option>
//                     <option>Hindu</option>
//                     <option>Muslim</option>
//                     <option>Christian</option>
//                     <option>Sikh</option>
//                 </select>
//             </label>

//             {/* Caste */}
//             <div className="row">
//                 <label>
//                     Caste:
//                     <select
//                         value={safe.caste}
//                         onChange={(e) => update("caste", e.target.value)}
//                     >
//                         <option value="">Select</option>
//                         <option>General</option>
//                         <option>OBC</option>
//                         <option>SC</option>
//                         <option>ST</option>
//                     </select>
//                 </label>

//                 <label>
//                     Sub Caste:
//                     <input
//                         value={safe.subCaste}
//                         onChange={(e) => update("subCaste", e.target.value)}
//                     />
//                 </label>
//             </div>

//             {/* Blood Group */}
//             <label>
//                 Blood Group:
//                 <select
//                     value={safe.bloodGroup}
//                     onChange={(e) => update("bloodGroup", e.target.value)}
//                 >
//                     <option value="">Select</option>
//                     <option>A+</option>
//                     <option>A-</option>
//                     <option>B+</option>
//                     <option>B-</option>
//                     <option>O+</option>
//                     <option>O-</option>
//                     <option>AB+</option>
//                     <option>AB-</option>
//                 </select>
//             </label>

//             {/* Photo Upload */}
//             <label>
//                 Upload Photo:
//                 <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => update("photo", e.target.files[0])}
//                 />
//             </label>

//             {/* Signature Upload */}
//             <label>
//                 Upload Signature:
//                 <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => update("signature", e.target.files[0])}
//                 />
//             </label>
//         </div>
//     );
// };

// export default CustomerMasterSection;


import React, { useState } from "react";
import { customerMasterSchema } from "../validation/schemas";
import { validateObject } from "../validation/validator";

const CustomerMasterSection = ({ data, onChange }) => {
    const [errors, setErrors] = useState({});

    const safe = {
        name: {
            first: data.name?.first || "",
            middle: data.name?.middle || "",
            last: data.name?.last || ""
        },
        guardianName: data.guardianName || "",
        gender: data.gender || "",
        dob: data.dob || "",
        minor: data.minor || "",
        parentName: data.parentName || "",
        address: data.address || "",
        phone: data.phone || "",
        email: data.email || "",
        homeType: data.homeType || "",
        pan: data.pan || "",
        gst: data.gst || "",
        aadhaar: data.aadhaar || "",
        email1: data.email1 || "",
        email2: data.email2 || "",
        introducerId: data.introducerId || "",
        education: data.education || "",
        maritalStatus: data.maritalStatus || "",
        religion: data.religion || "",
        caste: data.caste || "",
        subCaste: data.subCaste || "",
        bloodGroup: data.bloodGroup || "",
        photo: data.photo || null,
        signature: data.signature || null
    };

    const calculateAge = (dob) => {
        if (!dob) return null;
        const birth = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
        return age;
    };

    const update = (field, value) => {
        const updated = { ...safe, [field]: value };
        onChange(updated);
        setErrors(validateObject(updated, customerMasterSchema));
    };

    const updateName = (part, value) => {
        const updated = {
            ...safe,
            name: { ...safe.name, [part]: value }
        };
        onChange(updated);
        setErrors(validateObject(updated, customerMasterSchema));
    };

    const handleDOBChange = (dob) => {
        const age = calculateAge(dob);
        const updated = {
            ...safe,
            dob,
            minor: age !== null ? (age < 18 ? "Yes" : "No") : safe.minor
        };
        onChange(updated);
        setErrors(validateObject(updated, customerMasterSchema));
    };

    return (
        <div className="section">
            <h3>Personal Information</h3>

            {/* ✅ Name */}
            <div className="row">
                <label>
                    First Name:
                    <input
                        value={safe.name.first}
                        onChange={(e) => updateName("first", e.target.value)}
                    />
                    {errors?.name?.first && (
                        <span className="error-text">{errors.name.first}</span>
                    )}
                </label>

                <label>
                    Middle Name:
                    <input
                        value={safe.name.middle}
                        onChange={(e) => updateName("middle", e.target.value)}
                    />
                </label>

                <label>
                    Last Name:
                    <input
                        value={safe.name.last}
                        onChange={(e) => updateName("last", e.target.value)}
                    />
                    {errors?.name?.last && (
                        <span className="error-text">{errors.name.last}</span>
                    )}
                </label>
            </div>

            {/* ✅ All other fields unchanged */}
            {/* Guardian Name */}
            <label>
                Father/Husband Name:
                <input
                    value={safe.guardianName}
                    onChange={(e) => update("guardianName", e.target.value)}
                />
            </label>

            {/* Gender */}
            <label>
                Gender:
                <select
                    value={safe.gender}
                    onChange={(e) => update("gender", e.target.value)}
                >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>
                {errors.gender && <span className="error-text">{errors.gender}</span>}
            </label>

            {/* DOB */}
            <label>
                Date of Birth:
                <input
                    type="date"
                    value={safe.dob}
                    onChange={(e) => handleDOBChange(e.target.value)}
                />
                {errors.dob && <span className="error-text">{errors.dob}</span>}
            </label>

            {/* Minor */}
            <label>
                Minor:
                <input
                    type="text"
                    value={safe.minor}
                    readOnly
                    style={{ background: "#f3f3f3", cursor: "not-allowed" }}
                />
            </label>

            {/* Parent Name */}
            <label>
                Parent Name:
                <input
                    value={safe.parentName}
                    onChange={(e) => update("parentName", e.target.value)}
                />
            </label>

            {/* Address */}
            <label>
                Address:
                <textarea
                    value={safe.address}
                    onChange={(e) => update("address", e.target.value)}
                />
            </label>

            {/* Contact */}
            <div className="row">
                <label>
                    Phone No:
                    <input
                        value={safe.phone}
                        onChange={(e) => update("phone", e.target.value)}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                </label>

                <label>
                    Email:
                    <input
                        type="email"
                        value={safe.email}
                        onChange={(e) => update("email", e.target.value)}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </label>
            </div>

            {/* Home Type */}
            <label>
                Home:
                <select
                    value={safe.homeType}
                    onChange={(e) => update("homeType", e.target.value)}
                >
                    <option value="">Select</option>
                    <option>Owned</option>
                    <option>Rented</option>
                </select>
            </label>

            {/* PAN / GST / Aadhaar */}
            <div className="row">
                <label>
                    PAN Card No:
                    <input
                        value={safe.pan}
                        onChange={(e) => update("pan", e.target.value)}
                    />
                    {errors.pan && <span className="error-text">{errors.pan}</span>}
                </label>

                <label>
                    GST No:
                    <input
                        value={safe.gst}
                        onChange={(e) => update("gst", e.target.value)}
                    />
                </label>

                <label>
                    Aadhaar No:
                    <input
                        value={safe.aadhaar}
                        onChange={(e) => update("aadhaar", e.target.value)}
                    />
                    {errors.aadhaar && <span className="error-text">{errors.aadhaar}</span>}
                </label>
            </div>

            {/* Additional Emails */}
            <div className="row">
                <label>
                    Email ID 1:
                    <input
                        value={safe.email1}
                        onChange={(e) => update("email1", e.target.value)}
                    />
                </label>

                <label>
                    Email ID 2:
                    <input
                        value={safe.email2}
                        onChange={(e) => update("email2", e.target.value)}
                    />
                </label>
            </div>

            {/* Introducer */}
            <label>
                Introducer ID:
                <select
                    value={safe.introducerId}
                    onChange={(e) => update("introducerId", e.target.value)}
                >
                    <option value="">Select</option>
                    <option>1001</option>
                    <option>1002</option>
                </select>
            </label>

            {/* Education */}
            <label>
                Education:
                <select
                    value={safe.education}
                    onChange={(e) => update("education", e.target.value)}
                >
                    <option value="">Select</option>
                    <option>SSC</option>
                    <option>HSC</option>
                    <option>Graduate</option>
                    <option>Post Graduate</option>
                </select>
            </label>

            {/* Marital Status */}
            <label>
                Marital Status:
                <select
                    value={safe.maritalStatus}
                    onChange={(e) => update("maritalStatus", e.target.value)}
                >
                    <option value="">Select</option>
                    <option>Single</option>
                    <option>Married</option>
                    <option>Divorced</option>
                </select>
            </label>

            {/* Religion */}
            <label>                Religion:
                <select
                    value={safe.religion}
                    onChange={(e) => update("religion", e.target.value)}
                >
                    <option value="">Select</option>
                    <option>Hindu</option>
                    <option>Muslim</option>
                    <option>Christian</option>
                    <option>Sikh</option>
                </select>
            </label>

            {/* Caste */}
            <div className="row">
                <label>
                    Caste:
                    <select
                        value={safe.caste}
                        onChange={(e) => update("caste", e.target.value)}
                    >
                        <option value="">Select</option>
                        <option>General</option>
                        <option>OBC</option>
                        <option>SC</option>
                        <option>ST</option>
                    </select>
                </label>

                <label>
                    Sub Caste:
                    <input
                        value={safe.subCaste}
                        onChange={(e) => update("subCaste", e.target.value)}
                    />
                </label>
            </div>

            {/* Blood Group */}
            <label>
                Blood Group:
                <select
                    value={safe.bloodGroup}
                    onChange={(e) => update("bloodGroup", e.target.value)}
                >
                    <option value="">Select</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>O+</option>
                    <option>O-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                </select>
            </label>

            {/* Photo Upload */}
            <label>
                Upload Photo:
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => update("photo", e.target.files[0])}
                />
            </label>

            {/* Signature Upload */}
            <label>
                Upload Signature:
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => update("signature", e.target.files[0])}
                />
            </label>
        </div>
    );
};

export default CustomerMasterSection;
