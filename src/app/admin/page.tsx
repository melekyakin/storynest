import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, BookOpen, Shield, BarChart3, CreditCard, FileText } from "lucide-react";
import Link from "next/link";

const adminStats = [
  { label: "Total Users", value: "1,247", icon: Users, change: "+12%" },
  { label: "Stories Created", value: "8,432", icon: BookOpen, change: "+24%" },
  { label: "Flagged Content", value: "3", icon: Shield, change: "-50%" },
  { label: "Revenue (MRR)", value: "$4,230", icon: CreditCard, change: "+18%" },
];

const adminLinks = [
  { href: "/admin/users", label: "Manage Users", icon: Users, description: "View and manage user accounts" },
  { href: "/admin/moderation", label: "Content Moderation", icon: Shield, description: "Review flagged stories" },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3, description: "Platform usage and metrics" },
  { href: "/admin/templates", label: "Story Templates", icon: FileText, description: "Manage educational templates" },
];

export default function AdminPage() {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Platform overview and management</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {adminStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className="h-5 w-5 text-gray-400" />
                <Badge variant="success">{stat.change}</Badge>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {adminLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="hover:shadow-md transition-shadow h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <link.icon className="h-6 w-6 text-violet-600" />
                  {link.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">{link.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
