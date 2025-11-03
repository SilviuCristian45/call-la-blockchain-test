import { ethers } from "ethers";
import dotenv from 'dotenv';

dotenv.config({ path:  '.env' })
// RPC URL Hardhat local
const RPC_URL = process.env.RPC_URL;

// Folosim primul cont generat de Hardhat Node
const PRIVATE_KEY = process.env.PRIVATE_KEY 
// (sau orice alt cont listat în Hardhat Node la pornire)

const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

// ABI copiat din Remix
const ABI = [
    {
      "inputs": [],
      "name": "get",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true,
      "signature": "0x6d4ce63c"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "v",
          "type": "uint256"
        }
      ],
      "name": "set",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function",
      "signature": "0x60fe47b1"
    }
  ]

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
  const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);

  // Citim valoarea initiala
  const initial = await contract.get();
  console.log("Valoare inițială:", initial.toString());

  // Setam o valoare
  const tx = await contract.set(112);
  console.log("Tranzactie trimisa. Hash:", tx.hash);

  // Asteptam confirmarea tranzactiei
  await tx.wait();

  // Citim din nou valoarea
  const after = await contract.get();
  console.log("Valoare după set:", after.toString());
}

main().catch(console.error);
