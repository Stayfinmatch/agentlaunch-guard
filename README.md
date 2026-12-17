# agentlaunch-guard (v0.1.0)

Open-source pre-trade BNB Chain (`chainId: 56` & `97`) security middleware for Fetch.ai **Agent Launch** (`@fetchai/agent-launch-sdk` & `uAgents`).

- Verifies token contract origin against `FETAgentVerseDeployer` (`0xedecbc8e118288e1365db14c9c2f3d51e91cc247`)
- Scores bonding-curve top-holder concentration prior to `30,000 FET` PancakeSwap graduation
- Screens BSC counterparties against sanctions, blacklists & address-poisoning via SK Data Labs (`https://skdatalabs.com/usdt-firewall`)
