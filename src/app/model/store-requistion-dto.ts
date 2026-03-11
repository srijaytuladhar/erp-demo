import { ItemsDto } from "./item-dto";

export class StoreRequisitionDto {

    id: number;
    requestedBy: string;
    usedProject: string;
    purpose: string;
    projectorAction: string;
    borrowDays: number;
    isReturned: boolean;
    item: string;
    stage: string;
    status: string;
    items: ItemDto[];
    assignedTeamMember: number

    submittedById: number;
    submittedBy: string;
    submittedBySignature: string;
    submittedDate: string;

    verifiedBy: string;
    verifiedBySignature: string;
    verifiedDate: string;


    approvedBy: string;
    approvedBySignature: string;
    approvedDate: string;

    rejectedRemarks: string;
    assignedMemberOfficeStatus: string;
    submittedByDepartment: string;

}

export class ItemDto {
    name: string;
    quantity: number;

}
