
import { VT323 } from "next/font/google";
import ProfileCard from "../components/ProfileCard";
import db from "@/app/db/seed"
import { getServerSession } from "next-auth";
import { authConfig } from "../lib/auth";

const vt323 = VT323({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-vt323",
  });


async function getUserWallet() {
    const session  = await getServerSession(authConfig);
    const userWallet = await db.solWallet.findFirst({
        where: {
            userId: session?.user?.uid 
        },
        select: {
            publicKey: true,
        }
    })

    if(!userWallet) {
        return {
            error: "No wallet found"
        }
    }

    return {error:null , userWallet};


}


export default async function Dashboard() {

    const userWallet = await getUserWallet();

    if (userWallet?.error || !userWallet.userWallet?.publicKey) {
        return <>No Solana Wallet Found</>
    }
    return (
        <ProfileCard publicKey={userWallet.userWallet?.publicKey}/>
    )
}

  