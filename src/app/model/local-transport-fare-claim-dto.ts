export class LocalTransportFareClaimDto {
    id: number;
    name: string;
    selectedMember: string;
    vehicleNo: string;
    purposeOfVisit: string;
    projectName: string;
    fromLocation: string;
    toLocation: string;
    date: Date;
    totalAmount: string;
    totalAmountInWords: string;
    remarks: string;
    assignedTeamMember: string;
    selectedMemberNames:string[];

    // user details
    submittedById: number;
    submittedBy: string;
    submittedBySignature: string;
    submittedDate: string;

    approvedBy: string;
    approvedBySignature: string;
    approvedDate: string;
}