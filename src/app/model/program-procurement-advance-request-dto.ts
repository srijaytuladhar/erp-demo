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
}