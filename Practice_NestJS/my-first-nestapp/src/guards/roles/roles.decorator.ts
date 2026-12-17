import { SetMetadata } from "@nestjs/common";

export const ROLES_KEY = 'roles';

// Custom Decorator -> accept multiple values through SetMetadata.
export const  Roles = (...roles: string[]) => SetMetadata(ROLES_KEY,roles);