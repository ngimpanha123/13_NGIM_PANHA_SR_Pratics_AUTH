
export async function loginService(Data) {
    const user = {
        email: Data.email,
        password: Data.password
    };
    console.log("This my data in service",user);

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auths/login`, {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
    });
    const loggedUser = await res.json();
    console.log("logged User in service :", loggedUser);
    return loggedUser;
}