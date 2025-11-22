export class LocalTransportFareClaimDto {
  id: number;
  name: string;
  selectedMember: string;
  vehicleNo: string;
  purposeOfVisit: string;
  projectName: string;
  perTransfers: PerTransportDto[];
  personalVehicleTrips: PersonalVehicleDto[];
  personalVehicle: boolean;
  totalAmountInWords: string;
  remarks: string;
  assignedTeamMember: number;
  assignedTeamMemberName: string;
  selectedMemberNames: string[];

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
}

export interface PerTransportDto {
  fromLocation: string;
  toLocation: string;
  amount: number;
  date: Date;
  remarks: string;
}

export interface PersonalVehicleDto {
  pvDate: Date;
  inTime: string;
  outTime: string;
  from: string;
  to: string;
  wheelers: '2' | '4';
  startKms: number;
  endKms: number;
  distanceTravelled: number;
  totalAmountForTravelTwo: number;
  totalAmountForTravelFour: number;
  remarks: string;
}
