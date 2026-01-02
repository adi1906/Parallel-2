import React, { useState, useRef, useEffect } from "react";
import { customerMasterSchema } from "../../validation/schemas";
import { validateObject } from "../../validation/validator";
import { useTranslation } from "react-i18next";

const CustomerMasterSection = ({ data = {}, onChange }) => {
    const [errors, setErrors] = useState({});
    const [photoPreview, setPhotoPreview] = useState(null);

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const streamRef = useRef(null);
    const [cameraOpen, setCameraOpen] = useState(false);
    const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";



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
    // const handlePhotoFile = (file) => {
    //     if (!file) return;

    //     const previewUrl = URL.createObjectURL(file);
    //     setPhotoPreview(previewUrl);

    //     validateAndUpdate({
    //         ...safe,
    //         photo: file
    //     });
    // };

    const removePhoto = () => {
        setPhotoPreview(null);
        validateAndUpdate({
            ...safe,
            photo: null
        });
    };

    // const handleFileChange = (field, file) => {
    //     if (!file) return;
    //     updateState({ ...safe, [field]: file });
    // };


    const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    // reader.onload = () => resolve(reader.result);
     reader.onload = () => {
        const result = reader.result.split(",")[1]; // remove "data:image/...;base64,"
        resolve(result);
      };
    reader.onerror = error => reject(error);
  });
};


const handlePhotoFile = async (file) => {
  if (!file) return;

  const previewUrl = URL.createObjectURL(file);
  setPhotoPreview(previewUrl);

  const base64 = await fileToBase64(file);

  validateAndUpdate({
    ...safe,
    photo: base64  // 👈 base64 string instead of File
  });
};


