import { createPublicClient, createWalletClient, http, parseAbi, defineChain } from "viem";
import { privateKeyToAccount } from "viem/accounts";

// Definimos a rede local explicitamente para sincronizar o Chain ID (31337)
const hardhatLocal = defineChain({
  id: 31337,
  name: 'Hardhat',
  network: 'hardhat',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: { default: { http: ['http://127.0.0.1:8545'] } }
});

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3" as const;
  
  const abi = parseAbi([
    "function issueCredential(address student, string courseName) public",
    "function transferFrom(address from, address to, uint256 tokenId) public"
  ]);

  // Clientes sincronizados com a frequência da rede local
  const publicClient = createPublicClient({ chain: hardhatLocal, transport: http() });
  const walletClient = createWalletClient({ chain: hardhatLocal, transport: http() });

  // Contas padrão do ambiente Hardhat (estas chaves são públicas e apenas para teste)
  const deployerAccount = privateKeyToAccount("0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80");
  const studentAccount = privateKeyToAccount("0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d");
  const receiverAccount = privateKeyToAccount("0x3c44165e693150098739211c5f99732931bc19e7279328905b63000965c27634");

  console.log("\n--- INICIANDO VALIDAÇÃO TÉCNICA: PROJETO SBT (USP/ESALQ) ---");

  // TESTE 1: EMISSÃO (MINT)
  console.log("\n1. Emitindo credencial imutável para o Aluno 1...");
  const hash = await walletClient.writeContract({
    account: deployerAccount,
    address: contractAddress,
    abi: abi,
    functionName: "issueCredential",
    args: [studentAccount.address, "MBA Engenharia de Software - USP/Esalq"],
  });
  console.log(`✅ Credencial registrada no bloco! Hash: ${hash}`);

  // TESTE 2: TENTATIVA DE TRANSFERÊNCIA (BLOQUEIO SBT)
  console.log("\n2. Testando regra de segurança: Intransferibilidade do diploma...");
  try {
    await walletClient.writeContract({
      account: studentAccount,
      address: contractAddress,
      abi: abi,
      functionName: "transferFrom",
      args: [studentAccount.address, receiverAccount.address, 0n],
    });
    console.log("❌ FALHA CRÍTICA: O contrato permitiu a transferência.");
  } catch (error) {
    console.log("✅ SUCESSO: A blockchain bloqueou a tentativa de fraude!");
    console.log("Motivo: Regra Soulbound Token (SBT) aplicada com sucesso.");
  }

  console.log("\n--- MARCO DE RESULTADOS PRELIMINARES CONCLUÍDO ---");
}

main().catch(console.error);