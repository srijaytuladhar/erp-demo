export class EventReportDto {
    id: number;
    projectName: string;
    eventTitle: string;
    coa: string;
    dateOfTheEvent: Date;
    startDate: Date;
    endDate: Date;
    location: string;
    objective: string;
    mainResult: string;
    assignedTeamMember: number;
    assignedTeamMemberName: string;
    resendMode: boolean;
    // user details
    submittedById: number;
    submittedBy: string;
    submittedBySignature: string;
    submittedDate: string;

    verifiedBy: string;
    verifiedBySignature: string;
    verifiedDate: string;

    approvedBy: string;
    approvedBySignature: string;
    approvedDate: string;

    stage: string;
    status: string;
    rejectedRemarks: string;
    remarks: string;
}
