export class ProductOrderFormDto{
    id:number;
    possibleFrom: string;
    possibleAddress: string;
    possibleEmail: string;
    possiblePanNumber: string;
    possiblePhoneNumber: string;

    vendorPanVat: string;
    vendorName: string;
    address:string;
    email:string;
    phoneNumber:number;
    subTotal?: number;
    vat?: number;
    totalAmount?: number;
    grandTotal?: number;
    amountWords?:string;
    assignedTeamMember?: number;
    proceededToGrn?: boolean;
    assignedTeamMemberName?: string;
    stage: string;
    status: string;
    resendMode: boolean;
    products:ProductDto[];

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

    department: string[];
}

export class ProductDto{
    description:string;
    quantity:number;
    unitPrice:number;
    linePrice:number;
    vatAmount: number;
}
