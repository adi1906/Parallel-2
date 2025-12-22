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

//  Company
// export const companySchema = {
//   companyName: [required()],
//   registrationNo: [required()],
//   gst: [
//     pattern(
//       /\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}/,
//       "Invalid GST number"
//     )
//   ]
// };

export const companySchema = {
  name: [required()],
  constitution: [required()],
  nature: [required()],
  estDate: [required()],
};

//  Partner
// export const partnerSchema = {
//   partnerName: [required()],
//   sharePercent: [required(), numberOnly()]
// };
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
