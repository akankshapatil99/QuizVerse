import { toast } from "sonner@2.0.3";

// Smart Contract Configuration
// Replace these with your actual deployed contract details
const QVT_TOKEN_CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000";
const CHAIN_ID = parseInt(process.env.REACT_APP_CHAIN_ID || "80001"); // Mumbai Testnet by default

// QVT Token Contract ABI (ERC-20 Standard with custom functions)
// This is a minimal ABI - replace with your full contract ABI after deployment
export const QVT_TOKEN_ABI = [
  // ERC-20 Standard Functions
  {
    "constant": true,
    "inputs": [],
    "name": "name",
    "outputs": [{ "name": "", "type": "string" }],
    "type": "function"
  },
  {
    "constant": true,
    "inputs": [],
    "name": "symbol",
    "outputs": [{ "name": "", "type": "string" }],
    "type": "function"
  },
  {
    "constant": true,
    "inputs": [],
    "name": "decimals",
    "outputs": [{ "name": "", "type": "uint8" }],
    "type": "function"
  },
  {
    "constant": true,
    "inputs": [],
    "name": "totalSupply",
    "outputs": [{ "name": "", "type": "uint256" }],
    "type": "function"
  },
  {
    "constant": true,
    "inputs": [{ "name": "account", "type": "address" }],
    "name": "balanceOf",
    "outputs": [{ "name": "", "type": "uint256" }],
    "type": "function"
  },
  {
    "constant": false,
    "inputs": [
      { "name": "recipient", "type": "address" },
      { "name": "amount", "type": "uint256" }
    ],
    "name": "transfer",
    "outputs": [{ "name": "", "type": "bool" }],
    "type": "function"
  },
  {
    "constant": false,
    "inputs": [
      { "name": "to", "type": "address" },
      { "name": "amount", "type": "uint256" }
    ],
    "name": "mint",
    "outputs": [],
    "type": "function"
  },
  // Custom QuizVerse Functions
  {
    "constant": false,
    "inputs": [
      { "name": "user", "type": "address" },
      { "name": "amount", "type": "uint256" },
      { "name": "quizId", "type": "string" }
    ],
    "name": "rewardQuizCompletion",
    "outputs": [],
    "type": "function"
  },
  {
    "constant": true,
    "inputs": [{ "name": "user", "type": "address" }],
    "name": "getUserRewards",
    "outputs": [{ "name": "", "type": "uint256" }],
    "type": "function"
  },
  // Events
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "name": "from", "type": "address" },
      { "indexed": true, "name": "to", "type": "address" },
      { "indexed": false, "name": "value", "type": "uint256" }
    ],
    "name": "Transfer",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "name": "user", "type": "address" },
      { "indexed": false, "name": "amount", "type": "uint256" },
      { "indexed": false, "name": "quizId", "type": "string" }
    ],
    "name": "QuizReward",
    "type": "event"
  }
];

// Helper to get Web3 provider
function getProvider() {
  if (typeof window.ethereum !== 'undefined') {
    return window.ethereum;
  }
  return null;
}

// Helper to create contract instance
function getContract() {
  const provider = getProvider();
  if (!provider) {
    throw new Error("MetaMask not found");
  }

  // Using ethers.js-like interface (simplified for this example)
  // In production, import and use actual ethers.js library
  return {
    address: QVT_TOKEN_CONTRACT_ADDRESS,
    abi: QVT_TOKEN_ABI,
    provider
  };
}

// =====================
// CONTRACT INTERACTION FUNCTIONS
// =====================

/**
 * Get QVT token balance for a wallet address
 */
export async function getQVTBalance(walletAddress: string): Promise<number> {
  try {
    const provider = getProvider();
    if (!provider) {
      throw new Error("MetaMask not connected");
    }

    // Call balanceOf function
    const data = await provider.request({
      method: 'eth_call',
      params: [{
        to: QVT_TOKEN_CONTRACT_ADDRESS,
        data: encodeBalanceOf(walletAddress)
      }, 'latest']
    });

    // Decode the response (simplified - use ethers.js in production)
    const balance = parseInt(data, 16);
    return balance / Math.pow(10, 18); // Assuming 18 decimals

  } catch (error: any) {
    console.error("Error getting QVT balance:", error);
    toast.error("Failed to get token balance", {
      description: error.message
    });
    return 0;
  }
}

/**
 * Mint QVT tokens as reward for quiz completion
 * Note: This requires the connected wallet to have minter role
 */
export async function mintQVTReward(
  recipientAddress: string,
  amount: number,
  quizId: string
): Promise<boolean> {
  try {
    const provider = getProvider();
    if (!provider) {
      throw new Error("MetaMask not connected");
    }

    // Check network
    const chainId = await provider.request({ method: 'eth_chainId' });
    if (parseInt(chainId, 16) !== CHAIN_ID) {
      toast.error("Wrong network", {
        description: `Please switch to the correct network (Chain ID: ${CHAIN_ID})`
      });
      return false;
    }

    // Convert amount to Wei (18 decimals)
    const amountInWei = Math.floor(amount * Math.pow(10, 18));

    // Encode function call
    const data = encodeRewardQuizCompletion(recipientAddress, amountInWei, quizId);

    // Send transaction
    const txHash = await provider.request({
      method: 'eth_sendTransaction',
      params: [{
        from: recipientAddress,
        to: QVT_TOKEN_CONTRACT_ADDRESS,
        data: data,
        gas: '0x5208', // 21000 in hex - adjust based on your needs
      }]
    });

    toast.success("Transaction Submitted!", {
      description: `Minting ${amount} QVT tokens. Tx: ${txHash.substring(0, 10)}...`
    });

    // Wait for transaction confirmation (simplified)
    await waitForTransaction(txHash);

    toast.success("Tokens Minted!", {
      description: `${amount} QVT has been added to your wallet`
    });

    return true;

  } catch (error: any) {
    console.error("Error minting QVT tokens:", error);
    
    if (error.code === 4001) {
      toast.error("Transaction rejected", {
        description: "You rejected the transaction"
      });
    } else {
      toast.error("Minting failed", {
        description: error.message || "Failed to mint tokens"
      });
    }
    
    return false;
  }
}

