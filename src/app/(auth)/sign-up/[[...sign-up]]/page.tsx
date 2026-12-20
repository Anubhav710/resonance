import { SignUp } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex-center min-h-screen bg-background">
      <SignUp
        appearance={{ elements: { rootBox: "mx-auto", card: "shadow-lg" } }}
      />
    </div>
  );
}
