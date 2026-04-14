import express from "express";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { ethers } from "ethers";
import User from "../models/User.js";

dotenv.config();
const router = express.Router();

const artifactPath = path.join(process.cwd(), "backend", "artifacts", "QVTToken.json");
const artifact = fs.existsSync(artifactPath) ? JSON.parse(fs.readFileSync(artifactPath)) : null;

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL || "https://rpc.ankr.com/eth_sepolia");
const ownerPrivateKey = process.env.OWNER_PRIVATE_KEY || "";
const ownerSigner = ownerPrivateKey ? new ethers.Wallet(ownerPrivateKey, provider) : null;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS || "";

function getContract(sp) {
  return new ethers.Contract(CONTRACT_ADDRESS, artifact.abi || [], sp);
}

router.post("/rewardQuiz", async (req, res) => {
  try {
    const { email, userAddress, amount, quizId } = req.body;
    if (!userAddress || !amount || !quizId)
      return res.status(400).json({ success:false, msg:"Missing fields" });

    let addr;
    try { addr = ethers.getAddress(userAddress); }
    catch { return res.status(400).json({ success:false,msg:"Invalid wallet"}); }

    const qvtR = getContract(provider);
    const qvtO = getContract(ownerSigner);

    let onChainCompleted = false;
    try { onChainCompleted = await qvtR.hasCompletedQuiz(addr, quizId); } catch {}

    let user = email ? await User.findOne({ email }) :
                       await User.findOne({ walletAddress: addr });

    if (onChainCompleted) return res.json({success:false, msg:"Already rewarded (on-chain)"});

    if (user && user.rewards?.find(r=>r.quizId===quizId))
      return res.json({success:false,msg:"Already rewarded (off-chain)"});

    const amountUnits = ethers.parseUnits(amount.toString(), 18);
    const tx = await qvtO.rewardQuizCompletion(addr, amountUnits, quizId);
    const receipt = await tx.wait();

    if (user) {
      user.rewards.push({ amount: amountUnits.toString(), txHash: receipt.transactionHash, quizId });
      const prev = BigInt(user.totalOffchainRewards || "0");
      user.totalOffchainRewards = (prev + BigInt(amountUnits)).toString();
      if (!user.walletAddress) user.walletAddress = addr;
      await user.save();
    }

    return res.json({ success:true, txHash: receipt.transactionHash });
  } catch (e) {
    return res.status(500).json({ success:false, error:e.message });
  }
});

export default router;
