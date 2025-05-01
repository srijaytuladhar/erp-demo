export interface ExpenseDto {
    nature: string;
    amount: number;
}

export interface ProgramProcurementAdvanceRequestDto {
    id:number;
    name: string;
    projectName: string;
    requiredAmountInWords: string;
    purpose?: string;
    bankName?: string;
    bankBranch?: string;
    accountName?: string;
    accountNumber?: string;
    expenses: ExpenseDto[];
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