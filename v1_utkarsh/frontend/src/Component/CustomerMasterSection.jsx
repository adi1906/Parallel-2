
// import { customerMasterSchema } from "../validation/schemas";
// import { validateObject } from "../validation/validator";
// import React, { useState, useRef, useEffect } from "react";


// const CustomerMasterSection = ({ data, onChange }) => {
//     const [errors, setErrors] = useState({});

//     const videoRef = useRef(null);
//     const streamRef = useRef(null);
//     const [cameraOpen, setCameraOpen] = useState(false);

//     const safe = {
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

//     const calculateAge = (dob) => {
//         if (!dob) return null;
//         const birth = new Date(dob);
//         const today = new Date();
//         let age = today.getFullYear() - birth.getFullYear();
//         const m = today.getMonth() - birth.getMonth();
//         if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
//         return age;
//     };

//     const update = (field, value) => {
//         const updated = { ...safe, [field]: value };
//         onChange(updated);
//         setErrors(validateObject(updated, customerMasterSchema));
//     };

//     const updateName = (part, value) => {
//         const updated = {
//             ...safe,
//             name: { ...safe.name, [part]: value }
//         };
//         onChange(updated);
//         setErrors(validateObject(updated, customerMasterSchema));
//     };

//     const handleDOBChange = (dob) => {
//         const age = calculateAge(dob);
//         const updated = {
//             ...safe,
//             dob,
//             minor: age !== null ? (age < 18 ? "Yes" : "No") : safe.minor
//         };
//         onChange(updated);
//         setErrors(validateObject(updated, customerMasterSchema));
//     };

//     const handleFileChange = (field, file) => {
//         if (!file) return;

//         const updated = {
//             ...safe,
//             [field]: file
//         };

//         onChange(updated);
//         setErrors(validateObject(updated, customerMasterSchema));
//     };

//     // const openCamera = async () => {
//     //     try {
//     //         const stream = await navigator.mediaDevices.getUserMedia({ video: true });
//     //         videoRef.current.srcObject = stream;
//     //         setCameraOpen(true);
//     //     } catch (err) {
//     //         alert("Camera access denied or not available");
//     //     }
//     // };

//     // const openCamera = async () => {
//     //     try {
//     //         const stream = await navigator.mediaDevices.getUserMedia({
//     //             video: { facingMode: "user" }
//     //         });

//     //         videoRef.current.srcObject = stream;
//     //         setCameraOpen(true);
//     //     } catch (err) {
//     //         console.error("Camera Error:", err.name, err.message);
//     //         alert(`Camera Error: ${err.name}`);
//     //     }
//     // };

//     const openCamera = async () => {
//         try {
//             const stream = await navigator.mediaDevices.getUserMedia({
//                 video: { facingMode: "user" }
//             });

//             streamRef.current = stream;
//             setCameraOpen(true); // render video first
//         } catch (err) {
//             console.error("Camera Error:", err.name, err.message);
//             alert(`Camera Error: ${err.name}`);
//         }
//     };

//     useEffect(() => {
//         if (cameraOpen && videoRef.current && streamRef.current) {
//             videoRef.current.srcObject = streamRef.current;
//         }
//     }, [cameraOpen]);

//     const capturePhoto = () => {
//         const video = videoRef.current;
//         const canvas = canvasRef.current;

//         canvas.width = video.videoWidth;
//         canvas.height = video.videoHeight;

//         const ctx = canvas.getContext("2d");
//         ctx.drawImage(video, 0, 0);

//         canvas.toBlob((blob) => {
//             const file = new File([blob], "photo.jpg", { type: "image/jpeg" });
//             handleFileChange("photo", file);
//         });

//         closeCamera();
//     };

//     // const closeCamera = () => {
//     //     const stream = videoRef.current?.srcObject;
//     //     stream?.getTracks().forEach(track => track.stop());
//     //     setCameraOpen(false);
//     // };

//     const closeCamera = () => {
//         if (streamRef.current) {
//             streamRef.current.getTracks().forEach(track => track.stop());
//         }
//         setCameraOpen(false);
//     };


//     return (
//         <div className="section">
//             <h3>Personal Information</h3>

