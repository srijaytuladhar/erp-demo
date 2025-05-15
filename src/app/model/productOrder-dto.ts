export class ProductOrderFormDto{
    id:number;
    address:string;
    email:string;
    phoneNumber:number;
    subTotal?: number;
    vat?: number;
    grandTotal?: number;
    amountWords?:string;

    stage: string;
    status: string;
    products:ProductDto[];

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

export class ProductDto{
    description:string;
    quantity:number;
    unitPrice:number;
    linePrice:number;

}
