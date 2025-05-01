export class EventReportDto {
    id: number;
    projectName: string;
    eventTitle: string;
    coa: string;
    dateOfTheEvent: Date;
    location: string;
    objective: string;
    mainResult: string;
    assignedTeamMember: string;

    // user details
    submittedById: number;
    submittedBy: string;
    submittedBySignature: string;
    submittedDate: string;

    approvedBy: string;
    approvedBySignature: string;
    approvedDate: string;
}