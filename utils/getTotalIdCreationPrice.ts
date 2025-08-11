import { publicClient } from "@/client";
import { CONTRACT_ADDRESS } from "@/constants/contractAddress";
import { IdGatewayABI } from "@/constants/IdGatewayABI";
import { WalletClient } from "viem";

type getTotalIdCreationPriceProps = {
  walletClient: WalletClient;
};

export default async function getTotalIdCreationPrice({
  walletClient,
}: getTotalIdCreationPriceProps) {
  const price = (await publicClient.readContract({
    address: CONTRACT_ADDRESS,
    abi: IdGatewayABI,
    functionName: "price",
  })) as bigint;

  const gasEstimate = await publicClient.estimateGas({
    account: walletClient.account,
  });

  const gasPrice = await publicClient.getGasPrice();
  const gasFee = gasEstimate * gasPrice;

  const totalPriceRequired = price + gasFee;

  return { totalPriceRequired };
}
