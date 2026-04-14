import { toast } from "sonner@2.0.3";

// MetaMask wallet connection utilities
declare global {
  interface Window {
    ethereum?: any;
  }
}

export interface WalletInfo {
  address: string;
  chainId: number;
  isConnected: boolean;
}

export async function connectMetaMask(): Promise<WalletInfo | null> {
  try {
    // Check if MetaMask is installed
    if (typeof window.ethereum === 'undefined') {
      toast.error("MetaMask not detected", {
        description: "Please install MetaMask extension to connect your wallet"
      });
      return null;
    }

    // Request account access
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });

    if (!accounts || accounts.length === 0) {
      toast.error("No accounts found");
      return null;
    }

    // Get chain ID
    const chainId = await window.ethereum.request({
      method: 'eth_chainId'
    });

    const walletInfo: WalletInfo = {
      address: accounts[0],
      chainId: parseInt(chainId, 16),
      isConnected: true
    };

    toast.success("Wallet Connected!", {
      description: `Address: ${formatAddress(walletInfo.address)}`
    });

    return walletInfo;
  } catch (error: any) {
    if (error.code === 4001) {
      toast.error("Connection rejected", {
        description: "You rejected the connection request"
      });
    } else {
      toast.error("Connection failed", {
        description: error.message || "Failed to connect to MetaMask"
      });
    }
    return null;
  }
}

export function formatAddress(address: string): string {
  if (!address) return "";
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

export function getChainName(chainId: number): string {
  const chains: Record<number, string> = {
    1: "Ethereum Mainnet",
    5: "Goerli Testnet",
    11155111: "Sepolia Testnet",
    137: "Polygon Mainnet",
    80001: "Mumbai Testnet",
    56: "BSC Mainnet",
    97: "BSC Testnet"
  };
  return chains[chainId] || `Chain ID: ${chainId}`;
}

export async function disconnectWallet(): Promise<void> {
  // MetaMask doesn't have a disconnect method, but we can clear the state
  toast.info("Wallet disconnected");
}

// Listen for account changes
export function setupWalletListeners(
  onAccountsChanged: (accounts: string[]) => void,
  onChainChanged: (chainId: string) => void
): void {
  if (typeof window.ethereum !== 'undefined') {
    window.ethereum.on('accountsChanged', onAccountsChanged);
    window.ethereum.on('chainChanged', onChainChanged);
  }
}

// Remove listeners
export function removeWalletListeners(
  onAccountsChanged: (accounts: string[]) => void,
  onChainChanged: (chainId: string) => void
): void {
  if (typeof window.ethereum !== 'undefined') {
    window.ethereum.removeListener('accountsChanged', onAccountsChanged);
    window.ethereum.removeListener('chainChanged', onChainChanged);
  }
}

// Mock function to simulate sending tokens to wallet
// In a real implementation, this would interact with a smart contract
export async function sendTokensToWallet(
  address: string,
  amount: number
): Promise<boolean> {
  try {
    // This is a mock implementation
    // In production, you would call a smart contract method here
    console.log(`Sending ${amount} QVT to ${address}`);
    
    toast.success("Tokens Transferred!", {
      description: `${amount} QVT sent to your wallet`
    });
    
    return true;
  } catch (error) {
    toast.error("Transfer failed", {
      description: "Failed to send tokens to wallet"
    });
    return false;
  }
}