//             {/*  Name */}
//             <div className="row">
//                 <label>
//                     First Name:
//                     <input
//                         value={safe.name.first}
//                         onChange={(e) => updateName("first", e.target.value)}
//                     />
//                     {errors?.name?.first && (
//                         <span className="error-text">{errors.name.first}</span>
//                     )}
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
//                     {errors?.name?.last && (
//                         <span className="error-text">{errors.name.last}</span>
//                     )}
//                 </label>
//             </div>

//             {/*  All other fields unchanged */}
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
//                 {errors.gender && <span className="error-text">{errors.gender}</span>}
//             </label>

//             {/* DOB */}
//             <label>
//                 Date of Birth:
//                 <input
//                     type="date"
//                     value={safe.dob}
//                     onChange={(e) => handleDOBChange(e.target.value)}
//                 />
//                 {errors.dob && <span className="error-text">{errors.dob}</span>}
//             </label>

//             {/* Minor */}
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
//                     {errors.phone && <span className="error-text">{errors.phone}</span>}
//                 </label>

//                 <label>
//                     Email:
//                     <input
//                         type="email"
//                         value={safe.email}
//                         onChange={(e) => update("email", e.target.value)}
//                     />
//                     {errors.email && <span className="error-text">{errors.email}</span>}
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
//                     {errors.pan && <span className="error-text">{errors.pan}</span>}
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
//                     {errors.aadhaar && <span className="error-text">{errors.aadhaar}</span>}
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
//             <label>                Religion:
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

//             {/* old Photo Upload */}

//             {/*  <label>
//                  Upload Photo:
//                  <input
//                      type="file"
//                      accept="image/*"
//                      onChange={(e) => update("photo", e.target.files[0])}
//                  />
//              </label> */}

//             {/* New  Photo Upload with Camera */}

//             {/* <label>
//                 Upload Photo:
//                 <div className="flex">
//                     <input
//                         type="file"
//                         accept="image/*"
//                         onChange={(e) => handleFileChange("photo", e.target.files[0])}
//                     />

//                     <label className="camera-btn">
//                         📷 Camera
//                         <input
//                             type="file"
//                             accept="image/*"
//                             capture="environment"
//                             hidden
//                             onChange={(e) => handleFileChange("photo", e.target.files[0])}
//                         />
//                     </label>
//                 </div>
//             </label> */}
//             {/* 
//             <label>
//                 Upload Photo:
//                 <div className="flex">
//                     <input
//                         type="file"
//                         accept="image/*"
//                         onChange={(e) => handleFileChange("photo", e.target.files[0])}
//                     />

//                     <button type="button" onClick={openCamera}>
//                         📷 Open Camera
//                     </button>
//                 </div>
//             </label>

//             {cameraOpen && (
//                 <div className="camera-box">
//                     <video ref={videoRef} autoPlay />
//                     <canvas ref={canvasRef} hidden />
//                     <div className="flex">
//                         <button type="button" onClick={capturePhoto}>Capture</button>
//                         <button type="button" onClick={closeCamera}>Cancel</button>
//                     </div>
//                 </div>
//             )} */}

//             <label>
//                 Upload Photo:
//                 <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => update("photo", e.target.files[0])}
//                 />

//                 <button type="button" onClick={openCamera}>
//                     📷 Open Camera
//                 </button>
//             </label>

//             {cameraOpen && (
//                 <div style={{ marginTop: "10px" }}>
//                     <video
//                         ref={videoRef}
//                         autoPlay
//                         playsInline
//                         width="250"
//                         height="200"
//                         style={{ borderRadius: "12px", border: "1px solid #ccc" }}
//                     />

//                     <div style={{ marginTop: "8px" }}>
//                         <button type="button" onClick={closeCamera}>
//                             ❌ Close
//                         </button>
//                     </div>
//                 </div>
//             )}

//             {/* Signature Upload */}
//             {/* <label>
//                 Upload Signature:
//                 <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => update("signature", e.target.files[0])}
//                 />
//             </label> */}

//             {/* Signature Upload */}

//             <label>
//                 Upload Signature:
//                 <div className="flex">
//                     {/* File Upload */}
//                     <input
//                         type="file"
//                         accept="image/*"
//                         onChange={(e) => handleFileChange("signature", e.target.files[0])}
//                     />

//                     {/* Camera Capture */}
//                     <input
//                         type="file"
//                         accept="image/*"
//                         capture="environment"
//                         onChange={(e) => handleFileChange("signature", e.target.files[0])}
//                     />
//                 </div>
//             </label>


