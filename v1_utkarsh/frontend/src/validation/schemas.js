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

//  Customer Master
export const customerMasterSchema = {
  customerId: [required(), minLength(3)],
  name: {
    first: [required()],
    last: [required()]
  },
  gender: [required()],
  dob: [
    required(),
    dateNotFuture(),
    ageValidator(0, "Invalid date of birth")
  ],
  phone: [required(), numberOnly(), minLength(10), maxLength(10)],
  email: [email()],
  pan: [
    pattern(/[A-Z]{5}[0-9]{4}[A-Z]{1}/, "Invalid PAN format")
  ],
  aadhaar: [numberOnly(), minLength(12), maxLength(12)]
};

//  Address
export const addressSchema = {
  address: [required()],
  city: [required()],
  state: [required()],
  pincode: [required(), numberOnly(), minLength(6), maxLength(6)]
};

export const companySchema = {
  name: [required()],
  constitution: [required()],
  nature: [required()],
  estDate: [required()],
};

export const partnerSchema = {
  customerId: [required()],
  name: [required()],
  pan: [],
  mobile: [numberOnly(), minLength(10), maxLength(10)]
};

export const businessSchema = {
  occupation: [required()],
  address: [required()],
  email: [email()],
};

export const kycSchema = {
  name: [required()],
  number: [required()],
};

export const assetSchema = {
  name: [required()],
  amount: [required(), numberOnly()]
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
