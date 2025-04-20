export class ProductRequestFormDto{
    id:number;
    requestedBy:string;
    nameOfProject:string;
    purpose:string;
    dateOfRequirement:string;
    // description:string;
    // specification:string;
    // quantity:number;
    // rate:number;
    // totalAmount:number;
    items:ItemsDto[];

}

export class ItemsDto{
 
       description: string;
       specification: string;
       quantity: number;
       rate: number;
       totalAmount: number;
    
}