import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function Customer(){

    const session = await getServerSession(authOptions)
    if(!session || !session.user){
        redirect("/")
    }

    return(
        <h1>oooo</h1>
    )
}