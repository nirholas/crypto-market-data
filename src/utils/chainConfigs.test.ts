import { describe, it, expect } from 'vitest';
import { CHAIN_CONFIGS, CHAINS_LIST, EVM_CHAINS, NON_EVM_CHAINS } from './chainConfigs';

describe('chain configs', () => {
  it('registers every chain under its own id', () => {
    for (const [key, chain] of Object.entries(CHAIN_CONFIGS)) {
      expect(chain.id).toBe(key);
    }
  });

  it('has unique chain ids across the supported chains', () => {
    const chainIds = CHAINS_LIST.map((c) => c.chainId);
    expect(new Set(chainIds).size).toBe(chainIds.length);
  });

  it('provides an https RPC and explorer URL and a native currency for each chain', () => {
    for (const chain of CHAINS_LIST) {
      expect(chain.rpcUrl).toMatch(/^https:\/\//);
      expect(chain.explorerUrl).toMatch(/^https:\/\//);
      expect(chain.nativeCurrency.symbol.length).toBeGreaterThan(0);
      expect(chain.nativeCurrency.decimals).toBeGreaterThan(0);
    }
  });

  it('partitions chains into EVM and non-EVM without overlap', () => {
    expect(EVM_CHAINS.length + NON_EVM_CHAINS.length).toBe(CHAINS_LIST.length);
    expect(NON_EVM_CHAINS.map((c) => c.id)).toContain('solana');
    expect(EVM_CHAINS.map((c) => c.id)).toContain('ethereum');
  });
});
