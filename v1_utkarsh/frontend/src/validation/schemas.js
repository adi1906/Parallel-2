import {
  required,
  minLength,
  maxLength,
  numberOnly,
  email,
  pattern,
  dateNotFuture,
  ageValidator
} from "./validator";

import { t } from "i18next";
// export const customerMasterSchema = {
//   name: {
//     first: [required(() => t("errors.required", { field: t("firstName") }))],
//     middle: [required(() => t("errors.required", { field: t("middleName") }))],
//     last: [required(() => t("errors.required", { field: t("lastName") }))]
//   },
//   fatherHusbandName: [required(() => t("errors.required", { field: t("fatherHusbandName") }))],
//   dob: [
//     required(() => t("errors.required", { field: t("dob") })),
//     dateNotFuture(() => t("errors.futureDOB")),
//     ageValidator(0, () => t("errors.invalidDOB"))
//   ],
//   phone: [
//     // required(() => t("errors.required", { field: t("phone") })),
//     numberOnly(() => t("errors.numberOnly", { field: t("phone") })),
//     minLength(10, () => t("errors.phoneDigits")),
//     maxLength(10, () => t("errors.phoneDigits"))
//   ],
//   email: [
//     // required(() => t("errors.required", { field: t("email") })),
//     email(() => t("errors.invalidEmail"))
//   ],
//   pan: [
//     required(() => t("errors.required", { field: t("panNo") })),
//     pattern(/[A-Z]{5}[0-9]{4}[A-Z]{1}/, () => t("errors.invalidPAN"))
//   ],
//   aadhaar: [
//     required(() => t("errors.required", { field: t("aadhaar") })),
//     numberOnly(() => t("errors.numberOnly", { field: t("aadhaar") })),
//     minLength(12, () => t("errors.aadhaarDigits")),
//     maxLength(12, () => t("errors.aadhaarDigits"))
//   ]
// };

export const customerMasterSchema = {
  name: {
    first: required(() => t("errors.required", { field: t("firstName") })),
    middle: required(() => t("errors.required", { field: t("middleName") })),
    last: required(() => t("errors.required", { field: t("lastName") }))
  },
  fatherHusbandName: required(() => t("errors.required", { field: t("fatherHusbandName") })),
  dob: value => {
    const requiredError = required(() => t("errors.required", { field: t("dob") }))(value);
    if (requiredError) return requiredError;

    const futureError = dateNotFuture(() => t("errors.futureDOB"))(value);
    if (futureError) return futureError;

    return ageValidator(0, () => t("errors.invalidDOB"))(value);
  },
  phone: value => {
    if (!value) return null; // optional
    const numberError = numberOnly(() => t("errors.numberOnly", { field: t("phone") }))(value);
    if (numberError) return numberError;

    if (value.length !== 10) return t("errors.phoneDigits");
    return null;
  },
  email: value => {
    if (!value) return null; // optional
    return email(() => t("errors.invalidEmail"))(value);
  },
  pan: value => {
    const requiredError = required(() => t("errors.required", { field: t("panNo") }))(value);
    if (requiredError) return requiredError;

    return pattern(/[A-Z]{5}[0-9]{4}[A-Z]{1}/, () => t("errors.invalidPAN"))(value);
  },
  aadhaar: value => {
    const requiredError = required(() => t("errors.required", { field: t("aadhaar") }))(value);
    if (requiredError) return requiredError;

    const numberError = numberOnly(() => t("errors.numberOnly", { field: t("aadhaar") }))(value);
    if (numberError) return numberError;

    if (value.length !== 12) return t("errors.aadhaarDigits");

    return null;
  }
};

export const addressSchema = {
  local: {
    address: [required()],
    mobile1: [
      required(),
      numberOnly(),
      minLength(10),
      maxLength(10)
    ],
    city: [required()],
    state: [required()],
    pincode: [
      numberOnly(),
      minLength(6),
      maxLength(6)
    ]
  },
  permanent: {
    address: [required()],
    mobile1: [
      required(),
      numberOnly(),
      minLength(10),
      maxLength(10)
    ],
    city: [required()],
    state: [required()],
    pincode: [
      numberOnly(),
      minLength(6),
      maxLength(6)
    ]
  }
};

export const companySchema = {
  name: [required()],
  constitution: [required()],
  
};

export const partnerSchema = {
  customerId: [required()],
  name: [required()],
  pan: [],
  mobile: [numberOnly(), minLength(10), maxLength(10)]
};

export const businessSchema = {
  occupation: [required()],
  // address: [required()],
  email: [email()],
};

export const kycSchema = {
  name: [],
  number: [],
};

export const assetSchema = {
  name: [],
  amount: [ numberOnly()]
};

export const assetsSummarySchema = {
  annualIncome: [numberOnly()],
  netWorth: [numberOnly()],
  usableAcre: [numberOnly()],
  usableGuntha: [numberOnly()],
  totalAcre: [numberOnly()],
  totalGuntha: [numberOnly()],
  eAgreementDate: []
};

export const userRegisterSchema = (t) => ({
  bankName: [required(t("invalidBankName"))],
  branchName: [required(t("invalidBranchName"))],
  shortName: [
    required(t("invalidShortName")),
    minLength(2, t("invalidShortNameLength")),
    maxLength(2, t("invalidShortNameLength")),
  ],
  designation: [required(t("invalidDesignation"))],
  userName: [required(t("invalidUserName"))],
  mobile: [
    required(t("invalidMobile")),
    numberOnly(t("invalidMobileDigits")),
    minLength(10, t("invalidMobileDigits")),
    maxLength(10, t("invalidMobileDigits")),
    
  ],
  debitLimit: [numberOnly(t("invalidDebitLimit"))],
  password: [
    required(t("invalidPassword")),
    minLength(6, t("invalidPasswordLength")),
  ],
  fromDate: [required(t("invalidFromDate"))],
  toDate: [required(t("invalidToDate"))],
  fromTime: [required(t("invalidFromTime"))],
  toTime: [required(t("invalidToTime"))],
});