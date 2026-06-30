"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PRICING } from "@/lib/constants";
import { useLanguage } from "@/components/providers/language-provider";
import { CreditCard, Moon, Settings, Shield, User } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3 mb-8">
        <Settings className="h-8 w-8 text-violet-600" />
        {t.settings.title}
      </h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><User className="h-5 w-5" /> {t.settings.account}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t.settings.currentPlan}</p>
                <p className="text-sm text-gray-500">{t.settings.freePlanDesc}</p>
              </div>
              <Badge>{t.common.free}</Badge>
            </div>
            <Button>{t.settings.upgrade} — ${PRICING.premium.price}/mo</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Moon className="h-5 w-5" /> {t.settings.appearance}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              {(["light", "dark", "system"] as const).map((th) => (
                <Button key={th} variant={theme === th ? "default" : "secondary"} size="sm" onClick={() => setTheme(th)}>
                  {t.settings[th]}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" /> {t.settings.safety}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t.settings.safetyDesc}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" /> {t.settings.billing}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500 mb-4">{t.settings.billingDesc}</p>
            <Button variant="secondary">{t.settings.manageBilling}</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
