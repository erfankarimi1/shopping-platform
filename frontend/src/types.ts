export type Role = "buyer" | "seller";


export interface User  {
    name: string;
    email: string;
    photo?: string;
    role?: Role
}