import { Connection } from "@solana/web3.js";
import axios from "axios";
import { SUPPORTED_TOKENS } from "../lib/token";

let LAST_UPDATED: number | null = null;
let prices: {[key: string]: {
    usd: number;
}} = {};

const TOKEN_PRICE_REFRESH_INTERVAL = 60 * 1000; // every 60s

export const connection = new Connection("https://solana-mainnet.g.alchemy.com/v2/3DUqpF0Ujk8DAv4b7dY_PYZ0fcv5iviQ");

export async function getSupportedTokens() {
    if (!LAST_UPDATED || new Date().getTime() - LAST_UPDATED > TOKEN_PRICE_REFRESH_INTERVAL) {
        try {
            const response = await axios.get("https://api.coingecko.com/api/v3/simple/price?ids=solana,usd-coin,tether&vs_currencies=usd");
            prices = response.data;
            console.log(prices);
            LAST_UPDATED = new Date().getTime();
        } catch(e) {
            console.log(e);
        }
    }
    return SUPPORTED_TOKENS.map(s => ({
       ...s,
    price: prices[s.coingeckoId].usd.toString() ?? s.price
}));

}

getSupportedTokens();