//         </div>
//     );
// };

// export default CustomerMasterSection;

//---------------------------------------------------------------

// import React, { useState, useRef, useEffect } from "react";
// import { customerMasterSchema } from "../validation/schemas";
// import { validateObject } from "../validation/validator";

// const CustomerMasterSection = ({ data = {}, onChange }) => {
//     const [errors, setErrors] = useState({});

//     const videoRef = useRef(null);
//     const canvasRef = useRef(null);
//     const streamRef = useRef(null);
//     const [cameraOpen, setCameraOpen] = useState(false);

//     /* ---------------- SAFE DATA ---------------- */
//     const safe = {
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

//     /* ---------------- HELPERS ---------------- */
//     const calculateAge = (dob) => {
//         if (!dob) return null;
//         const birth = new Date(dob);
//         const today = new Date();
//         let age = today.getFullYear() - birth.getFullYear();
//         const m = today.getMonth() - birth.getMonth();
//         if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
//         return age;
//     };

//     const updateState = (updated) => {
//         onChange(updated);
//         setErrors(validateObject(updated, customerMasterSchema));
//     };

//     const update = (field, value) => {
//         updateState({ ...safe, [field]: value });
//     };

//     const updateName = (part, value) => {
//         updateState({
//             ...safe,
//             name: { ...safe.name, [part]: value }
//         });
//     };

//     const handleDOBChange = (dob) => {
//         const age = calculateAge(dob);
//         updateState({
//             ...safe,
//             dob,
//             minor: age !== null ? (age < 18 ? "Yes" : "No") : ""
//         });
//     };

//     const handleFileChange = (field, file) => {
//         if (!file) return;
//         updateState({ ...safe, [field]: file });
//     };

//     /* ---------------- CAMERA ---------------- */
//     const openCamera = async () => {
//         try {
//             const stream = await navigator.mediaDevices.getUserMedia({
//                 video: { facingMode: "user" }
//             });
//             streamRef.current = stream;
//             setCameraOpen(true);
//         } catch {
//             alert("Camera access denied or not available");
//         }
//     };

//     useEffect(() => {
//         if (cameraOpen && videoRef.current && streamRef.current) {
//             videoRef.current.srcObject = streamRef.current;
//         }
//     }, [cameraOpen]);

//     const capturePhoto = () => {
//         const video = videoRef.current;
//         const canvas = canvasRef.current;
//         if (!video || !canvas) return;

//         canvas.width = video.videoWidth;
//         canvas.height = video.videoHeight;
//         canvas.getContext("2d").drawImage(video, 0, 0);

//         canvas.toBlob(blob => {
//             if (!blob) return;
//             const file = new File([blob], "photo.jpg", { type: "image/jpeg" });
//             handleFileChange("photo", file);
//         }, "image/jpeg");

//         closeCamera();
//     };

//     const closeCamera = () => {
//         streamRef.current?.getTracks().forEach(track => track.stop());
//         streamRef.current = null;
//         setCameraOpen(false);
//     };

//     /* ---------------- UI ---------------- */
//     return (
//         <div className="section">
//             <h3>Customer Master</h3>

//             {/* NAME */}
//             <div className="row">
//                 <label>First Name<input value={safe.name.first} onChange={e => updateName("first", e.target.value)} /></label>
//                 <label>Middle Name<input value={safe.name.middle} onChange={e => updateName("middle", e.target.value)} /></label>
//                 <label>Last Name<input value={safe.name.last} onChange={e => updateName("last", e.target.value)} /></label>
//             </div>

//             <label>Guardian Name<input value={safe.guardianName} onChange={e => update("guardianName", e.target.value)} /></label>

//             <label>Gender
//                 <select value={safe.gender} onChange={e => update("gender", e.target.value)}>
//                     <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
//                 </select>
//             </label>

//             <label>DOB<input type="date" value={safe.dob} onChange={e => handleDOBChange(e.target.value)} /></label>
//             <label>Minor<input value={safe.minor} readOnly /></label>

//             <label>Parent Name<input value={safe.parentName} onChange={e => update("parentName", e.target.value)} /></label>
//             <label>Address<textarea value={safe.address} onChange={e => update("address", e.target.value)} /></label>

