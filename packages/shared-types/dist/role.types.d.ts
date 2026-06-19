export declare enum UserRole {
    TOURIST = "TOURIST",
    VENDOR = "VENDOR",
    GOVT_OFFICER = "GOVT_OFFICER",
    STATE_ADMIN = "STATE_ADMIN",
    SUPER_ADMIN = "SUPER_ADMIN"
}
export interface IPermission {
    id: string;
    action: string;
    resource: string;
    description?: string;
}
export interface IRole {
    id: string;
    name: UserRole;
    permissions: IPermission[];
}
