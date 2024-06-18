'use client'
import Image from "next/image";
import {useEffect, useState} from "react";
import {signIn, useSession} from "next-auth/react";

export default function Home() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            const t = signIn("customsignin", {
                redirect: false,
                username: username as string,
                password: password as string,
            })
            console.log(t);
        }}>
            <input name="username" value={username} onChange={(e) => setUsername(e.target.value)}/>
            <input name="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <input type={"submit"} value="Submit"/>
        </form>
    );
}
