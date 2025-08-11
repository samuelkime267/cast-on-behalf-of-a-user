import Button from "@/components/Button";
import Login from "./login";
import AuthProvider from "@/components/AuthProvider";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen">
      {/* <Button>Connect with farcaster</Button> */}
      <AuthProvider>
        <Login />
      </AuthProvider>
    </main>
  );
}
