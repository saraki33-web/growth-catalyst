import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Bell,
  Calendar,
  CaretDown,
  ChartBar,
  ChartLine,
  ChartPie,
  Check,
  Copy,
  DotsThree,
  DotsThreeVertical,
  Eye,
  Flask,
  Funnel,
  Gear,
  House,
  Lightning,
  MagnifyingGlass,
  Moon,
  PencilSimple,
  Plus,
  SignOut,
  Sparkle,
  SquaresFour,
  Sun,
  Target,
  Trash,
  TrendUp,
  User,
  Users,
  Wallet,
} from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { BRAND_NAME, NAV_ITEMS, STATUS_LABELS, IMPACT_LABELS } from "@/constants";
import type { Experiment, FunnelStep, Metric, ThemeMode } from "@/types";

const MOCK_METRICS: Metric[] = [
  { id: "m1", label: "Monthly Visitors", value: "124.5K", change: 12.4, changeLabel: "vs last month", data: [30, 45, 35, 50, 55, 48, 60, 70, 65, 80, 75, 90] },
  { id: "m2", label: "Conversion Rate", value: "3.24%", change: 2.1, changeLabel: "vs last month", data: [2.1, 2.3, 2.2, 2.5, 2.8, 2.9, 3.0, 3.1, 3.0, 3.2, 3.2, 3.24] },
  { id: "m3", label: "Avg. Order Value", value: "$84.20", change: -1.2, changeLabel: "vs last month", data: [80, 82, 81, 83, 85, 84, 86, 85, 84, 85, 84, 84.2] },
  { id: "m4", label: "Churn Rate", value: "2.1%", change: -0.4, changeLabel: "vs last month", data: [2.8, 2.7, 2.6, 2.5, 2.4, 2.3, 2.2, 2.2, 2.1, 2.1, 2.1, 2.1] },
];

const MOCK_EXPERIMENTS: Experiment[] = [
  { id: "e1", title: "Homepage hero CTA color", hypothesis: "A higher contrast CTA will increase click-through rate.", status: "testing", owner: "Abebe K.", impact: "high", confidence: 72, createdAt: "2025-06-10" },
  { id: "e2", title: "Checkout progress indicator", hypothesis: "Showing progress reduces cart abandonment.", status: "scaling", owner: "Tigist M.", impact: "medium", confidence: 88, createdAt: "2025-05-22" },
  { id: "e3", title: "Onboarding tooltip tour", hypothesis: "Guided tour improves activation rate.", status: "winner", owner: "Hanna T.", impact: "high", confidence: 95, createdAt: "2025-04-18" },
  { id: "e4", title: "Pricing page testimonials", hypothesis: "Social proof increases plan upgrades.", status: "ideation", owner: "Dawit A.", impact: "low", confidence: 45, createdAt: "2025-07-01" },
  { id: "e5", title: "Mobile nav sticky bar", hypothesis: "Sticky nav improves mobile engagement.", status: "archived", owner: "Abebe K.", impact: "medium", confidence: 60, createdAt: "2025-03-15" },
];

const FUNNEL: FunnelStep[] = [
  { id: "f1", name: "Landing Page", visitors: 124500, conversionRate: 100, dropOff: 0 },
  { id: "f2", name: "Sign Up", visitors: 42120, conversionRate: 33.8, dropOff: 66.2 },
  { id: "f3", name: "Activation", visitors: 18954, conversionRate: 15.2, dropOff: 84.8 },
  { id: "f4", name: "Purchase", visitors: 5231, conversionRate: 4.2, dropOff: 95.8 },
];

const NOTIFICATIONS = [
  { id: "n1", title: "Experiment won", message: "Onboarding tooltip tour reached 95% confidence.", time: "2m ago", read: false },
  { id: "n2", title: "Weekly digest", message: "Your growth report is ready to view.", time: "1h ago", read: false },
  { id: "n3", title: "Team invite", message: "Dawit accepted your invitation.", time: "3h ago", read: true },
];

function formatNumber(n: number) {
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);
}

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 120;
  const height = 40;
  const step = width / (data.length - 1);
  const points = data
    .map((v, i) => {
      const x = i * step;
      const y = height - ((v - min) / range) * (height - 8) - 4;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-10 w-28 overflow-visible" preserveAspectRatio="none">
      <polyline fill="none" stroke={color} strokeWidth={2} points={points} />
    </svg>
  );
}

function StatusBadge({ status }: { status: string }) {
  const variants: Record<string, string> = {
    ideation: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
    testing: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    scaling: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
    winner: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    archived: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[status] || variants.archived}`}>
      {STATUS_LABELS[status] || status}
    </span>
  );
}

function ImpactBadge({ impact }: { impact: string }) {
  const colors: Record<string, string> = {
    high: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
    medium: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
    low: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[impact] || colors.low}`}>
      {IMPACT_LABELS[impact] || impact}
    </span>
  );
}

