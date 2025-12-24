import React from "react";
import "../ComponentCss/customer-master.css";


const CustomerMasterSection = ({ data = {}, onChange }) => {
  // Safe defaults to prevent undefined errors
  const safe = {
    customerType: "",
    customerId: "",
    name: {
      first: "",
      middle: "",
      last: "",
      ...(data.name || {})
    },
    guardianName: "",
    gender: "",
    dob: "",
    minor: "",
    parentName: "",
    address: "",
    phone: "",
    email: "",
    homeType: "",
    pan: "",
    gst: "",
    aadhaar: "",
    email1: "",
    email2: "",
    introducerId: "",
    education: "",
    maritalStatus: "",
    religion: "",
    caste: "",
    subCaste: "",
    bloodGroup: "",
    photo: null,
    signature: null,
    ...data
  };

  const update = (field, value) => {
    onChange({ ...safe, [field]: value });
  };

  const updateName = (part, value) => {
    onChange({
      ...safe,
      name: { ...safe.name, [part]: value }
    });
  };

  return (
    <div className="section">
      <h3>Customer Master</h3>

      {/* Customer Type */}
      <label>
        Customer Type:
        <select
          value={safe.customerType}
          onChange={e => update("customerType", e.target.value)}
        >
          <option value="Individual">Individual</option>
          <option value="Company">Company</option>
        </select>
      </label>

      {/* Customer ID */}
      <label>
        Customer ID:
        <input
          type="text"
          value={safe.customerId}
          onChange={e => update("customerId", e.target.value)}
        />
      </label>

      {/* Name */}
      <div className="row">
        <label>
          First Name:
          <input
            value={safe.name.first}
            onChange={e => updateName("first", e.target.value)}
          />
        </label>

        <label>
          Middle Name:
          <input
            value={safe.name.middle}
            onChange={e => updateName("middle", e.target.value)}
          />
        </label>

        <label>
          Last Name:
          <input
            value={safe.name.last}
            onChange={e => updateName("last", e.target.value)}
          />
        </label>
      </div>

      {/* Guardian Name */}
      <label>
        Father/Husband Name:
        <input
          value={safe.guardianName}
          onChange={e => update("guardianName", e.target.value)}
        />
      </label>

      {/* Gender */}
      <label>
        Gender:
        <select
          value={safe.gender}
          onChange={e => update("gender", e.target.value)}
        >
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </label>

      {/* DOB */}
      <label>
        Date of Birth:
        <input
          type="date"
          value={safe.dob}
          onChange={e => update("dob", e.target.value)}
        />
      </label>

      {/* Minor */}
      <label>
        Minor:
        <select
          value={safe.minor}
          onChange={e => update("minor", e.target.value)}
        >
          <option value="">Select</option>
          <option>Yes</option>
          <option>No</option>
        </select>
      </label>

      {/* Parent Name */}
      <label>
        Parent Name:
        <input
          value={safe.parentName}
          onChange={e => update("parentName", e.target.value)}
        />
      </label>

      {/* Address */}
      <label>
        Address:
        <textarea
          value={safe.address}
          onChange={e => update("address", e.target.value)}
        />
      </label>

      {/* Contact */}
      <div className="row">
        <label>
          Phone No:
          <input
            value={safe.phone}
            onChange={e => update("phone", e.target.value)}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            value={safe.email}
            onChange={e => update("email", e.target.value)}
          />
        </label>
      </div>

      {/* Home Type */}
      <label>
        Home:
        <select
          value={safe.homeType}
          onChange={e => update("homeType", e.target.value)}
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
            onChange={e => update("pan", e.target.value)}
          />
        </label>

        <label>
          GST No:
          <input
            value={safe.gst}
            onChange={e => update("gst", e.target.value)}
          />
        </label>

        <label>
          Aadhaar No:
          <input
            value={safe.aadhaar}
            onChange={e => update("aadhaar", e.target.value)}
          />
        </label>
      </div>

      {/* Additional Emails */}
      <div className="row">
        <label>
          Email ID 1:
          <input
            value={safe.email1}
            onChange={e => update("email1", e.target.value)}
          />
        </label>

        <label>
          Email ID 2:
          <input
            value={safe.email2}
            onChange={e => update("email2", e.target.value)}
          />
        </label>
      </div>

      {/* Introducer */}
      <label>
        Introducer ID:
        <select
          value={safe.introducerId}
          onChange={e => update("introducerId", e.target.value)}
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
          onChange={e => update("education", e.target.value)}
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
          onChange={e => update("maritalStatus", e.target.value)}
        >
          <option value="">Select</option>
          <option>Single</option>
          <option>Married</option>
          <option>Divorced</option>
        </select>
      </label>

      {/* Religion */}
      <label>
        Religion:
        <select
          value={safe.religion}
          onChange={e => update("religion", e.target.value)}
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
            onChange={e => update("caste", e.target.value)}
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
            onChange={e => update("subCaste", e.target.value)}
          />
        </label>
      </div>

      {/* Blood Group */}
      <label>
        Blood Group:
        <select
          value={safe.bloodGroup}
          onChange={e => update("bloodGroup", e.target.value)}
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
          onChange={e => update("photo", e.target.files[0])}
        />
      </label>

      {/* Signature Upload */}
      <label>
        Upload Signature:
        <input
          type="file"
          accept="image/*"
          onChange={e => update("signature", e.target.files[0])}
        />
      </label>
    </div>
  );
};

export default CustomerMasterSection;
