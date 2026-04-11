import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

/**
 * Módulo de deploy para o contrato de Credenciais SBT.
 * Este script automatiza a publicação do contrato na rede local ou externa.
 */
const CredentialSBTModule = buildModule("CredentialModule", (m) => {
  // O nome aqui deve ser EXATAMENTE o nome da sua 'contract' no arquivo .sol
  const credentialSBT = m.contract("CredentialSBT");

  return { credentialSBT };
});

export default CredentialSBTModule;
