import { Address } from "viem";

export interface SwapBurnRequest {
  amountIn: string;               
  slippageBps?: number;            
  recipient?: Address;       
  inToken?: Address;         
  outToken?: Address;        
}