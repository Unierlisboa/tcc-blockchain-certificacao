Memorial Descritivo e Diário de Bordo Técnico

1. Fase de Preparação: O Arsenal Tecnológico

Período: 05 de Janeiro a 11 de Janeiro de 2026 

Nesta etapa, o foco foi a estruturação do ambiente de desenvolvimento necessário para a pesquisa experimental. O objetivo central é estabelecer um cenário controlado para comparar as redes Ethereum, Polygon e Solana.


Ambiente Base: Instalação do Visual Studio Code e Node.js para gestão de dependências.


Versionamento: Configuração do Git e repositório público no GitHub para transparência dos artefatos.


Ecossistema EVM: Adoção do framework Hardhat para gerenciar o ciclo de compilação em Solidity.


Ecossistema Solana: Instalação da linguagem Rust e do framework Anchor conforme definido na metodologia.

2. Desafios de Infraestrutura: Implementação do ambiente da Solana

Período: 12 de Janeiro a 18 de Janeiro de 2026 

A preparação do ambiente Solana apresentou obstáculos significativos que exigiram intervenções manuais e ajustes de baixo nível no sistema operacional Windows:


Falha de Protocolo SSL/TLS: O utilitário curl apresentou erros de handshake ao tentar baixar a Solana CLI.


Resolução: Optou-se pelo download manual e configuração dos binários da versão v1.18.26 via GitHub.


Gestão de Variáveis de Sistema: Foi necessário o mapeamento manual do PATH para garantir a execução global dos comandos.


Dependência de Compilação (MSVC): Identificou-se que o framework Anchor dependia do linker C++ da Microsoft.


Resolução: Instalação do Visual Studio Community e ferramentas de construção C++ para viabilizar o uso do compilador Rust.

3. Mudança de Direção e Validação EVM

Data: 18 de Janeiro a 01 de Fevereiro de 2026 


Devido à complexidade da stack Solana e à necessidade de resultados tangíveis para o marco de 10/02, a prioridade foi deslocada para a conclusão da Prova de Conceito (PoC) em ambiente EVM local.

Depuração e Correção de Rota

Conflitos de Template: Durante a inicialização do Hardhat, houve a necessidade de purgar contratos de exemplo (Counter.sol) e configurações residuais para evitar erros de importação.


Erro de Chain ID: O script de validação via biblioteca Viem apresentou falha inicial por divergência no identificador da rede.


Diagnóstico: O sistema esperava o Chain ID 31337 (Hardhat Local), mas a configuração do cliente estava genérica.


Resolução: Reconfiguração dos clientes de carteira para sincronização explícita com o nó local.


4. Resultados Alcançados: Prova de Conceito (PoC)

Data: 02 de Fevereiro a 08 de Fevereiro de 2026 

A execução final validou as premissas de Soulbound Tokens (SBT) para o TCC na USP/Esalq:


Deploy com Hardhat Ignition: O contrato CredentialSBT foi instanciado no endereço 0x5FbDB2315678afecb367f032d93F642f64180aa3.


Esforço Computacional: O registro da lógica consumiu 1.134.067 unidades de gas.


Emissão de Credencial (Mint): Sucesso no registro da primeira credencial acadêmica imutável.


Hash: 0x7a3a51d634846f6a4454ce8afe3669ae4442e560aa52df4b84f9742a03fa4a8c.


Custo: 100.087 unidades de gas.


Teste de Segurança (SBT Check): A tentativa de transferir o token entre carteiras foi bloqueada com sucesso pelo protocolo.


Mensagem de Erro: 'SBT: Credenciais academicas nao podem ser transferidas.'.

5. Evolução da Pesquisa
Os artefatos básicos foram devidamente instanciados, permitindo que a pesquisa avance para a fase de comparação de métricas de custo e tempo de transação em ambientes públicos e redes de Camada 2. O projeto permanece em regime de desenvolvimento contínuo para integrar a solução Solana na matriz comparativa final.