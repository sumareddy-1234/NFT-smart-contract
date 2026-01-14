// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NftCollection is ERC721, Ownable {
    uint256 public maxSupply;
    uint256 private _tokenIdCounter;

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 maxSupply_
    ) ERC721(name_, symbol_) Ownable(msg.sender) {
        maxSupply = maxSupply_;
    }

    function totalSupply() public view returns (uint256) {
        return _tokenIdCounter;
    }

    function mint(address to) public onlyOwner {
        require(_tokenIdCounter < maxSupply, "Max supply reached");

        _tokenIdCounter++;
        _safeMint(to, _tokenIdCounter);
    }
}
