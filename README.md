# NFT Project

This project implements an NFT collection using **Hardhat** and **Solidity**. It includes a full test suite for the smart contract and a Docker setup for easy reproducibility.

---

## Project Overview

- **Contract Name:** `NftCollection`
- **Features:**
  - ERC-721 NFT implementation
  - Owner-only minting
  - Max supply limit
  - Transfer functionality
  - Approval for specific addresses and operators
- **Test Suite:**
  - Ensures correct contract setup
  - Verifies minting, transferring, and approvals
  - Validates events (Transfer, Approval, ApprovalForAll)
  
---

## Requirements

- **Docker** (for containerized testing)
- **Node.js 18** (for local development)
- **npm** package manager

> **Note:** Docker handles all dependencies automatically.

---

## Setup Instructions (Local Development)

1. Clone the repository:

```bash
git clone <your-repo-url>
cd nft-project
Install dependencies:

bash
Copy code
npm install --legacy-peer-deps
Compile contracts:

bash
Copy code
npx hardhat compile
Run the test suite:

bash
Copy code
npx hardhat test
Docker Setup
A Docker container is provided to run the project without installing Node.js or Hardhat locally.

Build Docker Image
bash
Copy code
docker build -t nft-contract .
Run Tests in Docker
bash
Copy code
docker run nft-contract
The container will:

Install all dependencies

Compile the smart contracts

Run the full Hardhat test suite

Tool Versions
Node.js: 18.x

Hardhat: 2.28.3

ethers.js: 5.8.0

OpenZeppelin Contracts: 5.1.0

Ethereum Waffle: 3.4.4

Chai: 4.3.7

Mocha: 10.2.0

Hardhat Plugins:

@nomiclabs/hardhat-ethers

@nomiclabs/hardhat-waffle

Notes
Some tests may fail due to Chai syntax issues when using reverted assertions in this setup.

Docker ensures consistency across environments.

All contract logic is implemented in contracts/NftCollection.sol.

Project Structure
bash
Copy code
nft-project/
│
├─ contracts/          # Solidity contracts
│   └─ NftCollection.sol
│
├─ test/               # Hardhat test files
│   └─ NftCollection.test.js
│
├─ node_modules/
├─ package.json
├─ package-lock.json
├─ hardhat.config.cjs
├─ Dockerfile
└─ README.md
Running Tests Summary
Local:

bash
Copy code
npx hardhat test
Docker:

bash
Copy code
docker build -t nft-contract .
docker run nft-contract
All tests (passing or failing) will be displayed in the console.

Author
Satti Suma

B.Tech CSE (Data Science)