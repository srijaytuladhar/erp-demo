export class FixedAssetDto {
  id: String;
  fixedAssetId: string;
  description: string;
  serialNumber: string;
  categories: string;
  location: string;
  acquisition: string;
  purchaseDate: Date;
  purchaseCostInNPR: number;
  purchaseCostInUSD: number;
  vendorName: string;
  project: string;
  assignedTeamMember: string;
  assignedDate: Date;
  warranty: number;
  condition: string;
  stage: string;
  status: string;
  assignedBy: string;
}
