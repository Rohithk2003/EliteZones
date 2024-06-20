'use client'
import Image from "next/image";
import {useEffect, useState} from "react";
import {signIn, useSession} from "next-auth/react";

export default function Home() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    return (
       <div></div>
    );
}
