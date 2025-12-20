FundWithWID – Blockchain Crowdfunding Platform
 
FundWithWID is a decentralized fundraising platform designed for community-driven projects. Users can easily create campaigns, set funding goals, and receive contributions in ERC20 tokens. Funds are released to the creator only when the goal is met, and if the campaign falls short, contributors are able to withdraw their tokens with no middleman involved.
 
Overview & Problem Solving
The goal of FundWithWID is to make crowdfunding more transparent, secure, and fair by moving the entire process onto the blockchain. Using smart contracts, the platform handles:

● Campaign creation
● Tracking contributions
● Verifying funding goals and deadlines
● Releasing funds only when goals are met
● Returning tokens to contributors if a campaign fails
●
All of this happens automatically, without any middleman.

Our Solution
FundWithWID provides a decentralized crowdfunding system where:

● Campaign rules are enforced automatically by smart contracts
● Funds are released only when campaign goals are reached
● Contributors can safely reclaim their funds if a campaign doesn’t succeed
● All transactions are transparent and verifiable on the blockchain
This ensures a trustworthy and efficient crowdfunding experience for both creators and contributors.

 

 

Core Features
● Create a fundraising campaign
● Set funding goal (in ERC20 tokens) and deadline
● Contribute ERC20 tokens to project
● Track total amount raised
● Creator withdraws funds only if goal is met
● Automatic refunds if campaign fails
● Display all active and completed campaigns
● Contributor dashboard to track contributions
Smart Contract (Solidity)
The smart contract is at the core of FundWithWID and handles all the rules and logic for crowdfunding.

Key Components:

● A Campaign struct to store campaign details
● Mappings to track contributions from each user
● Deadline checks using block.timestamp to enforce campaign timelines
● Events to log important actions such as campaign creation, contributions, withdrawals, and refunds
Main Functions:

● createCampaign() – allows users to start a new campaign
● contribute() – lets contributors fund a campaign
● withdraw() – enables the creator to withdraw funds once the goal is met
● refund() – allows contributors to reclaim their tokens if a campaign fails
Frontend
The frontend provides a user-friendly interface for interacting with the platform:

● A home page showing all campaigns
● A campaign creation form
● A contribution page
● Progress bar (% funded so far)
● A dashboard for contribution history
Built With
FundWithWID was built using the following technologies:

● Solidity – for writing the smart contracts
● Hardhat – for compiling, testing, and deploying smart contracts
● React / Next.js – for building the frontend interface
● Ethers.js – to connect the frontend with the blockchain
● ERC20 Tokens – for handling contributions securely
Workflow
Planning & Setup
The team discussed what the platform should include and agreed on roles for the contract, frontend, and documentation.

Smart Contract Development
We implemented the core campaign logic, including creation, contributions, withdrawals, and refunds, and added events and basic safety checks.
Testing was done using Hardhat.

Frontend Development
The frontend team built the main pages, added MetaMask connection, and set up the interaction between the UI and the deployed contract.
Components like the progress bar and dashboard were added afterward.

Integration
Once both parts were ready, we connected the contract address to the frontend and tested the entire flow:
create → contribute → withdraw&refund.

Review & Improvements
We made UI adjustments, fixed bugs, and refined the user experience after testing as a group.

Documentation & Presentation
We documented how the project works and prepared the slides for the final presentation.

Deployment
The smart contract was deployed to a testnet, and the frontend was deployed using Vercel.

 

Team
● Smart Contract: Defi Nurse
● Frontend: Jemmy & Faithy
● Documentation: Jumoke
 
