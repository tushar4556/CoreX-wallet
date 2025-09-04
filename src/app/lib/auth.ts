import GoogleProvider from "next-auth/providers/google";
import db from "@/app/db/seed";
import {Keypair} from "@solana/web3.js"
import { Session } from "next-auth";

export interface session extends Session {
    user: {
      email: string;
      name: string;
      image: string
      uid: string;
    };
}

export const authConfig = {
  secret: process.env.NEXTAUTH_SECRET || 'secr3t',
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  callbacks: {
    session: ({ session, token }: any): session => {
            const newSession: session = session as session;
            if (newSession.user && token.uid) {
              // @ts-nocheck
              newSession.user.uid = token.uid ?? "";
            }
            return newSession!;
    },
    async jwt({ token, account, profile }: any) {
            const user = await db.user.findFirst({
                where: {
                    sub: account?.providerAccountId ?? ""
                }
            })
            if (user) {
              token.uid = user.id;
            }
            return token
    },


    async signIn({ user, account, profile, email, credentials }: { user: any; account: any; profile?: any; email?: any; credentials?: any; }) {

        console.log({ user, account, profile, email, credentials });
        if (account?.provider === "google") {
            if(!user.email) {return false};

            const userInDB = await db.user.findFirst({
                where: {
                    username: user.email
                }
            })

            if(userInDB) {return true};

            const solKeypair = Keypair.generate();
            const publicKey = solKeypair.publicKey.toBase58();
            const privateKey = solKeypair.secretKey;

           
            await db.user.create({
                data: {
                    username: user.email,
                    name: profile?.name,
                    // @ts-nocheck
                    profilePic: profile?.image,
                    provider: "GOOGLE",
                    sub: account?.providerAccountId,
                    solWallet: {
                        create: {
                            publicKey: publicKey,
                            privateKey: privateKey.toString()

                        }
                    },
                    inrWallet: {
                        create: {
                            balance: 0
                        }
                    }
                }
            })
        }
      return false;
    },
    
  
 
}
};


