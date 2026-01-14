const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NftCollection", function () {
  let nft;
  let owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    const NftCollection = await ethers.getContractFactory("NftCollection");
    nft = await NftCollection.deploy("MyNFT", "MNFT", 2);
    await nft.deployed();
  });

  it("Should set correct name, symbol, and initial supply", async function () {
    expect(await nft.name()).to.equal("MyNFT");
    expect(await nft.symbol()).to.equal("MNFT");
    expect((await nft.totalSupply()).toNumber()).to.equal(0);
  });

  it("Should allow only owner to mint", async function () {
    await expect(
      nft.connect(addr1).mint(addr1.address)
    ).to.be.reverted;
  });

  it("Should mint NFT successfully and increase supply", async function () {
    await nft.mint(addr1.address);

    expect((await nft.totalSupply()).toNumber()).to.equal(1);
    expect(await nft.ownerOf(1)).to.equal(addr1.address);
  });

  it("Should revert if minting exceeds max supply", async function () {
    await nft.mint(addr1.address);
    await nft.mint(addr2.address);

    await expect(
      nft.mint(owner.address)
    ).to.be.reverted;
  });

  it("Should transfer token correctly", async function () {
    await nft.mint(owner.address);
    await nft.transferFrom(owner.address, addr1.address, 1);

    expect(await nft.ownerOf(1)).to.equal(addr1.address);
  });

  it("Should revert transfer of non-existent token", async function () {
    await expect(
      nft.transferFrom(owner.address, addr1.address, 99)
    ).to.be.reverted;
  });

  it("Should allow approved address to transfer token", async function () {
    await nft.mint(owner.address);
    await nft.approve(addr1.address, 1);

    await nft.connect(addr1).transferFrom(owner.address, addr2.address, 1);
    expect(await nft.ownerOf(1)).to.equal(addr2.address);
  });

  it("Should allow operator approval for all tokens", async function () {
    await nft.mint(owner.address);
    await nft.setApprovalForAll(addr1.address, true);

    await nft.connect(addr1).transferFrom(owner.address, addr2.address, 1);
    expect(await nft.ownerOf(1)).to.equal(addr2.address);
  });

  it("Should emit Transfer event on mint", async function () {
    const tx = await nft.mint(owner.address);
    const receipt = await tx.wait();

    expect(receipt.events[0].event).to.equal("Transfer");
  });
});
