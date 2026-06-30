import Link from "next/link";
import { APP_NAME } from "@/lib/constants";
import { ArrowLeft } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-gray-500 hover:text-violet-600">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <span className="font-bold text-gray-900 dark:text-white">{APP_NAME} Admin</span>
      </header>
      {children}
    </div>
  );
}