const handleFileChange = async (field, file) => {
  if (!file) return;

  const base64 = await fileToBase64(file);

  updateState({
    ...safe,
    [field]: base64   // signature stored as base64
  });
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
            <h3>{t("personalInformation")}</h3>

            {/* NAME */}
            <div className="row">
                <label> {t("firstName")} :
                    <input value={safe.name.first} onChange={e => updateName("first", e.target.value)} />
                </label>
                <label> {t("middleName")} :
                    <input value={safe.name.middle} onChange={e => updateName("middle", e.target.value)} />
                </label>
                <label>{t("lastName")} :
                    <input value={safe.name.last} onChange={e => updateName("last", e.target.value)} />
                </label>
            </div>

            <label>{t("fatherHusbandName")} :
                <input value={safe.fatherHusbandName} onChange={e => update("fatherHusbandName", e.target.value)} />
            </label>

            <label>{t("gender")} :
                <select value={safe.gender} onChange={e => update("gender", e.target.value)}>
                    <option value="">{t("select")}</option>
                    <option>{t("male")}</option>
                    <option>{t("female")}</option>
                    <option>{t("other")}</option>
                </select>
            </label>

            <label>{t("dob")} :
                <input type="date" value={safe.dob} onChange={e => handleDOBChange(e.target.value)} />
            </label>

            <label>{t("minor")} :
                <input value={safe.minor} readOnly />
            </label>

            <label>{t("parentName")} :
                <input value={safe.parentName} onChange={e => update("parentName", e.target.value)} disabled={!isMinor} />
            </label>

            <label>{t("address")} :
                <textarea value={safe.address} onChange={e => update("address", e.target.value)} disabled={!isMinor} />
            </label>


            <div className="row">
                <label>{t("phone")} :
                    <input value={safe.phone} onChange={e => update("phone", e.target.value)} disabled={!isMinor} />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                </label>
                <label>
                    {t("email")} :
                    <input type="email" value={safe.email} onChange={e => update("email", e.target.value)} disabled={!isMinor} />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </label>
            </div>

            <label>{t("homeType")} :
                <select value={safe.homeType} onChange={e => update("homeType", e.target.value)}>
                    <option value="">{t("select")}</option>
                    <option>{t("owned")}</option>
                    <option>{t("rented")}</option>
                </select>
            </label>

            <div className="row">
                <label>{t("panNo")} :
                    <input value={safe.pan} onChange={e => update("pan", e.target.value)} />
                </label>
                <label>{t("gstNo")} :
                    <input value={safe.gst} onChange={e => update("gst", e.target.value)} />
                </label>
                <label>{t("aadhaar")} :
                    <input value={safe.aadhaar} onChange={e => update("aadhaar", e.target.value)} />
                </label>
            </div>

            <div className="row">
                <label>{t("emailId1")} :
                    <input value={safe.email1} onChange={e => update("email1", e.target.value)} />
                </label>
                <label>{t("emailId2")} :
                    <input value={safe.email2} onChange={e => update("email2", e.target.value)} />
                </label>
            </div>

            <label>{t("introducerId")} :
                <select value={safe.introducerId} onChange={e => update("introducerId", e.target.value)}>
                    <option value="">{t("select")}</option>
                    <option>1001</option>
                    <option>1002</option>
                </select>
            </label>

            <label>{t("education")} :
                <select value={safe.education} onChange={e => update("education", e.target.value)}>
                    <option value="">{t("select")}</option>
                    <option>{t("ssc")}</option>
                    <option>{t("hsc")}</option>
                    <option>{t("graduate")}</option>
                    <option>{t("postGraduate")}</option>
                </select>
            </label>

            <label>{t("maritalStatus")} :
                <select value={safe.maritalStatus} onChange={e => update("maritalStatus", e.target.value)}>
                    <option value="">{t("select")}</option>
                    <option>{t("single")}</option>
                    <option>{t("married")}</option>
                    <option>{t("divorced")}</option>
                </select>
            </label>

            <label>{t("religion")} :
                <select value={safe.religion} onChange={e => update("religion", e.target.value)}>
                    <option value="">{t("select")}</option>
                    <option>{t("hindu")}</option>
                    <option>{t("muslim")}</option>
                    <option>{t("christian")}</option>
                    <option>{t("sikh")}</option>
                </select>
            </label>

            <div className="row">
                <label>{t("caste")} :
                    <select value={safe.caste} onChange={e => update("caste", e.target.value)}>
                        <option value="">{t("select")}</option>
                        <option>{t("general")}</option>
                        <option>{t("obc")}</option>
                        <option>{t("sc")}</option>
                        <option>{t("st")}</option>
                    </select>
                </label>
                <label>{t("subCaste")} :
                    <input value={safe.subCaste} onChange={e => update("subCaste", e.target.value)} />
                </label>
            </div>

            <label>{t("bloodGroup")} :
                <select value={safe.bloodGroup} onChange={e => update("bloodGroup", e.target.value)}>
                    <option value="">{t("select")}</option>
                    <option>A+</option><option>A-</option>
                    <option>B+</option><option>B-</option>
                    <option>O+</option><option>O-</option>
                    <option>AB+</option><option>AB-</option>
                </select>
            </label>

            {/* PHOTO */}
            <label>
                {t("uploadPhoto")}
                <input type="file" accept="image/*" onChange={e => handlePhotoFile(e.target.files[0])} />

                {/* <button type="button" onClick={openCamera}>📷 Open Camera</button> */}

                <div className="photo-actions">
                    <button type="button" onClick={openCamera}>{t("openCamera")}</button>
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
                        {t("remove")}
                    </button>
                </div>
            )}

            {cameraOpen && (
                <div className="camera-box">
                    <video ref={videoRef} autoPlay playsInline />
                    <canvas ref={canvasRef} hidden />
                    <div className="camera-buttons">
                        <button type="button" className="capture-btn" onClick={capturePhoto}>
                            {t("capture")}
                        </button>
                        <button type="button" className="remove-btn" onClick={closeCamera}>
                            {t("cancel")}
                        </button>
                    </div>
                </div>
            )}

            {/* SIGNATURE */}
            <label>
                {t("uploadSignature")}
                <input type="file" accept="image/*" onChange={e => handleFileChange("signature", e.target.files[0])} />
            </label>

        </div>

    );
};

export default CustomerMasterSection;
