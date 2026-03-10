export interface TravelExpenseDto {
  id: number;
  name: string;
  designation: string;
  travelStartDate: Date;
  travelEndDate: Date;
  purpose: string;
  advance: number;
  remarks: string;
  surplusDeficit: number;
  assignedTeamMember: number;
  assignedTeamMemberName: string;
  accommodations: AccommodationDto[];
  perDiems: PerDiemDto[];
  transportations: TransportationDto[];
  otherExpenses: OtherExpenseDto[];
  resendMode: boolean;

  // user details
  submittedById: number;
  submittedBy: string;
  submittedBySignature: string;
  submittedDate: string;

  verifiedBy: string;
  verifiedBySignature: string;
  verifiedDate: string;

  checkedBy: string;
  checkedBySignature: string;
  checkedDate: string;

  approvedBy: string;
  approvedBySignature: string;
  approvedDate: string;

  stage: string;
  status: string;
  rejectedRemarks: string;

  docBoardingPass: boolean;
  docHotelBill: boolean;
  docInvoices: boolean;
  docOther: boolean;
  attachments: AttachmentDto[];
}

export interface AttachmentDto {
  id: number;
  documentType: string;
  fileName: string;
  contentType: string;
}

export interface AccommodationDto {
  id: number;
  projectName: string;
  budgetLine: string;
  accomodationStartDate: Date;
  accomodationEndDate: Date;
  noOfNights: number;
  ratePerNight: number;
  total: number;
  vat: number;
  grandTotal: number;
  remarks: string;
}

export interface PerDiemDto {
  id: number;
  projectName: string;
  budgetLine: string;
  perDiemStartDate: Date;
  perDiemEndDate: Date;
  fromLocation: string;
  toLocation: string;
  halfDay: boolean;
  perDiemRate: number;
  totalPerDiem: number;
  totalPerDiemAmount: number;
  remarks: string;
}

export interface TransportationDto {
  id: number;
  projectName: string;
  budgetLine: string;
  date: Date;
  fromLocation: string;
  toLocation: string;
  rate: number;
  total: number;
  remarks: string;
}

export interface OtherExpenseDto {
  id: number;
  projectName: string;
  budgetLine: string;
  date: string;
  purpose: string;
  quantity: number;
  rate: number;
  total: number;
  remarks: string;
}

