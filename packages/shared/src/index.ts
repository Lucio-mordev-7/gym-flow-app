export const PERMISSIONS = {
    MEMBERS_READ: 'members:read',
    MEMBERS_WRITE: 'members:write',
    STAFF_MANAGE: 'staff:manage',
    ROLES_MANAGE: 'roles:manage',
    FINANCE_READ: 'finance:read',
    FINANCE_WRITE: 'finance:write',
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ALL_PERMISSIONS = Object.values(PERMISSIONS);