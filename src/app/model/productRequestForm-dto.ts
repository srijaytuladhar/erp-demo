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
}

export class ItemsDto{
 
       description: string;
       specification: string;
       quantity: number;
       rate: number;
       totalAmount: number;
       budgetLine: string;
       requestedBy: string;
}