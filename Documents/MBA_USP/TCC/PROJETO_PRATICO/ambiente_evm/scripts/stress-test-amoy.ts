import { createWalletClient, createPublicClient, http, parseAbiItem, formatUnits } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { polygonAmoy } from "viem/chains"; 
import crypto from "crypto";

/**
 * SCRIPT DE BENCHMARK E ESTRESSE - BLOCKCHAIN L2
 * Este script automatiza a emissão de múltiplas transações sequenciais para
 * coletar métricas de latência e custo computacional (Gas).
 */
async function main() {
  // =========================================================================
  // CAMPOS PERSONALIZÁVEIS (Ajuste conforme sua necessidade)
  // =========================================================================
  const PRIVATE_KEY = "";      // Sua Chave Privada (preferencialmente via .env)
  const RPC_URL = "";          // Endpoint RPC da rede (Alchemy, Infura, etc)
  const CONTRACT_ADDRESS = ""; // Endereço do contrato inteligente implantado
  const TOTAL_AMOSTRAS = 100;  // Quantidade de transações para o teste
  const NOME_CURSO = "MBA Engenharia de Software - USP"; // Parâmetro do contrato
  // =========================================================================

  // Inicialização da conta e dos clientes de comunicação (Viem)
  const account = privateKeyToAccount(PRIVATE_KEY as `0x${string}`);
  
  // Cliente para envio de transações (Wallet)
  const client = createWalletClient({ 
    account, 
    chain: polygonAmoy, 
    transport: http(RPC_URL) 
  });

  // Cliente para leitura e consulta de dados (Public)
  const publicClient = createPublicClient({ 
    chain: polygonAmoy, 
    transport: http(RPC_URL) 
  });

  console.log("\n====================================================");
  console.log("🚀 INICIANDO COLETA DE DADOS: POLYGON AMOY (L2)");
  console.log(`🎯 Alvo: ${CONTRACT_ADDRESS}`);
  console.log(`📦 Amostras: ${TOTAL_AMOSTRAS}`);
  console.log("====================================================\n");
  
  const results = [];

  for (let i = 1; i <= TOTAL_AMOSTRAS; i++) {
    try {
      const startTime = Date.now();
      
      // Geração de endereço aleatório para simular a emissão para diferentes alunos
      const randomAddress = `0x${crypto.randomBytes(20).toString('hex')}` as `0x${string}`;

      /** * Sincronização manual de Nonce.
       * Essencial em testes de alta frequência para evitar erros de 'nonce too low'
       * causados pelo atraso na propagação entre nós.
       */
      const nonce = await publicClient.getTransactionCount({ address: account.address });

      process.stdout.write(`[${i}/${TOTAL_AMOSTRAS}] Processando transação... `);
      
      // Chamada de escrita no contrato (Issue Credential)
      const hash = await client.writeContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: [parseAbiItem("function issueCredential(address student, string courseName) public")],
        functionName: "issueCredential",
        args: [randomAddress, NOME_CURSO],
        nonce: nonce
      });

      /**
       * Espera pela confirmação (Mineração).
       * É neste ponto que a latência da rede (Block Time) é efetivamente medida.
       */
      const receipt = await publicClient.waitForTransactionReceipt({ hash });
      
      const endTime = Date.now();
      const duration = (endTime - startTime) / 1000;

      // Cálculos de Gas e Custos Reais
      const gasPriceGwei = formatUnits(receipt.effectiveGasPrice, 'gwei');
      const totalFeeWei = receipt.gasUsed * receipt.effectiveGasPrice;
      const gasFeePol = formatUnits(totalFeeWei, 18);

      results.push({
        amostra: i,
        latencia: duration.toFixed(2) + "s",
        gasUsed: receipt.gasUsed.toString(),
        gasPrice: parseFloat(gasPriceGwei).toFixed(4) + " gwei",
        taxaPOL: parseFloat(gasFeePol).toFixed(8) + " POL" 
      });

      console.log(`✅ OK! | Tempo: ${duration.toFixed(2)}s | Gas: ${receipt.gasUsed} | Custo: ${parseFloat(gasFeePol).toFixed(8)} POL`);

    } catch (e: any) {
      console.log(`\n❌ FALHA NA AMOSTRA ${i}:`);
      console.error(e.shortMessage || e.message);
      break; // Interrompe o teste caso o saldo acabe ou a rede falhe
    }
  }

  // Geração da Matriz Comparativa Final
  console.log("\n====================================================");
  console.log("📊 RESUMO DOS RESULTADOS TÉCNICOS");
  console.log("====================================================");
  console.table(results);
  
  if (results.length > 0) {
    const avgLat = results.reduce((acc, curr) => acc + parseFloat(curr.latencia), 0) / results.length;
    const avgGas = results.reduce((acc, curr) => acc + parseInt(curr.gasUsed), 0) / results.length;
    const avgFee = results.reduce((acc, curr) => acc + parseFloat(curr.taxaPOL), 0) / results.length;
    
    console.log(`MÉDIA DE LATÊNCIA: ${avgLat.toFixed(2)}s`);
    console.log(`MÉDIA DE GAS USED: ${avgGas.toFixed(0)}`);
    console.log(`MÉDIA DA TAXA: ${avgFee.toFixed(8)} POL`);
  }
  console.log("====================================================\n");
}

main().catch(console.error);