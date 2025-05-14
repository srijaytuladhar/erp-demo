export class ProductRequestFormDto{
    id:number;
    requestedBy:string;
    nameOfProject:string;
    purpose:string;
    dateOfRequirement:Date;
    stage:string;
    status:string;
    items:ItemsDto[];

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