import mongoose from "mongoose";

const RewardSchema = new mongoose.Schema({
  amount: String,
  txHash: String,
  quizId: String,
  date: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
  email: { type:String, required:true, unique:true },
  name: String,
  walletAddress: String,
  totalOffchainRewards: { type:String, default:"0" },
  rewards: { type:[RewardSchema], default:[] }
});

export default mongoose.model("User", UserSchema);
