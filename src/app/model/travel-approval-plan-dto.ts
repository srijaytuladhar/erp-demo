export class TravelApprovalPlanDto {
    id: number;
    researchSite: string;
    modeOfTransport: string;
    typesOfTravel: string;
    accommodation: boolean;
    workPlan: string;
    purpose: string;
    inBudget: boolean;
    shared: boolean;
    selectedMember: string;
    remarks: string;
    // travelStartDate: Date;
    // travelEndDate: Date;
    // lodgingStartDate:Date;
    // lodgingEndDate:Date;
    numberOfNightOrDay:number;
    // vehicle:string;
    // vehicleStartDate:Date;
    // vehicleEndDate:Date;
    // fromLocation:string;
    // toLocation:string;

    //added
    travel: TravelDto[];
    lodgin: LodginDto[];
    vehicleSection: VehicleDto[];


    assignedTeamMember: number;
    selectedMemberNames:string[];
    selectedSignature: string;

    // user details
    submittedById: number;
    submittedBy: string;
    submittedBySignature: string;
    submittedDate: string;

    approvedBy: string;
    approvedBySignature: string;
    approvedDate: string;

    stage: string;
    status: string;
    rejectedRemarks: string;
}

export interface TravelDto{
  projectName: string;
  travelStartDate: Date;
  travelEndDate: Date;
  fromLocation: string;
  toLocation: string;
}

export interface LodginDto{
  projectName: string;
  lodginStartDate: Date;
  lodginEndDate: Date;
  fromLocation: string;
  toLocation: string;
}

export interface VehicleDto{
  projectName: string;
  vehicleStartDate: Date;
  vehicleEndDate: Date;
  fromLocation: string;
  toLocation: string;
}
