"use server";


interface registerProps {
    username: string,
    password: string,
    confirmPassword: string,
    email: string
}

interface RegisterActionResultProps {
    message: string | null,
    error: string | null,
}

export const registerUser = async (props: registerProps) => {
    if (props.password !== props.confirmPassword) {
        return {
            message: null,
            error: "Password does not match",
        } as RegisterActionResultProps;
    } else {
        try {
            const res = await fetch("http:localhost:3000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: props.email,
                    password: props.password,
                    username: props.username,
                    confirmPassword: props.confirmPassword,
                }),
            });
            const signUpResponse: {
                details: string
            } = await res.json();
            if (signUpResponse?.details.toLowerCase() === "success") {
                return {
                    message:
                        "Account has been created , you will be redirected please wait...",
                    error: null,
                } as RegisterActionResultProps;
            }
            if (signUpResponse?.details === "User already exists") {
                return {
                    message: null,
                    error:
                        "User already exists.If you have created an account using Google Sign In with the same email, please sign in using Google Sign In.",
                } as RegisterActionResultProps;
            } else if (
                signUpResponse?.details?.includes("network") ||
                signUpResponse?.details?.includes("fetch_message") ||
                signUpResponse?.details?.includes("Server.requestListener") ||
                signUpResponse?.details?.includes("could not")
            ) {
                return {
                    message: null,
                    error: "Network Error",
                } as RegisterActionResultProps;
            } else {
                return {
                    message: null,
                    error: signUpResponse.details,
                } as RegisterActionResultProps;
            }
        } catch (e) {
            console.log(e);
        }
    }
};