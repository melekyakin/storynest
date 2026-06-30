import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function SignInPage() {
  const { userId } = await auth();
  if (userId) redirect("/dashboard");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center kid-sky-bg kid-stars-bg relative overflow-hidden p-4">
      <div className="absolute top-20 left-10 text-4xl opacity-30 animate-float">🌟</div>
      <div className="absolute bottom-20 right-10 text-4xl opacity-30 animate-wiggle">🎈</div>
      <div className="text-center mb-8 relative z-10">
        <span className="text-6xl block mb-4 animate-bounce-soft">🪺</span>
        <h1 className="heading-fun text-3xl rainbow-text-warm">StoryNest</h1>
        <p className="text-purple-600 dark:text-purple-300 mt-2 font-medium">✨ Hikaye dünyasına hoş geldin!</p>
      </div>
      <div className="relative z-10">
        <SignIn />
      </div>
    </div>
  );
}
