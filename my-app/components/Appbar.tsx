"use client"

import { signIn, signOut, useSession } from "next-auth/react";
import { use } from "react";
export function Appbar() {
const session = useSession();

console.log(session);

return <div>
<div className="flex justify-between p-5 bg-gray-800 text-white">
<div>
    muzic
</div>
<div>
    {session.status === "authenticated" && <button className="m-2 p-2 bg-blue-400" onClick={() => signOut()}>Logout</button>}
     {session.status === "unauthenticated" && <button className="m-2 p-2 bg-blue-400" onClick={() => signIn()}>SignIn</button>}
</div>

</div>
</div>

}