import { ItemsDto } from "./item-dto";

export class StoreRequisitionDto{

    storeid:number;
    usedProject:string;
    purpose:string;
    requestedBy:string;
    requestedDate:Date;
    issuedBy:string;
    issueDate:Date;
    receiveBy:string
    receiveDate:Date;
    items:string;   
    quantity:number;

}