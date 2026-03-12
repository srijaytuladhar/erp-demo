export class NotificationBadgeDto {
    //  ims
    storeRequisition: number;
    overdueStoreRequisitions: number;
    purchaseRequest: number;
    purchaseOrder: number;

    // tms
    travelApprovalPlan: number;
    programProcurement: number;
    eventReport: number;
    localTransportFare: number;
    travelExpense: number;

    // ticket management
    ticketManagement: number;
    ticketManagementProgress: number;

    // docusign
    docusignAssigned: number;

    // payment automation
    paymentApproved: number;

    // P&C management
    fixedAsset: number;
    assetHandover: number;

    // auto travel status override
    officeStatus: string;

}