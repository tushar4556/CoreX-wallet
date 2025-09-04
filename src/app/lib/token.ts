
export interface TokenDetails {
    name: string;
    mint: string;
    native: boolean;
    price: string;
    image: string;
    decimals: number;
    coingeckoId: string;
}


export const SUPPORTED_TOKENS: TokenDetails[] = [{
    name: "Solana",
    coingeckoId: "solana",
    mint: "So11111111111111111111111111111111111111112",
    native: true,
    price: "180",
    image: '/icons/sol-logo.svg', //solLogo,
    decimals: 9
}, {
    name: "USDC",
    coingeckoId: "usd-coin",
    mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    native: false,
    price: "1",
    image: '/icons/usdc-logo.svg', //usdcLogo,
    decimals: 6
}, {
    name: "USDT",
    coingeckoId: "tether",
    mint: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB",
    native: false,
    price: "1",
    image: '/icons/usdt-logo.svg', //usdtLogo,
    decimals: 6
}
]