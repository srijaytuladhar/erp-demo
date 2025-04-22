import { ItemsDto } from "./item-dto";

export class StoreRequisitionDto{

    id:number;
    requestedBy:string;
    usedProject:string;
    purpose:string;
    item:string;
    items:ItemDto[]; 

}

export class ItemDto{
    name:string;
    quantity:number;

}
