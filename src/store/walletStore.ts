import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Chain {
  id: number;
  name: string;
  symbol: string;
  rpcUrl: string;
  blockExplorer: string;
  icon: string;
}

export const SUPPORTED_CHAINS: Chain[] = [
  { id: 1, name: 'Ethereum', symbol: 'ETH', rpcUrl: 'https://eth.llamarpc.com', blockExplorer: 'https://etherscan.io', icon: '⟠' },
  { id: 8453, name: 'Base', symbol: 'ETH', rpcUrl: 'https://mainnet.base.org', blockExplorer: 'https://basescan.org', icon: '🔵' },
  { id: 137, name: 'Polygon', symbol: 'MATIC', rpcUrl: 'https://polygon-rpc.com', blockExplorer: 'https://polygonscan.com', icon: '🟣' },
  { id: 42161, name: 'Arbitrum', symbol: 'ETH', rpcUrl: 'https://arb1.arbitrum.io/rpc', blockExplorer: 'https://arbiscan.io', icon: '🔵' },
  { id: 10, name: 'Optimism', symbol: 'ETH', rpcUrl: 'https://mainnet.optimism.io', blockExplorer: 'https://optimistic.etherscan.io', icon: '🔴' },
  { id: 56, name: 'BNB Chain', symbol: 'BNB', rpcUrl: 'https://bsc-dataseed.binance.org', blockExplorer: 'https://bscscan.com', icon: '🟡' },
  { id: 43114, name: 'Avalanche', symbol: 'AVAX', rpcUrl: 'https://api.avax.network/ext/bc/C/rpc', blockExplorer: 'https://snowtrace.io', icon: '🔺' },
];

interface WalletStore {
  address: string | null;
  chainId: number | null;
  balance: string;
  isConnecting: boolean;
  isConnected: boolean;
  setAddress: (address: string | null) => void;
  setChainId: (chainId: number | null) => void;
  setBalance: (balance: string) => void;
  setConnecting: (connecting: boolean) => void;
  connect: () => Promise<void>;
  disconnect: () => void;
  switchChain: (chainId: number) => Promise<void>;
}

export const useWalletStore = create<WalletStore>()(
  persist(
    (set, get) => ({
      address: null,
      chainId: null,
      balance: '0',
      isConnecting: false,
      isConnected: false,
      setAddress: (address) => set({ address, isConnected: !!address }),
      setChainId: (chainId) => set({ chainId }),
      setBalance: (balance) => set({ balance }),
      setConnecting: (isConnecting) => set({ isConnecting }),

      connect: async () => {
        if (!(window as any).ethereum) {
          throw new Error('No wallet found. Install MetaMask.');
        }
        set({ isConnecting: true });
        try {
          const provider = (window as any).ethereum;
          const accounts: string[] = await provider.request({ method: 'eth_requestAccounts' });
          const chainIdHex: string = await provider.request({ method: 'eth_chainId' });
          const chainId = parseInt(chainIdHex, 16);
          const balanceHex: string = await provider.request({ method: 'eth_getBalance', params: [accounts[0], 'latest'] });
          const balance = (parseInt(balanceHex, 16) / 1e18).toFixed(4);
          set({ address: accounts[0], chainId, balance, isConnected: true, isConnecting: false });
        } catch {
          set({ isConnecting: false });
          throw new Error('Connection rejected');
        }
      },

      disconnect: () => set({ address: null, chainId: null, balance: '0', isConnected: false }),

      switchChain: async (chainId: number) => {
        const chain = SUPPORTED_CHAINS.find((c) => c.id === chainId);
        if (!chain) throw new Error('Unsupported chain');
        const provider = (window as any).ethereum;
        try {
          await provider.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0x' + chainId.toString(16) }] });
          set({ chainId });
        } catch {
          throw new Error('Chain switch rejected');
        }
      },
    }),
    { name: 'begpt-wallet' }
  )
);
