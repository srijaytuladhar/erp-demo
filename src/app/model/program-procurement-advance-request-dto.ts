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
    remarks?: string;
    bankName?: string;
    bankBranch?: string;
    accountName?: string;
    accountNumber?: string;
    expenses: ExpenseDto[];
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
