'use client'

import { TokenWithbalance } from "../api/hooks/useTokes"
import Image from "next/image";




export function TokenList({tokens}: {
    tokens: TokenWithbalance[]
}) {
    return <div className="space-y-1">
        {tokens.map(t => <TokenRow key={t.name} token={t} />)}
    </div>
}


function TokenRow({token}: {
    token: TokenWithbalance;
}) {
    return (
        <div className="flex items-center justify-between py-4 px-4 hover:bg-gray-800/40 rounded-lg cursor-pointer transition-colors">
            <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-full overflow-hidden flex items-center justify-center`}>
                    {/* Display token logo or initials */}
                    {
                        <Image 
                            width={24}
                            height={24}
                            src={(token.image)}
                            alt={token.name}
                            className="w-12 h-12" 
                        />
                    }
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <div className="font-medium text-white">{token.name}</div>
                    </div>
                    <div className="text-sm text-gray-400">
                         1 {token.name} = ${token.price}
                    </div>
                </div>
            </div>
            <div className="text-right">
                <div className="font-medium text-white">${Number(token.usdBalance).toFixed(2)}</div>
                <div className="text-sm text-gray-400">
                    {Number(token.balance).toFixed(4)} {token.name}
                </div>
            </div>
        </div>
    );
}

// Add a TokenListSkeleton for loading state
export function TokenListSkeleton() {
    return (
        <div className="space-y-1">
            {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center justify-between py-4 px-4 rounded-lg">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gray-700 animate-pulse"></div>
                        <div>
                            <div className="h-5 w-16 bg-gray-700 rounded animate-pulse mb-2"></div>
                            <div className="h-4 w-24 bg-gray-700 rounded animate-pulse"></div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="h-5 w-16 bg-gray-700 rounded animate-pulse mb-2"></div>
                        <div className="h-4 w-24 bg-gray-700 rounded animate-pulse"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}