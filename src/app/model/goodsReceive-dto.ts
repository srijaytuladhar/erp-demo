export class GoodsReciveNoteDto{
    id:number;
    vendorName: string;
    vendorPanVat: string;
    address:string;
    email:string;
    phoneNumber:number;
    subTotal?: number;
    vat?: number;
    grandTotal?: number;
    amountWords?:string;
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
}

export class ProductDto{
    description:string;
    quantity:number;
    unitPrice:number;
    linePrice:number;
    vatAmount: number;
}