/**
 * Transfer QVT tokens to another address
 */
export async function transferQVT(
  fromAddress: string,
  toAddress: string,
  amount: number
): Promise<boolean> {
  try {
    const provider = getProvider();
    if (!provider) {
      throw new Error("MetaMask not connected");
    }

    // Convert amount to Wei
    const amountInWei = Math.floor(amount * Math.pow(10, 18));

    // Encode transfer function
    const data = encodeTransfer(toAddress, amountInWei);

    // Send transaction
    const txHash = await provider.request({
      method: 'eth_sendTransaction',
      params: [{
        from: fromAddress,
        to: QVT_TOKEN_CONTRACT_ADDRESS,
        data: data,
        gas: '0x5208',
      }]
    });

    toast.success("Transfer Initiated!", {
      description: `Sending ${amount} QVT. Tx: ${txHash.substring(0, 10)}...`
    });

    await waitForTransaction(txHash);

    toast.success("Transfer Complete!", {
      description: `${amount} QVT sent successfully`
    });

    return true;

  } catch (error: any) {
    console.error("Error transferring QVT:", error);
    toast.error("Transfer failed", {
      description: error.message || "Failed to transfer tokens"
    });
    return false;
  }
}

/**
 * Get total rewards earned by a user
 */
export async function getUserTotalRewards(walletAddress: string): Promise<number> {
  try {
    const provider = getProvider();
    if (!provider) {
      throw new Error("MetaMask not connected");
    }

    const data = await provider.request({
      method: 'eth_call',
      params: [{
        to: QVT_TOKEN_CONTRACT_ADDRESS,
        data: encodeGetUserRewards(walletAddress)
      }, 'latest']
    });

    const rewards = parseInt(data, 16);
    return rewards / Math.pow(10, 18);

  } catch (error: any) {
    console.error("Error getting user rewards:", error);
    return 0;
  }
}

/**
 * Check if contract is deployed and accessible
 */
export async function verifyContract(): Promise<boolean> {
  try {
    const provider = getProvider();
    if (!provider) {
      return false;
    }

    const code = await provider.request({
      method: 'eth_getCode',
      params: [QVT_TOKEN_CONTRACT_ADDRESS, 'latest']
    });

    // If code is '0x', contract doesn't exist
    return code !== '0x';

  } catch (error) {
    console.error("Error verifying contract:", error);
    return false;
  }
}

// =====================
// HELPER FUNCTIONS FOR ENCODING
// =====================
// In production, use ethers.js or web3.js for proper encoding

function encodeBalanceOf(address: string): string {
  // Function signature: balanceOf(address)
  const functionSig = '0x70a08231';
  const paddedAddress = address.substring(2).padStart(64, '0');
  return functionSig + paddedAddress;
}

function encodeTransfer(to: string, amount: number): string {
  // Function signature: transfer(address,uint256)
  const functionSig = '0xa9059cbb';
  const paddedTo = to.substring(2).padStart(64, '0');
  const paddedAmount = amount.toString(16).padStart(64, '0');
  return functionSig + paddedTo + paddedAmount;
}

function encodeRewardQuizCompletion(user: string, amount: number, quizId: string): string {
  // Function signature: rewardQuizCompletion(address,uint256,string)
  // This is simplified - use ethers.js AbiCoder in production
  const functionSig = '0x12345678'; // Replace with actual function signature
  const paddedUser = user.substring(2).padStart(64, '0');
  const paddedAmount = amount.toString(16).padStart(64, '0');
  // String encoding is complex - simplified here
  return functionSig + paddedUser + paddedAmount;
}

function encodeGetUserRewards(address: string): string {
  // Function signature: getUserRewards(address)
  const functionSig = '0x87654321'; // Replace with actual function signature
  const paddedAddress = address.substring(2).padStart(64, '0');
  return functionSig + paddedAddress;
}

async function waitForTransaction(txHash: string): Promise<void> {
  const provider = getProvider();
  if (!provider) return;

  // Poll for transaction receipt (simplified)
  let attempts = 0;
  const maxAttempts = 30;

  while (attempts < maxAttempts) {
    try {
      const receipt = await provider.request({
        method: 'eth_getTransactionReceipt',
        params: [txHash]
      });

      if (receipt && receipt.status) {
        return;
      }
    } catch (error) {
      console.error("Error waiting for transaction:", error);
    }

    await new Promise(resolve => setTimeout(resolve, 2000));
    attempts++;
  }

  throw new Error("Transaction timeout");
}

// =====================
// UTILITY FUNCTIONS
// =====================

export function getContractAddress(): string {
  return QVT_TOKEN_CONTRACT_ADDRESS;
}

export function getRequiredChainId(): number {
  return CHAIN_ID;
}

export async function switchToCorrectNetwork(): Promise<boolean> {
  try {
    const provider = getProvider();
    if (!provider) {
      throw new Error("MetaMask not connected");
    }

    await provider.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: '0x' + CHAIN_ID.toString(16) }],
    });

    toast.success("Network switched successfully");
    return true;

  } catch (error: any) {
    // Chain not added to MetaMask
    if (error.code === 4902) {
      toast.error("Network not found", {
        description: "Please add the network to MetaMask manually"
      });
    } else {
      toast.error("Failed to switch network", {
        description: error.message
      });
    }
    return false;
  }
}
