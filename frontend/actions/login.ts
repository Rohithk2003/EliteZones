import { signIn } from "next-auth/react";

export const loginUser = async (props:{
    username: string,
    password: string,
}) => {
    const signInResponse = await signIn("customsignin", {
        redirect: false,
        username: props.username as string,
        password: props.password as string,
    });
    if (signInResponse && !signInResponse.error) {
        return {
            status: "success",
            error: null,
        };
    } else {
        return {
            status: null,
            error: signInResponse?.error || "Network Error",
        };
    }
};