function ThemeToggle({ theme, setTheme }: { theme: ThemeMode; setTheme: (t: ThemeMode) => void }) {
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground shadow-xs transition-colors hover:bg-accent"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={18} weight="duotone" /> : <Moon size={18} weight="duotone" />}
    </button>
  );
}

export default function DesignSystemInspector() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedExperiment, setSelectedExperiment] = useState<Experiment | null>(null);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const bars = FUNNEL.map((step, i) => {
      const h = (step.conversionRate / 100) * (height * 0.8);
      return { x: i * (width / FUNNEL.length) + 16, y: height - h - 24, w: width / FUNNEL.length - 32, h };
    });

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      bars.forEach((bar, i) => {
        const progress = Math.min(1, frame / (30 + i * 10));
        const currentH = bar.h * progress;
        const y = bar.y + bar.h - currentH;
        ctx.fillStyle = theme === "dark" ? "rgba(99,102,241,0.7)" : "rgba(24,119,242,0.7)";
        ctx.beginPath();
        ctx.roundRect(bar.x, y, bar.w, currentH, 8);
        ctx.fill();
      });
      frame++;
      if (frame < 120) requestAnimationFrame(animate);
    };
    animate();
  }, [theme, activeTab]);

  const filteredExperiments = useMemo(() => {
    return MOCK_EXPERIMENTS.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()) || e.owner.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  const unreadCount = NOTIFICATIONS.filter((n) => !n.read).length;

  const copyDesignTokens = () => {
    const tokens = {
      colors: {
        primary: "#1877F2",
        primaryDark: "#166fe5",
        success: "#22c55e",
        warning: "#f59e0b",
        danger: "#ef4444",
      },
      radius: "0.625rem",
      font: "Inter, system-ui, sans-serif",
    };
    navigator.clipboard.writeText(JSON.stringify(tokens, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MOCK_METRICS.map((metric) => (
          <Card key={metric.id} className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardDescription>{metric.label}</CardDescription>
              <CardTitle className="text-3xl">{metric.value}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-end justify-between">
              <div className="space-y-1">
                <div className={`flex items-center gap-1 text-sm font-medium ${metric.change >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                  {metric.change >= 0 ? <TrendUp size={16} /> : <TrendUp size={16} className="rotate-180" />}
                  {metric.change > 0 ? `+${metric.change}%` : `${metric.change}%`}
                </div>
                <p className="text-xs text-muted-foreground">{metric.changeLabel}</p>
              </div>
              <MiniSparkline data={metric.data} color={metric.change >= 0 ? "#22c55e" : "#f43f5e"} />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
            <CardDescription>Visitor drop-off across key conversion steps.</CardDescription>
          </CardHeader>
          <CardContent>
            <canvas ref={canvasRef} className="h-64 w-full" />
            <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs text-muted-foreground">
              {FUNNEL.map((step) => (
                <div key={step.id}>
                  <p className="font-medium text-foreground">{step.name}</p>
                  <p>{formatNumber(step.visitors)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Experiments</CardTitle>
            <CardDescription>Recent growth experiments by confidence.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {MOCK_EXPERIMENTS.slice(0, 4).map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{exp.title}</span>
                  <span className="text-xs text-muted-foreground">{exp.confidence}%</span>
                </div>
                <Progress value={exp.confidence} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderExperiments = () => (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm">
          <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input placeholder="Search experiments..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Button className="w-fit gap-2 bg-[#1877F2] hover:bg-[#166fe5]">
          <Plus size={18} weight="bold" /> New Experiment
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-medium">Experiment</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Impact</th>
                <th className="px-6 py-3 font-medium">Confidence</th>
                <th className="px-6 py-3 font-medium">Owner</th>
                <th className="px-6 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredExperiments.map((exp) => (
                <tr key={exp.id} className="hover:bg-muted/30">
                  <td className="px-6 py-4">
                    <div className="font-medium">{exp.title}</div>
                    <div className="text-xs text-muted-foreground">{exp.hypothesis}</div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={exp.status} />
                  </td>
                  <td className="px-6 py-4">
                    <ImpactBadge impact={exp.impact} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Progress value={exp.confidence} className="h-2 w-20" />
                      <span className="text-xs">{exp.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{exp.owner}</td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="icon" onClick={() => setSelectedExperiment(exp)}>
                      <Eye size={18} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredExperiments.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">No experiments found.</div>
        )}
      </Card>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Visitors", value: "1.2M", icon: Users, color: "text-blue-600" },
          { label: "Revenue", value: "$84.2K", icon: Wallet, color: "text-emerald-600" },
          { label: "Experiments", value: "24", icon: Flask, color: "text-violet-600" },
          { label: "Active Goals", value: "8", icon: Target, color: "text-amber-600" },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="flex items-center gap-4 pt-6">
              <div className={`rounded-lg bg-muted p-3 ${item.color}`}>
                <item.icon size={24} weight="duotone" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="text-2xl font-semibold">{item.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Channel Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: "Organic Search", value: 45, color: "bg-blue-500" },
              { name: "Paid Social", value: 25, color: "bg-violet-500" },
              { name: "Direct", value: 20, color: "bg-emerald-500" },
              { name: "Referral", value: 10, color: "bg-amber-500" },
            ].map((c) => (
              <div key={c.name} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>{c.name}</span>
                  <span className="text-muted-foreground">{c.value}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDesignSystem = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Design System</h2>
          <p className="text-sm text-muted-foreground">Tokens, components, and patterns used across the app.</p>
        </div>
        <Button onClick={copyDesignTokens} variant="outline" className="gap-2">
          {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? "Copied" : "Copy Tokens"}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Color Palette</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { name: "Facebook Blue", value: "#1877F2" },
              { name: "Success", value: "#22c55e" },
              { name: "Warning", value: "#f59e0b" },
              { name: "Danger", value: "#ef4444" },
            ].map((c) => (
              <div key={c.name} className="space-y-1">
                <div className="h-12 rounded-lg border" style={{ backgroundColor: c.value }} />
                <p className="text-xs font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.value}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Components</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Switch defaultChecked />
              <Label>Toggle</Label>
            </div>
            <Progress value={65} />
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1877F2] text-white">
              <Sparkle size={20} weight="fill" />
            </div>
            <span className="text-lg font-bold tracking-tight">{BRAND_NAME}</span>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => setActiveTab(item.href.replace("#", ""))}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${activeTab === item.href.replace("#", "") ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <div className="relative">
              <button onClick={() => setNotificationsOpen((p) => !p)} className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background hover:bg-accent">
                <Bell size={18} />
                {unreadCount > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] text-white">{unreadCount}</span>}
              </button>
              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-12 w-80 rounded-lg border bg-popover p-2 shadow-lg"
                  >
                    {NOTIFICATIONS.map((n) => (
                      <div key={n.id} className="rounded-md p-3 hover:bg-muted">
                        <div className="flex items-start justify-between">
                          <p className="text-sm font-medium">{n.title}</p>
                          {!n.read && <span className="h-2 w-2 rounded-full bg-[#1877F2]" />}
                        </div>
                        <p className="text-xs text-muted-foreground">{n.message}</p>
                        <p className="mt-1 text-[10px] text-muted-foreground">{n.time}</p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-md p-1 hover:bg-accent">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-[#1877F2] text-white">AK</AvatarFallback>
                  </Avatar>
                  <span className="hidden text-sm font-medium lg:block">Abebe K.</span>
                  <CaretDown size={14} className="hidden lg:block" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <User size={16} className="mr-2" /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Gear size={16} className="mr-2" /> Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <SignOut size={16} className="mr-2" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <button onClick={() => setMobileNavOpen((p) => !p)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background md:hidden">
              <DotsThree size={20} />
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="border-t px-4 pb-4 md:hidden">
            <nav className="mt-2 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => {
                    setActiveTab(item.href.replace("#", ""));
                    setMobileNavOpen(false);
                  }}
                  className={`rounded-md px-3 py-2 text-left text-sm font-medium ${activeTab === item.href.replace("#", "") ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent/50"}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold capitalize">{activeTab}</h1>
            <p className="text-sm text-muted-foreground">Track, test, and scale your growth experiments.</p>
          </div>
          <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
            <Calendar size={16} />
            <span>{new Date().toLocaleDateString(undefined, { month: "long", year: "numeric" })}</span>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6 hidden md:inline-flex">
            {NAV_ITEMS.map((item) => (
              <TabsTrigger key={item.href} value={item.href.replace("#", "")}>
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value="dashboard" className="mt-0">
            {renderDashboard()}
          </TabsContent>
          <TabsContent value="experiments" className="mt-0">
            {renderExperiments()}
          </TabsContent>
          <TabsContent value="analytics" className="mt-0">
            {renderAnalytics()}
          </TabsContent>
          <TabsContent value="design-system" className="mt-0">
            {renderDesignSystem()}
          </TabsContent>
          <TabsContent value="settings" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Manage your account and workspace preferences.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive weekly experiment digests.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">Toggle the application theme.</p>
                  </div>
                  <Switch checked={theme === "dark"} onCheckedChange={(v) => setTheme(v ? "dark" : "light")} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={!!selectedExperiment} onOpenChange={(open) => !open && setSelectedExperiment(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedExperiment?.title}</DialogTitle>
            <DialogDescription>{selectedExperiment?.hypothesis}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Status</p>
                <div className="mt-1">{selectedExperiment && <StatusBadge status={selectedExperiment.status} />}</div>
              </div>
              <div>
                <p className="text-muted-foreground">Impact</p>
                <div className="mt-1">{selectedExperiment && <ImpactBadge impact={selectedExperiment.impact} />}</div>
              </div>
              <div>
                <p className="text-muted-foreground">Owner</p>
                <p className="font-medium">{selectedExperiment?.owner}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Confidence</p>
                <p className="font-medium">{selectedExperiment?.confidence}%</p>
              </div>
            </div>
            <Progress value={selectedExperiment?.confidence || 0} className="h-2" />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}