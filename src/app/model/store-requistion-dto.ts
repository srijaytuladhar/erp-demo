import { ItemsDto } from "./item-dto";

export class StoreRequisitionDto{

    id:number;
    requestedBy:string;
    usedProject:string;
    purpose:string;
    item:string;
    items:ItemDto[]; 
    assignedTeamMember:string

}

export class ItemDto{
    name:string;
    quantity:number;

}
