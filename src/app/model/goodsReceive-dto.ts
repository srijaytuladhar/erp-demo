export interface GoodsReceiveDto{
    id:number;
    requestedBy:number;
    requestedByName:string
    itemId:number;
    itemName:string;
    stocks:number;
    actionBy:number;
    actionStatus:string;
    requestedDate:string
    actionDate:string
}