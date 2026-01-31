import { useTranslation } from "react-i18next";
import "../../ComponentCss/DepositMasterForm.css";
import { useEffect, useState } from "react";
import { allowTextOnly, allowNumberOnly } from "../../validation/validator";
import CustomerSearchModal from "./CustomerSearchModal";
const PersonalInfoTab = ({ data, onChange }) => {
    const { i18n, t } = useTranslation();
    const isMarathi = i18n.language === "mr";
    const [showCustomerModal, setShowCustomerModal] = useState(false);
    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange({ [name]: value });
    };

    useEffect(() => {
        if (data.customerNumber) {
            fetchAddressDetails();
        }
    }, [data.customerNumber])
    const fetchAddressDetails = async () => {
        try {
            const response = await fetch(`http://localhost:8181/deposite/v1/address?customerId=${data.customerNumber}`)
            if (!response.ok) {
                throw new Error("Failed to fetch member number");
            }

            // 🔴 BACKEND RETURNS STRING, NOT JSON
            const addressData = await response.json();
            console.log(addressData)
            handleChange({ target: { name: "address", value: addressData.address || "" } });
            handleChange({ target: { name: "city", value: addressData.city || "" } });
            handleChange({ target: { name: "phone", value: addressData.phone || "" } });
            handleChange({ target: { name: "specialInstruction", value: addressData.specialInstruction || "" } });
            handleChange({ target: { name: "nomineeName", value: addressData.nomineeName || "" } });
            handleChange({ target: { name: "introducerName", value: addressData.introducerName || "" } });
            handleChange({ target: { name: "introducerAddress", value: addressData.introducerAddress || "" } });
            handleChange({ target: { name: "introducerCity", value: addressData.introducerCity || "" } });
            handleChange({ target: { name: "checkBook", value: addressData.checkBook || "" } });
            handleChange({ target: { name: "form15H", value: addressData.form15H || "" } });
            handleChange({ target: { name: "smsService", value: addressData.smsService || "" } });
        } catch (error) {
            console.error("Error fetching address details:", error);
        }
    }
    return (
        <div className="tab-panel">
            <div className="personal-info-form">
                {/* Patta (Address) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("patta")}
                    </label>
                    <textarea
                        name="address"
                        value={data.address}
                        onChange={handleChange}
                        rows="2"
                        className="form-textarea"
                    />
                </div>

                {/* Shahar (City) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("shahar")}
                    </label>
                    <div className="input-group">
                        <input
                            name="city"
                            value={data.city}
                            onChange={handleChange}
                            onKeyDown={e => { allowTextOnly(e, isMarathi) }}
                        />
                    </div>
                </div>

                {/* Phone */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("phone")}
                    </label>
                    <input
                        type="text"
                        name="phone"
                        value={data.phone}
                        onChange={(e) => {
                            if (e.target.value.length <= 10) {
                                handleChange(e);
                            }
                        }}

                        className="half-width-input"
                        onKeyDown={e => allowNumberOnly(e)}

                    />
                </div>

                {/* Vishesh Shuchna (Special Instruction) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("visheshShuchna")}
                    </label>
                    <input
                        type="text"
                        name="specialInstruction"
                        value={data.specialInstruction}
                        onChange={handleChange}
                    />
                </div>

                {/* Varsache Nav (Nominee Name) + Button */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("varsacheNav")}
                    </label>
                    <div className="input-with-button">
                        <input
                            type="text"
                            name="nomineeName"
                            value={data.nomineeName}
                            onChange={handleChange}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault(); // prevent form submission
                                    setShowCustomerModal(true); // open modal
                                }
                            }}
                        />
                        {/* Customer Modal */}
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
                        {/* <button
                            type="button"
                            className={`info-btn ${isMarathi ? "shivaji-font" : ""}`}
                        >
                            {t("varsachiMahiti")}
                        </button> */}
                    </div>
                </div>

                {/* Introducer Name */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("olakhnaryacheNav")}
                    </label>
                    <input
                        type="text"
                        name="introducerName"
                        value={data.introducerName}
                        onChange={handleChange}
                    />
                </div>

                {/* Introducer Address */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("olakhnaryachaPatta")}
                    </label>
                    <textarea
                        name="introducerAddress"
                        value={data.introducerAddress}
                        onChange={handleChange}
                        rows="2"
                        className="form-textarea"
                    />
                </div>

                {/* Introducer City */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("olakhnaryacheGavShahar")}
                    </label>
                    <div className="input-group">
                        <input
                            name="introducerCity"
                            value={data.introducerCity}
                            onChange={handleChange}
                            onKeyDown={e => { allowTextOnly(e, isMarathi) }}
                        />

                    </div>
                </div>

                {/* Check Pustak (Check Book) */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("checkPustak")}
                    </label>
                    <select
                        name="checkBook"
                        value={data.checkBook}
                        onChange={handleChange}
                        className="small-select"
                    >
                        <option value="">{t("select")}</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>

                {/* Form 15H */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("form15H")}
                    </label>
                    <select
                        name="form15H"
                        value={data.form15H}
                        onChange={handleChange}
                        className="small-select"
                    >
                        <option value="">{t("select")}</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>

                {/* SMS */}
                <div className="form-row">
                    <label className={isMarathi ? "shivaji-font" : ""}>
                        {t("sms")}
                    </label>
                    <select
                        name="smsService"
                        value={data.smsService}
                        onChange={handleChange}
                        className="small-select"
                    >
                        <option value="">{t("select")}</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default PersonalInfoTab;