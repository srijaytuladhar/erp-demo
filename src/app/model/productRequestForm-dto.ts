export class ProductRequestFormDto{
    id:number;
    requestedBy:string;
    nameOfProject:string;
    purpose:string;
    dateOfRequirement:Date;
    items:ItemsDto[];

}

export class ItemsDto{
 
       description: string;
       specification: string;
       quantity: number;
       rate: number;
       totalAmount: number;
    
}