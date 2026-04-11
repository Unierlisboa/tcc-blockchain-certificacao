/**
 * SCRIPT DE ESTRESSE CONSOLIDADO - SOLANA DEVNET
 * Objetivo: Coleta de métricas para TCC MBA USP/ESALQ
 */

async function runConsolidatedTest() {
  const TOTAL_SAMPLES = 100;
  const results = [];

  console.log("🚀 Iniciando Teste de Performance... Aguarde a conclusão.");

  for (let i = 1; i <= TOTAL_SAMPLES; i++) {
    const startTime = Date.now();
    try {
      const txSignature = await pg.program.methods
        .issueCredential("RAFAEL_LISBOA", "MBA_USP_ESALQ")
        .rpc();

      const endTime = Date.now();
      const duration = (endTime - startTime) / 1000;
      
      // Taxa fixa da Solana (5000 Lamports)
      const feeInSol = 0.000005;

      results.push({ i, latencia: duration, taxa: feeInSol });
      console.log(`[${i}/${TOTAL_SAMPLES}] ✅ ${duration.toFixed(2)}s`);

    } catch (err) {
      console.error(`❌ Erro na amostra ${i}`);
    }
  }

  // CÁLCULO DAS MÉDIAS
  const avgLat = results.reduce((acc, curr) => acc + curr.latencia, 0) / results.length;
  const avgFee = results.reduce((acc, curr) => acc + curr.taxa, 0) / results.length;

  // IMPRESSÃO DA TABELA FORMATADA (TEXTO)
  console.log("\n====================================================");
  console.log("📊 RESUMO TÉCNICO - SOLANA DEVNET");
  console.log("====================================================");
  console.log(`Amostras Coletadas: ${results.length}`);
  console.log(`Média de Latência:   ${avgLat.toFixed(3)}s`);
  console.log(`Taxa Fixa por Transação: ${avgFee.toFixed(8)} SOL`);
  console.log("====================================================\n");
}

runConsolidatedTest();