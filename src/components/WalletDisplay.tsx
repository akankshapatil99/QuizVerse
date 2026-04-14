import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Wallet, ExternalLink, Copy, CheckCircle2 } from "lucide-react";
import { formatAddress, getChainName } from "../utils/web3";
import { WalletInfo } from "../utils/web3";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

interface WalletDisplayProps {
  walletInfo: WalletInfo | null;
  onConnect: () => void;
  onDisconnect: () => void;
}

export function WalletDisplay({ walletInfo, onConnect, onDisconnect }: WalletDisplayProps) {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    if (walletInfo?.address) {
      navigator.clipboard.writeText(walletInfo.address);
      setCopied(true);
      toast.success("Address copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!walletInfo?.isConnected) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={onConnect}
        className="gap-2"
      >
        <Wallet className="h-4 w-4" />
        Connect Wallet
      </Button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-2"
    >
      <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-lg">
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
        <span className="text-sm text-muted-foreground">
          {getChainName(walletInfo.chainId)}
        </span>
      </div>
      
      <div className="flex items-center gap-1 px-3 py-1.5 bg-muted rounded-lg">
        <Wallet className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-mono">{formatAddress(walletInfo.address)}</span>
        <Button
          variant="ghost"
          size="sm"
          className="h-6 w-6 p-0"
          onClick={copyAddress}
        >
          {copied ? (
            <CheckCircle2 className="h-3 w-3 text-green-600" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
        </Button>
        <a
          href={`https://etherscan.io/address/${walletInfo.address}`}
          target="_blank"
          rel="noopener noreferrer"
          className="h-6 w-6 p-0 inline-flex items-center justify-center hover:bg-accent rounded"
        >
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={onDisconnect}
        className="text-muted-foreground hover:text-destructive"
      >
        Disconnect
      </Button>
    </motion.div>
  );
}
