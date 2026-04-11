import { HardhatUserConfig } from "hardhat/config";
import hardhatToolboxViem from "@nomicfoundation/hardhat-toolbox-viem";
import * as dotenv from "dotenv";

dotenv.config();

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      type: "http",
      url: 
      "URL-SEPOLIA",
      accounts: ["CHAVE-PRIVADA"],
    },
    polygonAmoy: {
      type: "http",
      url: 
      "URL-AMOY",
      accounts: ["CHAVE-PRIVADA"],
      chainId: 80002,
    }
  },
  plugins: [hardhatToolboxViem]
};

export default config;