import type {User, UserObject} from "next-auth";
import type {Token} from "next-auth/jwt";

export interface CommonUser {
    username: string;
    email: string;
    user_id: string,
    exp: number,
    is_superuser: boolean,
    is_staff: boolean,
}

declare module "next-auth" {
    export interface User extends CommonUser {
    }

    export interface User extends Token {
        exp: number,
        user: CommonUser;
    }

    export interface Session  {
        expires: string;
        user: CommonUser;
    }
}
declare module "next-auth/jwt" {
    export interface RefreshedToken {
        access: string;
        refresh: string;
    }
    export interface Token extends RefreshedToken {
        refresh: string;
    }
    export interface JWT extends User {
        iat: number;
        jti: string;
    }
    export interface DecodedJWT extends User {
        token_type: string;
        exp: number;
        iat: number;
        jti: string;
    }
}