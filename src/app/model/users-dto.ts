export class UsersDto {
    userid?: number;
    username?: string;
    password?: string;
    created_date?: string;
    created_by?: string;
    date_joined?: string;
    position?: string;
    email?: string;
    role?: string;
    fullName?: string;
    userProfile?: string;
    userSignature?: string;
    department?: string;
    lineManager?: string;
    manager?: string;
    isDepartmentHead?: boolean;
    canApproveStoreRequisition?: boolean;
    status?: string; // Added for status-based filtering
    officeStatus?: string; // 'success', 'danger', 'warning' etc.
    profileImage?: string;
    signatureImage?: string;
}
