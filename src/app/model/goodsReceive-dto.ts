import { UsersDto } from "./users-dto";

export interface GoodsReceiveDto{
    id:number;
    requestedBy:string;
    requestedByName:string
    itemId:number;
    itemName:string;
    stocks:number;
    actionBy:string;
    actionStatus:string;
    requestedDate:string
    actionDate:string
    createdBy:string
    fullName:string
}