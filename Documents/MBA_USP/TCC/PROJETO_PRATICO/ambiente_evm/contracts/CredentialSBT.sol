// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CredentialSBT is ERC721, Ownable {
    uint256 private _nextTokenId;

    // Evento para rastreabilidade: gera um log no bloco para auditoria
    event CredentialIssued(address indexed student, uint256 tokenId, string courseName);

    // O construtor define o nome e o símbolo do token (Diploma MBA-USP)
    constructor() ERC721("CredentialSBT", "MBA-USP") Ownable(msg.sender) {}

    /**
     * @dev Emite uma nova credencial. Apenas o dono do contrato (a faculdade) pode chamar.
     */
    function issueCredential(address student, string memory courseName) public onlyOwner {
        uint256 tokenId = _nextTokenId++;
        _safeMint(student, tokenId);
        emit CredentialIssued(student, tokenId, courseName);
    }

    /**
     * @dev Bloqueia transferências. Isso torna o NFT um 'Soulbound Token'.
     * Qualquer tentativa de transferir o diploma para outra carteira resultará em erro.
     */
    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        address from = _ownerOf(tokenId);
        // Se o token já existe (from != address(0)) e está sendo enviado para alguém (to != address(0))
        if (from != address(0) && to != address(0)) {
            revert("SBT: Credenciais academicas nao podem ser transferidas.");
        }
        return super._update(to, tokenId, auth);
    }
}