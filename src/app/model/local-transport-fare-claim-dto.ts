export class LocalTransportFareClaimDto {
    id: number;
    name: string;
    selectedMember: string;
    vehicleNo: string;
    purposeOfVisit: string;
    projectName: string;
    // fromLocation: string;
    // toLocation: string;
    date: Date;
    // totalAmount: string;
    perTransfers: PerTransportDto[];
    totalAmountInWords: string;
    remarks: string;
    assignedTeamMember: number;
    selectedMemberNames:string[];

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
}
