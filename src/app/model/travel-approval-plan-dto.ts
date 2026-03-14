export class TravelApprovalPlanDto {
  id: number;
  researchSite: string;
  modeOfTransport: string;
  typesOfTravel: string;
  accommodation: boolean;
  workPlan: string;
  purpose: string;
  inBudget: boolean;
  shared: boolean;
  selectedMember: string;
  remarks: string;
  numberOfNightOrDay: number;
  resendMode: boolean;

  //added
  travel: TravelDto[];
  lodgin: LodginDto[];
  vehicleSection: VehicleDto[];


  assignedTeamMember: number;
  assignedTeamMemberName: string;
  selectedMemberNames: string[];
  selectedSignature: string;

  // user details
  submittedById: number;
  submittedBy: string;
  submittedBySignature: string;
  submittedDate: string;

  approvedBy: string;
  approvedBySignature: string;
  approvedDate: string;
  createdDate: string;

  stage: string;
  status: string;
  rejectedRemarks: string;
}

export interface TravelDto {
  projectName: string;
  budget: number;
  travelStartDate: Date;
  travelEndDate: Date;
  fromLocation: string;
  toLocation: string;
  preferredTime: string;
}

export interface LodginDto {
  projectName: string;
  preferredHotel: string;
  budget: number;
  lodginStartDate: Date;
  lodginEndDate: Date;
  fromLocation: string;
  toLocation: string;
  checkInDate: string;
  checkOutDate: string;
  location: string;
  noOfNights: string;
  details: string;
}

export interface VehicleDto {
  projectName: string;
  budget: number;
  vehicleStartDate: Date;
  vehicleEndDate: Date;
  fromLocation: string;
  toLocation: string;
  details: string;
}
