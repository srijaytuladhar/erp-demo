export class ProductRequestFormDto{
    id:number;
    requestedBy:string;
    nameOfProject:string;
    purpose:string;
    dateOfRequirement:Date;
    stage:string;
    status:string;
    items:ItemsDto[];
    assignedTeamMember?: number;
    assignedTeamMemberName?: number;

    submittedById?: number;
    submittedBy?: string;
    submittedBySignature?: string;
    submittedDate?: string;

    verifiedBy?: string;
    verifiedBySignature?: string;
    verifiedDate?: string;

    approvedBy?: string;
    approvedBySignature?: string;
    approvedDate?: string;

    rejectedRemarks?: string;
    budgetLine?: string;
}

export class ItemsDto{
    items: string;
    specification: string;
    quantity: number;
    rate: number;
    totalAmount: number;
    budgetLine: string;
    requestedBy: string;
}