//             <div className="row">
//                 <label>Phone<input value={safe.phone} onChange={e => update("phone", e.target.value)} /></label>
//                 <label>Email<input value={safe.email} onChange={e => update("email", e.target.value)} /></label>
//             </div>

//             <label>Home Type
//                 <select value={safe.homeType} onChange={e => update("homeType", e.target.value)}>
//                     <option value="">Select</option><option>Owned</option><option>Rented</option>
//                 </select>
//             </label>

//             <div className="row">
//                 <label>PAN<input value={safe.pan} onChange={e => update("pan", e.target.value)} /></label>
//                 <label>GST<input value={safe.gst} onChange={e => update("gst", e.target.value)} /></label>
//                 <label>Aadhaar<input value={safe.aadhaar} onChange={e => update("aadhaar", e.target.value)} /></label>
//             </div>

//             <div className="row">
//                 <label>Email 1<input value={safe.email1} onChange={e => update("email1", e.target.value)} /></label>
//                 <label>Email 2<input value={safe.email2} onChange={e => update("email2", e.target.value)} /></label>
//             </div>

//             <label>Introducer
//                 <select value={safe.introducerId} onChange={e => update("introducerId", e.target.value)}>
//                     <option value="">Select</option><option>1001</option><option>1002</option>
//                 </select>
//             </label>

//             <label>Education
//                 <select value={safe.education} onChange={e => update("education", e.target.value)}>
//                     <option value="">Select</option><option>SSC</option><option>HSC</option><option>Graduate</option><option>Post Graduate</option>
//                 </select>
//             </label>

//             <label>Marital Status
//                 <select value={safe.maritalStatus} onChange={e => update("maritalStatus", e.target.value)}>
//                     <option value="">Select</option><option>Single</option><option>Married</option><option>Divorced</option>
//                 </select>
//             </label>

//             <label>Religion
//                 <select value={safe.religion} onChange={e => update("religion", e.target.value)}>
//                     <option value="">Select</option><option>Hindu</option><option>Muslim</option><option>Christian</option><option>Sikh</option>
//                 </select>
//             </label>

//             <div className="row">
//                 <label>Caste
//                     <select value={safe.caste} onChange={e => update("caste", e.target.value)}>
//                         <option value="">Select</option><option>General</option><option>OBC</option><option>SC</option><option>ST</option>
//                     </select>
//                 </label>
//                 <label>Sub Caste<input value={safe.subCaste} onChange={e => update("subCaste", e.target.value)} /></label>
//             </div>

//             <label>Blood Group
//                 <select value={safe.bloodGroup} onChange={e => update("bloodGroup", e.target.value)}>
//                     <option value="">Select</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
//                 </select>
//             </label>

//             {/* PHOTO */}
//             <label>
//                 Upload Photo
//                 <input type="file" accept="image/*" onChange={e => handleFileChange("photo", e.target.files[0])} />
//                 <button type="button" onClick={openCamera}>📷 Open Camera</button>
//             </label>

//             {cameraOpen && (
//                 <div>
//                     <video ref={videoRef} autoPlay playsInline width="250" />
//                     <canvas ref={canvasRef} hidden />
//                     <button type="button" onClick={capturePhoto}>Capture</button>
//                     <button type="button" onClick={closeCamera}>Cancel</button>
//                 </div>
//             )}

//             {/* SIGNATURE */}
//             <label>
//                 Upload Signature
//                 <input type="file" accept="image/*" onChange={e => handleFileChange("signature", e.target.files[0])} />
//             </label>
//         </div>
//     );
// };

// export default CustomerMasterSection;



//-------------------------------------------------------------------------

import React, { useState, useRef, useEffect } from "react";
import { customerMasterSchema } from "../validation/schemas";
import { validateObject } from "../validation/validator";

