import type {NextAuthOptions} from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import api from "@/app/api";
import {jwtDecode} from "jwt-decode";
import type {User} from "next-auth";
import type {DecodedJWT, JWT, RefreshedToken, Token} from "next-auth/jwt";

async function refreshAccessToken(token: JWT): Promise<JWT | null> {
    try {
        const res = await fetch(
            `${process.env.DJANGO_AUTH_BASE_URL}/api/token/refresh/`,
            {
                method: "POST",
                body: JSON.stringify({refresh: token.refresh}),
                headers: {"Content-Type": "application/json"},
            }
        );
        const refreshedToken: RefreshedToken = await res.json();

        if (res.status !== 200) throw refreshedToken;

        const {exp}: DecodedJWT = jwtDecode(refreshedToken.access);

        return {
            ...token,
            ...refreshedToken,
            exp,
        };
    } catch (error) {
        return {
            ...token,
            error: "RefreshAccessTokenError",
        };
    }
}

export const authOptions: NextAuthOptions = {
    pages: {
        signIn: "/auth/login", error: "/auth/error",
    },
    session: {
        strategy: "jwt"
    }, secret: process.env.NEXTAUTH_SECRET as string,
    providers: [
        CredentialsProvider({
            id: "customsignin",
            type: "credentials",
            credentials: {
                username: {label: "username", type: "username"},
                password: {label: "Password", type: "password"},
            },
            async authorize(credentials) {
                try {
                    if (credentials && (!credentials.username || !credentials.password)) {
                        throw new Error("Please provide both username and passwords")
                    }
                    const res = await api.post("/api/token/", credentials)
                    if (res.status !== 200) throw new Error(res.data)
                    const token: Token = res.data;
                    const {
                        username, email, user_id, exp, is_superuser, is_staff
                    }: DecodedJWT = jwtDecode(token.access);
                    return {
                        ...token, exp, user: {
                            username, email, user_id, is_staff, is_superuser
                        }
                    } as User
                } catch (error) {
                    console.error("Error fetching user data:", error);
                    throw new Error("Something happened", {
                        cause: "No user exists",
                    });
                }
            }
        })
    ],
    callbacks: {
        async redirect({url, baseUrl}) {
            return url.startsWith(baseUrl)
                ? Promise.resolve(url)
                : Promise.resolve(baseUrl);
        },
        async jwt({token, user, account}) {
            if (user && account) {
                return user as JWT;
            }
            if (Date.now() < token.exp * 100) {
                return token
            }
            return (await refreshAccessToken(token)) as JWT;
        }
        ,
        async session({session, token}) {
            session.access = token.access;
            session.user = token.user;
            session.exp = token.exp;
            session.refresh = token.refresh;
            return session;

        }

    }
}
