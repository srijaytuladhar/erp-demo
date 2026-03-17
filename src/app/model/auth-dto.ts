export class AuthDto {
    token?: string;
    email?: string;
    role?: string;
    name?: string;
    username?: string;
    userId?: string | number;
    department?: string;
    profileImage?: string;
    signatureImage?: string;
    officeStatus?: string;
    canApproveStoreRequisition?: boolean;
}