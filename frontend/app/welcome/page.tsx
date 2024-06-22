import {getServerSession, Session} from "next-auth";
import {getSession} from "next-auth/react";
import {authOptions} from "@/app/api/auth/[...nextauth]/auth";

export default async function Welcome() {
    const session: Session | null = await getServerSession(authOptions)
    console.log(session)
    return (
        <div className={"text-white"}>{session?.user.username}</div>
    )
}