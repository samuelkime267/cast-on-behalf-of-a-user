"use client";

import { AuthKitProvider } from "@farcaster/auth-kit";

const config = {
  rpcUrl: "https://mainnet.optimism.io",
  domain: "https://communities-synthesis-cable-trainer.trycloudflare.com",
  siweUri:
    "https://communities-synthesis-cable-trainer.trycloudflare.com/login",
};

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthKitProvider config={config}>{children}</AuthKitProvider>;
}
