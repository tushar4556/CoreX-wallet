'use client'

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { VT323 } from "next/font/google";
import { useEffect, useState } from "react";
import { TokenWithbalance, useTokens } from "../api/hooks/useTokes";
import { Swap } from "./Swap";
import { TokenList, TokenListSkeleton } from "./TokensBar"; // Import the TokenList components


const vt323 = VT323({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-vt323",
  });


type Tab =  "send" | "tokens" | "swap" | "withdraw"
const tabs: {id: Tab; name: string}[] = [
    {id: "send", name: "Send"}, 
    {id: "tokens", name: "Tokens"},
    {id: "withdraw", name: "Withdraw"},
    {id: "swap", name: "Swap"},
];

export default function ProfileCard({publicKey}: {publicKey: string}) {
  const session = useSession();

  const [selectedTab, setSelectedTab] = useState<Tab>("tokens");
  const { tokenBalances, loading } = useTokens(publicKey);
 
  //TODO Replace with a skeleton loader 
  if (session.status === "loading") {
    return <div className="min-h-screen flex justify-center items-center">Loading...</div>;
  } 

  // if (!session.data?.user) {
  //  router.push('/');
  //  return null;
  // }    

  return (
    <div className="min-h-screen flex justify-center items-start pt-12 px-4">
      <div className="w-full max-w-3xl bg-gray-800/60 shadow-2xl rounded-2xl border border-gray-700 backdrop-blur-sm overflow-hidden">
        <Greeting image = {session.data?.user?.image} name = {session.data?.user?.name}/>
        
        
        {/* Account Info */}
        <Assets publicKey={publicKey}/>
        <ButtonRow selectedTab={selectedTab} setSelectedTab={setSelectedTab}/>
        <div>{selectedTab === 'swap' && <Swap publicKey={publicKey} tokenBalances={tokenBalances}/>}</div>
        {selectedTab === 'tokens' && <Tokens publicKey={publicKey} />}
      </div>
    </div>
  );
}


const Greeting = ({image, name}: {image?: string | null, name?: string | null}) => {
  return (
    <div>
        <div className="p-6 flex items-center gap-4 border-b border-gray-700">    
          <img src={image} className="w-14 h-14 rounded-full text-white" /> 
          <h1 className={`${vt323.className} text-3xl text-gray-300`}>Welcome back, {name}!</h1>
        </div>
    </div>
  )
}

const Assets = ({publicKey}: {publicKey?: string}) => {

  const [copied, setCopied] =  useState(false);
  const {loading, tokenBalances} = useTokens(publicKey as unknown as string);
  console.log(tokenBalances)

  useEffect(() => {
    if(copied) {
      const timeOut = setTimeout(() => {
        setCopied(false);
      },2000)
      return () => {
        clearTimeout(timeOut);
      }
    }
  },[copied])
    return (
        <div>
          <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-2 text-gray-400 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
              <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-4.708 2.825L15 11.105V5.383zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741zM1 11.105l4.708-2.897L1 5.383v5.722z"/>
            </svg>
            <span className={`${vt323.className} text-sm`}>CoreX Account Assets</span>
          </div>

          <div className="flex justify-between items-end">
            <div>
              <h2 className={`${vt323.className} text-6xl text-gray-100 font-bold`}>${tokenBalances?.totalBalance
                }</h2>
              <p className="text-gray-400 text-xl mt-1">USD</p>
            </div>
            <button onClick={() => {navigator.clipboard.writeText(publicKey as unknown as string); setCopied(true)}} className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-white text-sm flex items-center gap-2 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M11 5.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1z"/>
                <path d="M2 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H9.5a1 1 0 0 0-1 1v7.293l2.646-2.647a.5.5 0 0 1 .708.708l-3.5 3.5a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L7.5 9.293V2a2 2 0 0 1 2-2H14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h2.5a.5.5 0 0 1 0 1H2z"/>
              </svg>
              {copied ? "Copied" : "Your Wallet Address"}
            </button>
          </div>
        </div>
      </div>
    )
}

const ButtonRow = ({selectedTab, setSelectedTab}) => {
  return (
        <div className="grid grid-cols-4 border-b border-gray-700">
          <button onClick={() => setSelectedTab('tokens')} className="bg-blue-500/40 hover:bg-blue-500/60 py-4 text-white font-medium transition-colors">
            Tokens
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 py-4 text-white font-medium transition-colors">
            Send
          </button>
          <button className="bg-blue-500/30 hover:bg-blue-500/50 py-4 text-white font-medium transition-colors">
            Withdraw
          </button>
          <button onClick={() => setSelectedTab('swap')} className="bg-blue-500/20 hover:bg-blue-500/40 py-4 text-white font-medium transition-colors">
            Swap
          </button>
        </div>
        
  )
}

const Tokens = ({ publicKey }: { publicKey?: string }) => {
  const { tokenBalances, loading } = useTokens(publicKey as unknown as string);
  
  return (
    <div className="p-4">
      <div className="flex border-b border-gray-700 mb-4">
        <button 
          className="px-6 py-3 font-medium text-center 
             text-blue-400 border-b-2 border-blue-400"   
        >
          Tokens
        </button>
      </div>
      
      {loading ? (
        <TokenListSkeleton />
      ) : tokenBalances?.tokens && tokenBalances.tokens.length > 0 ? (
        <TokenList tokens={tokenBalances.tokens} />
      ) : (
        <div className="py-8 text-center text-gray-400">
          No tokens found in this wallet
        </div>
      )}
    </div>
  );
}