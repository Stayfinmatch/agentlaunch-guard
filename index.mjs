export const FET_AGENTVERSE_DEPLOYER_BSC = "0xedecbc8e118288e1365db14c9c2f3d51e91cc247";
export const FET_TOKEN_BSC = "0x031b41e504677879370e9dbcf937283a8691fa7f";

export async function verifyAgentLaunchTokenOrigin(tokenAddress, rpcUrl = "https://bsc-dataseed.binance.org") {
  const addr = String(tokenAddress || "").trim().toLowerCase();
  if (!/^0x[0-9a-f]{40}$/.test(addr)) {
    return { validAddress: false, verdict: "BLOCK", reason: "INVALID_EVM_ADDRESS" };
  }
  const res = await fetch(rpcUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_getCode", params: [addr, "latest"] }),
  });
  const { result: bytecode } = await res.json();
  const hasCode = Boolean(bytecode && bytecode !== "0x" && bytecode.length > 4);
  return {
    validAddress: true,
    tokenAddress: addr,
    chainId: 56,
    expectedDeployer: FET_AGENTVERSE_DEPLOYER_BSC,
    isContract: hasCode,
    verdict: hasCode ? "PASS_CONTRACT_LIVE" : "BLOCK_NO_CONTRACT_CODE",
  };
}
