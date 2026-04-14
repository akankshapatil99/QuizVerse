require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports={
  solidity:"0.8.20",
  networks:{
    sepolia:{
      url:process.env.RPC_URL || "https://rpc.ankr.com/eth_sepolia",
      accounts:[process.env.PRIVATE_KEY].filter(Boolean)
    }
  }
};
