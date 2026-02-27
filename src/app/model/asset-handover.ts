export interface AssetHandoverDto {
  name: string;
  idNo?: string;
  handoverDate: Date;
  department: string;
  itemDetails: ItemsDetailDto[];
  handoverTo?: number;
  fixedAssetId?: number;
}

export interface ItemsDetailDto {
  serialNumber?: string;
  particulars: string;
  assetCode?: string;
  quantity?: number;
  remarks?: string;
}
