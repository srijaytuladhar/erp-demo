export class ProductOrderFormDto{
    id:number;
    address:string;
    email:string;
    phoneNumber:number;
    subTotal?: number;
    vat?: number;
    grandTotal?: number;
    amountWords?:string;
    products:ProductDto[];
}

export class ProductDto{
    description:string;
    quantity:number;
    unitPrice:number;
    linePrice:number;

}