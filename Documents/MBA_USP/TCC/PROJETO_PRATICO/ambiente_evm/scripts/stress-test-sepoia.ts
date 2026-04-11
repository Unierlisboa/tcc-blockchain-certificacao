import { createWalletClient, createPublicClient, http, parseAbiItem, formatUnits } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { sepolia } from "viem/chains";
import crypto from "crypto";

/**
 * SCRIPT DE BENCHMARK E ESTRESSE - BLOCKCHAIN L1 (SEPOLIA)
 * * Este script mensura o desempenho da rede principal de testes da Ethereum.
 * Ideal para coletar dados sobre o impacto do "Block Time" na latência do usuário
 * e a volatilidade das taxas de Gas em uma rede Layer 1.
 */
async function main() {
  // =========================================================================
  // CAMPOS PERSONALIZÁVEIS (Ajuste conforme sua necessidade)
  // =========================================================================
  const PRIVATE_KEY = "";      // Sua Chave Privada (preferencialmente via .env)
  const RPC_URL = "";          // Endpoint RPC da Sepolia (Alchemy/Infura)
  const CONTRACT_ADDRESS = ""; // Endereço do contrato implantado na Sepolia
  const TOTAL_AMOSTRAS = 100;  // Quantidade de transações para o teste
  const NOME_CURSO = "MBA Engenharia de Software - USP"; // Parâmetro do contrato
  // =========================================================================

  // Inicialização da conta e dos clientes de comunicação (Viem)
  const account = privateKeyToAccount(PRIVATE_KEY as `0x${string}`);
  
  // Cliente para envio de transações (Wallet Client)
  const client = createWalletClient({ 
    account, 
    chain: sepolia, 
    transport: http(RPC_URL) 
  });

  // Cliente para consulta de dados e recibos (Public Client)
  const publicClient = createPublicClient({ 
    chain: sepolia, 
    transport: http(RPC_URL) 
  });

  console.log("\n====================================================");
  console.log("🚀 INICIANDO COLETA DE DADOS: ETHEREUM SEPOLIA (L1)");
  console.log(`🎯 Contrato: ${CONTRACT_ADDRESS}`);
  console.log(`📦 Amostras programadas: ${TOTAL_AMOSTRAS}`);
  console.log("====================================================\n");
  
  const results = [];

  for (let i = 1; i <= TOTAL_AMOSTRAS; i++) {
    try {
      const startTime = Date.now();
      
      // Simulação de emissão para um novo endereço aleatório
      const randomAddress = `0x${crypto.randomBytes(20).toString('hex')}` as `0x${string}`;

      /** * Sincronização de Nonce:
       * Em redes L1, o gerenciamento de nonce é crítico. Buscamos o valor mais recente
       * diretamente da rede para evitar erros de substituição ou transações presas.
       */
      const nonce = await publicClient.getTransactionCount({ address: account.address });

      process.stdout.write(`[${i}/${TOTAL_AMOSTRAS}] Enviando transação L1... `);
      
      // Execução da função issueCredential do Contrato SBT
      const hash = await client.writeContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: [parseAbiItem("function issueCredential(address student, string courseName) public")],
        functionName: "issueCredential",
        args: [randomAddress, NOME_CURSO],
        nonce: nonce
      });

      /**
       * Monitoramento do Ciclo de Vida:
       * O tempo de espera aqui reflete o tempo real de mineração de um bloco na Ethereum.
       */
      const receipt = await publicClient.waitForTransactionReceipt({ hash });
      
      const endTime = Date.now();
      const duration = (endTime - startTime) / 1000;

      // Cálculos de Taxas (Gas Used * Preço Efetivo do Gas no bloco)
      const gasPriceGwei = formatUnits(receipt.effectiveGasPrice, 'gwei');
      const totalFeeWei = receipt.gasUsed * receipt.effectiveGasPrice;
      const gasFeeEth = formatUnits(totalFeeWei, 18);

      results.push({
        amostra: i,
        latencia: duration.toFixed(2) + "s",
        gasUsed: receipt.gasUsed.toString(),
        gasPrice: parseFloat(gasPriceGwei).toFixed(4) + " gwei",
        taxaEth: parseFloat(gasFeeEth).toFixed(8) + " ETH" 
      });

      console.log(`✅ OK! | Tempo: ${duration.toFixed(2)}s | Gas: ${receipt.gasUsed} | Custo: ${parseFloat(gasFeeEth).toFixed(8)} ETH`);

    } catch (e: any) {
      console.log(`\n❌ FALHA NA AMOSTRA ${i}:`);
      console.error(e.shortMessage || e.message);
      break; 
    }
  }

  // Resumo Final para Transposição em Tabelas de Resultados
  console.log("\n====================================================");
  console.log("📊 MATRIZ COMPARATIVA DE RESULTADOS - SEPOLIA");
  console.log("====================================================");
  console.table(results);
  
  if (results.length > 0) {
    const avgLat = results.reduce((acc, curr) => acc + parseFloat(curr.latencia), 0) / results.length;
    const avgGas = results.reduce((acc, curr) => acc + parseInt(curr.gasUsed), 0) / results.length;
    const avgFee = results.reduce((acc, curr) => acc + parseFloat(curr.taxaEth), 0) / results.length;
    
    console.log(`MÉDIA DE LATÊNCIA: ${avgLat.toFixed(2)}s`);
    console.log(`MÉDIA DE GAS USED: ${avgGas.toFixed(0)}`);
    console.log(`MÉDIA DA TAXA: ${avgFee.toFixed(8)} ETH`);
  }
  console.log("====================================================\n");
}

main().catch(console.error);