const CustomerMasterSection = ({ data = {}, onChange }) => {
    const [errors, setErrors] = useState({});
    const [photoPreview, setPhotoPreview] = useState(null);

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const streamRef = useRef(null);
    const [cameraOpen, setCameraOpen] = useState(false);

   

    /* ---------------- SAFE DATA ---------------- */
    const safe = {
        name: {
            first: data.name?.first || "",
            middle: data.name?.middle || "",
            last: data.name?.last || ""
        },
        fatherHusbandName: data.fatherHusbandName || "",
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

     const isMinor = safe.minor === "Yes";

    /* ---------------- HELPERS ---------------- */
    const validateAndUpdate = (updated) => {
        onChange(updated);
        setErrors(validateObject(updated, customerMasterSchema));
    };

    const update = (field, value) => {
        validateAndUpdate({ ...safe, [field]: value });
    };

    const updateState = (updated) => {
        onChange(updated);
        setErrors(validateObject(updated, customerMasterSchema));
    };

    const updateName = (part, value) => {
        validateAndUpdate({
            ...safe,
            name: { ...safe.name, [part]: value }
        });
    };

    const calculateAge = (dob) => {
        if (!dob) return "";
        const birth = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
        return age;
    };

    const handleDOBChange = (dob) => {
        const age = calculateAge(dob);
        validateAndUpdate({
            ...safe,
            dob,
            minor: age < 18 ? "Yes" : "No"
        });
    };

    useEffect(() => {
        if (!isMinor) {
            const updated = {
                ...safe,
                parentName: "",
                address: "",
                phone: "",
                email: ""
            };
            onChange(updated);
        }
    }, [isMinor]);



    /* ---------------- FILE HANDLING ---------------- */
    const handlePhotoFile = (file) => {
        if (!file) return;

        const previewUrl = URL.createObjectURL(file);
        setPhotoPreview(previewUrl);

        validateAndUpdate({
            ...safe,
            photo: file
        });
    };

    const removePhoto = () => {
        setPhotoPreview(null);
        validateAndUpdate({
            ...safe,
            photo: null
        });
    };

    const handleFileChange = (field, file) => {
        if (!file) return;
        updateState({ ...safe, [field]: file });
    };

    /* ---------------- CAMERA ---------------- */
    const openCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "user" }
            });
            streamRef.current = stream;
            setCameraOpen(true);
        } catch (err) {
            alert("Camera access denied or not available");
        }
    };



    useEffect(() => {
        if (cameraOpen && videoRef.current && streamRef.current) {
            videoRef.current.srcObject = streamRef.current;
        }
    }, [cameraOpen]);

    const capturePhoto = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (!video || !canvas) return;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0);

        canvas.toBlob((blob) => {
            if (!blob) return;
            const file = new File([blob], "photo.jpg", { type: "image/jpeg" });
            handlePhotoFile(file);
        }, "image/jpeg");

        closeCamera();
    };

    const closeCamera = () => {
        streamRef.current?.getTracks().forEach(track => track.stop());
        streamRef.current = null;
        setCameraOpen(false);
    };

    /* ---------------- UI ---------------- */
    return (
        <div className="section">
            <h3>Personal Information</h3>

            {/* NAME */}
            <div className="row">
                <label>First Name:
                    <input value={safe.name.first} onChange={e => updateName("first", e.target.value)} />
                </label>
                <label>Middle Name:
                    <input value={safe.name.middle} onChange={e => updateName("middle", e.target.value)} />
                </label>
                <label>Last Name:
                    <input value={safe.name.last} onChange={e => updateName("last", e.target.value)} />
                </label>
            </div>

            <label>Father/Husband Name:
                <input value={safe.fatherHusbandName} onChange={e => update("fatherHusbandName", e.target.value)} />
            </label>

            <label>Gender:
                <select value={safe.gender} onChange={e => update("gender", e.target.value)}>
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>
            </label>

            <label>Date of Birth:
                <input type="date" value={safe.dob} onChange={e => handleDOBChange(e.target.value)} />
            </label>

            <label>Minor:
                <input value={safe.minor} readOnly />
            </label>

            <label>Parent Name:
                <input value={safe.parentName} onChange={e => update("parentName", e.target.value)} disabled={!isMinor} />
            </label>

            <label>Address:
                <textarea value={safe.address} onChange={e => update("address", e.target.value)} disabled={!isMinor} />
            </label>

            <div className="row">
                <label>Phone No:
                    <input value={safe.phone} onChange={e => update("phone", e.target.value)} disabled={!isMinor} />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                </label>
                <label>Email:
                    <input type="email" value={safe.email} onChange={e => update("email", e.target.value)} disabled={!isMinor} />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </label>
            </div>

            <label>Home Type:
                <select value={safe.homeType} onChange={e => update("homeType", e.target.value)}>
                    <option value="">Select</option>
                    <option>Owned</option>
                    <option>Rented</option>
                </select>
            </label>

            <div className="row">
                <label>PAN Card No:
                    <input value={safe.pan} onChange={e => update("pan", e.target.value)} />
                </label>
                <label>GST No:
                    <input value={safe.gst} onChange={e => update("gst", e.target.value)} />
                </label>
                <label>Aadhaar No:
                    <input value={safe.aadhaar} onChange={e => update("aadhaar", e.target.value)} />
                </label>
            </div>

            <div className="row">
                <label>Email Id 1:
                    <input value={safe.email1} onChange={e => update("email1", e.target.value)} />
                </label>
                <label>Email Id 2:
                    <input value={safe.email2} onChange={e => update("email2", e.target.value)} />
                </label>
            </div>

            <label>Introducer ID:
                <select value={safe.introducerId} onChange={e => update("introducerId", e.target.value)}>
                    <option value="">Select</option>
                    <option>1001</option>
                    <option>1002</option>
                </select>
            </label>

            <label>Education:
                <select value={safe.education} onChange={e => update("education", e.target.value)}>
                    <option value="">Select</option>
                    <option>SSC</option>
                    <option>HSC</option>
                    <option>Graduate</option>
                    <option>Post Graduate</option>
                </select>
            </label>

            <label>Marital Status:
                <select value={safe.maritalStatus} onChange={e => update("maritalStatus", e.target.value)}>
                    <option value="">Select</option>
                    <option>Single</option>
                    <option>Married</option>
                    <option>Divorced</option>
                </select>
            </label>

            <label>Religion:
                <select value={safe.religion} onChange={e => update("religion", e.target.value)}>
                    <option value="">Select</option>
                    <option>Hindu</option>
                    <option>Muslim</option>
                    <option>Christian</option>
                    <option>Sikh</option>
                </select>
            </label>

            <div className="row">
                <label>Caste:
                    <select value={safe.caste} onChange={e => update("caste", e.target.value)}>
                        <option value="">Select</option>
                        <option>General</option>
                        <option>OBC</option>
                        <option>SC</option>
                        <option>ST</option>
                    </select>
                </label>
                <label>Sub Caste:
                    <input value={safe.subCaste} onChange={e => update("subCaste", e.target.value)} />
                </label>
            </div>

            <label>Blood Group:
                <select value={safe.bloodGroup} onChange={e => update("bloodGroup", e.target.value)}>
                    <option value="">Select</option>
                    <option>A+</option><option>A-</option>
                    <option>B+</option><option>B-</option>
                    <option>O+</option><option>O-</option>
                    <option>AB+</option><option>AB-</option>
                </select>
            </label>

            {/* PHOTO */}
            <label>
                Upload Photo
                <input type="file" accept="image/*" onChange={e => handlePhotoFile(e.target.files[0])} />

                {/* <button type="button" onClick={openCamera}>📷 Open Camera</button> */}

                <div className="photo-actions">
                    <button type="button" onClick={openCamera}>📷 Open Camera</button>
                </div>
            </label>
            {/* 
            {photoPreview && (
                <div>
                    <img src={photoPreview} alt="Preview" width="150" />
                    <button type="button" onClick={removePhoto}>❌ Remove</button>
                </div>
            )}

            {cameraOpen && (
                <div>
                    <video ref={videoRef} autoPlay playsInline width="250" />
                    <canvas ref={canvasRef} hidden />
                    <button type="button" onClick={capturePhoto}>Capture</button>
                    <button type="button" onClick={closeCamera}>Cancel</button>
                </div>
            )}
     */}

            {photoPreview && (
                <div className="image-preview">
                    <img src={photoPreview} alt="Preview" />
                    <button type="button" className="remove-btn" onClick={removePhoto}>
                        ❌ Remove
                    </button>
                </div>
            )}

            {cameraOpen && (
                <div className="camera-box">
                    <video ref={videoRef} autoPlay playsInline />
                    <canvas ref={canvasRef} hidden />
                    <div className="camera-buttons">
                        <button type="button" className="capture-btn" onClick={capturePhoto}>
                            Capture
                        </button>
                        <button type="button" className="remove-btn" onClick={closeCamera}>
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* SIGNATURE */}
            <label>
                Upload Signature
                <input type="file" accept="image/*" onChange={e => handleFileChange("signature", e.target.files[0])} />
            </label>

        </div>

    );
};

export default CustomerMasterSection;
