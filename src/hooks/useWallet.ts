import { useWalletStore, SUPPORTED_CHAINS } from '@/store/walletStore';
export function useWallet() {
  const wallet = useWalletStore();
  const chain = SUPPORTED_CHAINS.find((c) => c.id === wallet.chainId);
  return { ...wallet, chain, supportedChains: SUPPORTED_CHAINS };
}
