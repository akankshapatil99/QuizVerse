const hre = require("hardhat");
require("dotenv").config();

async function main(){
  const QVT = await hre.ethers.getContractFactory("QVTToken");
  const q = await QVT.deploy();
  await q.waitForDeployment();
  console.log("Deployed:", await q.getAddress());
}
main();
