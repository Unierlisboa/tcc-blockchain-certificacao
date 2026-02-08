# Sistema de Rastreabilidade de Credenciais Acadêmicas via Blockchain
## Pesquisa Experimental: Comparativo entre Ecossistemas EVM e Solana

Este repositório é o núcleo técnico da tese de MBA em Engenharia de Software (USP/Esalq) desenvolvida por Rafael. O projeto investiga a aplicação de **Soulbound Tokens (SBT)** como solução para a emissão e verificação de diplomas digitais, focando em imutabilidade, segurança de identidade e eficiência transacional.

### 🎯 Proposta Técnica
A pesquisa utiliza o padrão ERC-721 com restrição de transferência (logic de bloqueio no protocolo) para criar ativos digitais vinculados permanentemente à identidade do portador. O objetivo final é estabelecer uma matriz comparativa de custos ($gas$) e latência entre redes baseadas em Ethereum (EVM) e a rede Solana.

### 🛠️ Stack Tecnológica (Implementação EVM)
* **Framework de Desenvolvimento:** Hardhat v3.1.7 (Beta)
* **Linguagem de Smart Contracts:** Solidity v0.8.28 (Target: Cancun)
* **Biblioteca de Middleware:** Viem v2.45.1 (Interações com Tipagem Estática)
* **Padronização de Ativos:** OpenZeppelin Contracts (Segurança e Auditoria)
* **Ambiente de Runtime:** Node.js v22.15.1

### 🚀 Marco 1: Resultados da Prova de Conceito (EVM)
A primeira fase experimental foi concluída com sucesso em ambiente de simulação determinística (Chain ID 31337).

#### Métricas de Infraestrutura e Execução:
* **Endereço do Contrato:** `0x5FbDB2315678afecb367f032d93F642f64180aa3`
* **Esforço Computacional de Implantação (Deploy):** 1.134.067 unidades de gas.
* **Esforço Computacional de Emissão (Minting):** 100.087 unidades de gas.
* **Hash da Transação de Auditoria:** `0x7a3a51d634846f6a4454ce8afe3669ae4442e560aa52df4b84f9742a03fa4a8c`

#### Validação de Regra de Negócio (SBT):
Foi realizado um teste de estresse simulando uma tentativa de fraude na transferência do diploma. O protocolo de consenso da EVM rejeitou a transação, disparando a exceção programada:
> `Error: reverted with reason string 'SBT: Credenciais academicas nao podem ser transferidas.'`

### ⚙️ Instruções de Reprodução
1. Clone o repositório e instale as dependências: `npm install`
2. Compile os artefatos (ABI/Bytecode): `npx hardhat compile`
3. Inicie o nó RPC local: `npx hardhat node`
4. Execute o módulo de deployment: `npx hardhat ignition deploy ./ignition/modules/CredentialModule.ts --network localhost`
5. Execute a validação funcional: `npx hardhat run scripts/test-sbt.ts --network localhost`

---
*Este projeto encontra-se em fase de desenvolvimento experimental. Novas implementações e dados comparativos serão integrados conforme o cronograma de pesquisa.*