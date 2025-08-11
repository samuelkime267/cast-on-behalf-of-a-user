import { publicClient } from "@/client";
import { IdGatewayABI } from "@/constants/IdGatewayABI";
import getTotalIdCreationPrice from "@/utils/getTotalIdCreationPrice";
import { createWalletClient, http } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { optimism } from "viem/chains";

export async function GET(req: Request) {
  try {
    const { ACCOUNT_PRIVATE_KEY } = process.env;
    if (!ACCOUNT_PRIVATE_KEY) {
      throw new Error("private not found");
    }

    const CONTRACT_ADDRESS = "0x00000000Fc25870C6eD6b6c7E41Fb078b7656f69";
    const account = privateKeyToAccount(`0x${ACCOUNT_PRIVATE_KEY}`);
    const walletClient = createWalletClient({
      account,
      chain: optimism,
      transport: http(),
    });

    const { totalPriceRequired } = await getTotalIdCreationPrice({
      walletClient,
    });

    const { request } = await publicClient.simulateContract({
      address: CONTRACT_ADDRESS,
      abi: IdGatewayABI,
      functionName: "register",
      args: [account.address],
      value: BigInt(totalPriceRequired ?? 0),
    });

    const txHash = await walletClient.writeContract(request);

    const receipt = await publicClient.waitForTransactionReceipt({
      hash: txHash,
    });
    const newFid = parseInt(receipt?.logs[0].topics[2] as string, 16);

    const returnData = { appId: newFid };

    return new Response(JSON.stringify(returnData), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.log(error);

    const errorData = {
      msg: "Something went wrong",
    };

    if (
      typeof error === "object" &&
      error !== null &&
      "message" in error &&
      typeof (error as { message: string }).message === "string"
    ) {
      const message = (error as { message: string }).message;
      errorData.msg = message;
    }

    return new Response(JSON.stringify(errorData), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
