import { ItemsDto } from "./item-dto";

export class StoreRequisitionDto{

    id:number;
    requestedBy:string;
    usedProject:string;
    purpose:string;
    item:string;
    stage:string;
    status:string;
    items:ItemDto[]; 
    assignedTeamMember:string

}

export class ItemDto{
    name:string;
    quantity:number;

}
