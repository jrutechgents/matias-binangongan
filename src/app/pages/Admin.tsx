import { useState, type ElementType, useRef } from "react";
import { useNavigate } from "react-router";
import {
  Lock,
  Save,
  Eye,
  EyeOff,
  LogOut,
  Settings,
  Home,
  Type,
  Flame,
  MessageSquare,
  BookOpen,
  Sparkles,
  Calendar,
  Church,
  Users,
  Facebook,
  Instagram,
  Hash,
  Image as ImageIcon,
  ChevronDown,
  X,
  Plus,
  Trash2,
  GripVertical,
  FileText,
  Upload,
  Download,
  Database,
  Cloud,
  CloudCog,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Link as LinkIcon,
  Clock,
  Key,
} from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { COLORS, FONTS, ICON, CARD } from "../components/shared";
import { useConfig } from "../lib/ConfigContext";
import { CONFIG_KEY } from "../lib/config";
import { createJsonBin, validateJsonBin } from "../lib/jsonbin";

export function Admin() {
  const navigate = useNavigate();
  const { config, updateConfig, isAuthenticated, login, logout } = useConfig();

  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [activeSection, setActiveSection] = useState("general");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setPassword("");
    } else {
      alert("Maling password!");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSave = () => {
    setSaveMessage("Nai-save na ang mga pagbabago! ✓");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  const handleExportConfig = () => {
    const configData = JSON.stringify(config, null, 2);
    const blob = new Blob([configData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `san-matias-config-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setSaveMessage("Na-export ang config! ✓");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  const handleImportConfig = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".json")) {
      alert("Mangyaring pumili lamang ng JSON file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedConfig = JSON.parse(event.target?.result as string);
        // Validate it has required structure
        if (importedConfig.siteName && importedConfig.hero) {
          // Save to localStorage
          localStorage.setItem(CONFIG_KEY, JSON.stringify(importedConfig));
          // Reload the page to apply changes
          setSaveMessage("Na-import ang config! Nagre-reload...");
          setTimeout(() => window.location.reload(), 1500);
        } else {
          alert("Invalid na config file.");
        }
      } catch (err) {
        alert("Error sa pag-parse ng JSON file.");
      }
    };
    reader.readAsText(file);
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: COLORS.offWhite }}>
        <Card className={`${CARD.shadow.xl} w-full max-w-md mx-4`} style={{ backgroundColor: "white" }}>
          <CardContent className={CARD.padding.xl}>
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 mx-auto" style={{ backgroundColor: `${COLORS.gold}20` }}>
                <Lock className={ICON["4xl"]} style={{ color: COLORS.gold }} />
              </div>
              <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
                Admin Panel
              </h1>
              <p className="text-base" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                Secure Configuration Access
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Password
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password..."
                    className="border-2 pr-12 h-12"
                    style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans, fontSize: "0.9375rem" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                    style={{ color: COLORS.muted }}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full text-white shadow-lg py-3 text-base"
                style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, borderRadius: "0.75rem" }}
              >
                <Lock className={ICON.sm} style={{ marginRight: "0.5rem" }} />
                Login to Admin
              </Button>
            </form>

            <div className="mt-8 text-center">
              <Button
                onClick={() => navigate("/")}
                variant="ghost"
                className="gap-2 border-2 bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C]"
                style={{
                  borderColor: COLORS.gold,
                  color: COLORS.gold,
                  fontFamily: FONTS.sans,
                  padding: "0.75rem 1.5rem",
                  borderRadius: "075rem",
                }}
              >
                ← Bumalik sa Homepage
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Sidebar navigation items
  const navItems = [
    { id: "general", label: "General", icon: Settings },
    { id: "hero", label: "Hero Section", icon: Home },
    { id: "announcement", label: "Announcement", icon: MessageSquare },
    { id: "about", label: "About", icon: BookOpen },
    { id: "traditions", label: "Traditions", icon: Sparkles },
    { id: "fiesta", label: "Fiesta", icon: Calendar },
    { id: "prayers", label: "Prayers", icon: Church },
    { id: "contact", label: "Contact", icon: Users },
    { id: "social", label: "Social Media", icon: Facebook },
    { id: "images", label: "Images", icon: ImageIcon },
    { id: "jsonbin", label: "JSONBin", icon: CloudCog },
    { id: "seo", label: "SEO", icon: Hash },
  ];

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: COLORS.offWhite }}>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden fixed top-4 left-4 z-50 w-12 h-12 rounded-xl shadow-lg flex items-center justify-center"
        style={{ backgroundColor: COLORS.gold }}
      >
        {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <GripVertical className="w-6 h-6 text-white" />}
      </button>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen z-40 transition-all duration-300 flex flex-col ${
          sidebarCollapsed ? "w-20" : "w-72"
        } ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        style={{ backgroundColor: "white" }}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b" style={{ borderColor: `${COLORS.gold}15` }}>
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: COLORS.gold }}>
                  <Type className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
                    Admin
                  </h2>
                  <p className="text-xs" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                    Configuration
                  </p>
                </div>
              </div>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors hidden md:block"
              style={{ color: COLORS.muted }}
            >
              <ChevronDown
                className={`w-5 h-5 transition-transform ${sidebarCollapsed ? "-rotate-90" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                      isActive ? "bg-[#C9A84C] text-white shadow-md" : "hover:bg-[#C9A84C]/10"
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: isActive ? "rgba(255,255,255,0.2)" : `${COLORS.gold}20` }}>
                      <Icon className={ICON.sm} style={{ color: isActive ? "white" : COLORS.gold }} />
                    </div>
                    {!sidebarCollapsed && (
                      <span className="font-medium text-sm truncate" style={{ fontFamily: FONTS.sans }}>
                        {item.label}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t" style={{ borderColor: `${COLORS.gold}15}` }}>
          {!sidebarCollapsed && (
            <Button
              onClick={handleLogout}
              className="w-full gap-2 border-2 bg-transparent hover:!bg-red-500 hover:!border-red-500 hover:!text-white"
              style={{
                borderColor: "#ef4444",
                color: "#ef4444",
                fontFamily: FONTS.sans,
                padding: "0.625rem",
                borderRadius: "0.5rem",
              }}
            >
              <LogOut className={ICON.sm} />
              Logout
            </Button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`flex-1 transition-all duration-300 pt-20 ${sidebarCollapsed ? "md:ml-20" : "md:ml-72"}`}>
        {/* Content Area */}
        <div className="p-6">
          {/* Save Status Bar */}
          {saveMessage && (
            <div className="mb-6 p-4 rounded-xl flex items-center justify-center gap-2" style={{ backgroundColor: `${COLORS.gold}20`, border: `1px solid ${COLORS.gold}30` }}>
              <Save className={ICON.lg} style={{ color: COLORS.gold }} />
              <span className="font-semibold" style={{ fontFamily: FONTS.sans, color: COLORS.gold }}>
                {saveMessage}
              </span>
            </div>
          )}

          <div className="max-w-4xl">
            {renderSection()}
          </div>
        </div>

        {/* Floating Save Button */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
          <Button
            onClick={handleSave}
            className="w-14 h-14 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-200 flex items-center justify-center"
            style={{ backgroundColor: COLORS.gold }}
            title="Save"
          >
            <Save className={ICON.md} style={{ color: "white" }} />
          </Button>
          <Button
            onClick={handleExportConfig}
            className="w-12 h-12 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex items-center justify-center"
            style={{ backgroundColor: "#10b981" }}
            title="Export JSON"
          >
            <Download className={ICON.sm} style={{ color: "white" }} />
          </Button>
          <Button
            onClick={() => fileInputRef.current?.click()}
            className="w-12 h-12 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex items-center justify-center"
            style={{ backgroundColor: "#3b82f6" }}
            title="Import JSON"
          >
            <Upload className={ICON.sm} style={{ color: "white" }} />
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportConfig}
            className="hidden"
          />
          <Button
            onClick={() => navigate("/")}
            className="w-12 h-12 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border-2 bg-white flex items-center justify-center"
            style={{ borderColor: COLORS.gold }}
            title="Home"
          >
            <Home className={ICON.sm} style={{ color: COLORS.gold }} />
          </Button>
        </div>
      </main>
    </div>
  );

  function renderSection() {
    switch (activeSection) {
      case "general":
        return <GeneralSection config={config} updateConfig={updateConfig} />;
      case "hero":
        return <HeroSection config={config} updateConfig={updateConfig} />;
      case "announcement":
        return <AnnouncementSection config={config} updateConfig={updateConfig} />;
      case "about":
        return <AboutSection config={config} updateConfig={updateConfig} />;
      case "traditions":
        return <TraditionsSection config={config} updateConfig={updateConfig} />;
      case "fiesta":
        return <FiestaSection config={config} updateConfig={updateConfig} />;
      case "prayers":
        return <PrayersSection config={config} updateConfig={updateConfig} />;
      case "contact":
        return <ContactSection config={config} updateConfig={updateConfig} />;
      case "social":
        return <SocialSection config={config} updateConfig={updateConfig} />;
      case "images":
        return <ImagesSection config={config} updateConfig={updateConfig} />;
      case "jsonbin":
        return <JsonBinSection />;
      case "seo":
        return <SEOSection config={config} updateConfig={updateConfig} />;
      default:
        return <GeneralSection config={config} updateConfig={updateConfig} />;
    }
  }
}

// ========================================
// SECTION COMPONENTS
// ========================================

interface SectionHeaderProps {
  title: string;
  description: string;
  icon: ElementType;
}

function SectionHeader({ title, description, icon }: SectionHeaderProps) {
  const Icon = icon;
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${COLORS.gold}20` }}>
          <Icon className={ICON.xl} style={{ color: COLORS.gold }} />
        </div>
        <h1 className="text-3xl font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
          {title}
        </h1>
      </div>
      <p style={{ fontFamily: FONTS.sans, color: COLORS.muted, fontSize: "1rem" }}>
        {description}
      </p>
    </div>
  );
}

function GeneralSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="General Settings"
        description="Pangkalahatang impormasyon ng website"
        icon={Settings}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Site Name
                </Label>
                <Input
                  value={config.siteName}
                  onChange={(e) => updateConfig({ siteName: e.target.value })}
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>

              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Tagline
                </Label>
                <Input
                  value={config.tagline}
                  onChange={(e) => updateConfig({ tagline: e.target.value })}
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function HeroSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="Hero Section"
        description="Mukha ng homepage at hero banner"
        icon={Home}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Main Title
              </Label>
              <Input
                value={config.hero.title}
                onChange={(e) => updateConfig({ hero: { ...config.hero, title: e.target.value } })}
                className="border-2 h-11"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Subtitle
              </Label>
              <Textarea
                value={config.hero.subtitle}
                onChange={(e) => updateConfig({ hero: { ...config.hero, subtitle: e.target.value } })}
                rows={2}
                className="border-2 resize-none"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Background Image URL
              </Label>
              <Input
                value={config.hero.backgroundImage}
                onChange={(e) => updateConfig({ hero: { ...config.hero, backgroundImage: e.target.value } })}
                placeholder="https://..."
                className="border-2 h-11"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="showIcon"
                checked={config.hero.showIcon}
                onChange={(e) => updateConfig({ hero: { ...config.hero, showIcon: e.target.checked } })}
                className="w-5 h-5 rounded"
                style={{ accentColor: COLORS.gold }}
              />
              <Label htmlFor="showIcon" className="cursor-pointer" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Show Icon on Hero
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function AnnouncementSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="Announcement Banner"
        description="Pahiwatig sa homepage"
        icon={MessageSquare}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="showAnnouncement"
                checked={config.announcement.enabled}
                onChange={(e) => updateConfig({ announcement: { ...config.announcement, enabled: e.target.checked } })}
                className="w-5 h-5 rounded"
                style={{ accentColor: COLORS.gold }}
              />
              <Label htmlFor="showAnnouncement" className="cursor-pointer font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Enable Announcement Banner
              </Label>
            </div>

            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Announcement Text
              </Label>
              <Textarea
                value={config.announcement.text}
                onChange={(e) => updateConfig({ announcement: { ...config.announcement, text: e.target.value } })}
                rows={2}
                className="border-2 resize-none"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div>
              <Label className="mb-3 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Type
              </Label>
              <div className="flex flex-wrap gap-3">
                {(["info", "warning", "celebration"] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => updateConfig({ announcement: { ...config.announcement, type } })}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${
                      config.announcement.type === type ? "ring-2 ring-offset-2" : ""
                    }`}
                    style={{
                      borderColor: config.announcement.type === type ? COLORS.gold : `${COLORS.gold}30`,
                      backgroundColor: config.announcement.type === type ? COLORS.gold : "transparent",
                      color: config.announcement.type === type ? "white" : COLORS.muted,
                      fontFamily: FONTS.sans,
                    }}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="showOnHome"
                checked={config.announcement.showOnHome}
                onChange={(e) => updateConfig({ announcement: { ...config.announcement, showOnHome: e.target.checked } })}
                className="w-5 h-5 rounded"
                style={{ accentColor: COLORS.gold }}
              />
              <Label htmlFor="showOnHome" className="cursor-pointer" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Show on Homepage
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function AboutSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="About Section"
        description="Impormasyon sa 'Ang Kwento' page"
        icon={BookOpen}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Section Title
              </Label>
              <Input
                value={config.about.title}
                onChange={(e) => updateConfig({ about: { ...config.about, title: e.target.value } })}
                className="border-2 h-11"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Description
              </Label>
              <Textarea
                value={config.about.description}
                onChange={(e) => updateConfig({ about: { ...config.about, description: e.target.value } })}
                rows={3}
                className="border-2 resize-none"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Button Text
                </Label>
                <Input
                  value={config.about.buttonText || ""}
                  onChange={(e) => updateConfig({ about: { ...config.about, buttonText: e.target.value } })}
                  placeholder="e.g., Alamin ang Kwento"
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>

              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Button Link
                </Label>
                <Input
                  value={config.about.buttonLink || ""}
                  onChange={(e) => updateConfig({ about: { ...config.about, buttonLink: e.target.value } })}
                  placeholder="/kwento"
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function TraditionsSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="Traditions"
        description="Mga tradisyon at pagpapahalaga"
        icon={Sparkles}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-4">
            {config.traditions.map((tradition: any, index: number) => (
              <div key={tradition.id} className="p-6 rounded-xl border-2 group hover:border-[#C9A84C] transition-all" style={{ borderColor: `${COLORS.gold}20}` }}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
                        Tradition {index + 1}: {tradition.title}
                      </h3>
                      <Button
                        onClick={() => {
                          const updated = [...config.traditions];
                          updated.splice(index, 1);
                          updateConfig({ traditions: updated });
                        }}
                        variant="ghost"
                        className="text-red-500 hover:!bg-red-50 p-2"
                        style={{ padding: "0.5rem" }}
                      >
                        <Trash2 className={ICON.sm} />
                      </Button>
                    </div>
                    <Input
                      value={tradition.title}
                      onChange={(e) => {
                        const updated = [...config.traditions];
                        updated[index] = { ...tradition, title: e.target.value };
                        updateConfig({ traditions: updated });
                      }}
                      className="border-2 h-10"
                      style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                    />
                    <Input
                      value={tradition.shortDescription}
                      onChange={(e) => {
                        const updated = [...config.traditions];
                        updated[index] = { ...tradition, shortDescription: e.target.value };
                        updateConfig({ traditions: updated });
                      }}
                      placeholder="Short description"
                      className="border-2 h-10"
                      style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                    />
                    <Textarea
                      value={tradition.content}
                      onChange={(e) => {
                        const updated = [...config.traditions];
                        updated[index] = { ...tradition, content: e.target.value };
                        updateConfig({ traditions: updated });
                      }}
                      placeholder="Full content"
                      rows={3}
                      className="border-2 resize-none"
                      style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                    />
                    <Input
                      value={tradition.highlights.join(", ")}
                      onChange={(e) => {
                        const updated = [...config.traditions];
                        updated[index] = { ...tradition, highlights: e.target.value.split(",").map((h: string) => h.trim()) };
                        updateConfig({ traditions: updated });
                      }}
                      placeholder="Highlight 1, Highlight 2, Highlight 3"
                      className="border-2 h-10"
                      style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Button
            onClick={() =>
              updateConfig({
                traditions: [
                  ...config.traditions,
                  {
                    id: `t${Date.now()}`,
                    title: "Bagong Tradisyon",
                    shortDescription: "Ilagay ang deskripsyon",
                    content: "Ilagay ang buong content",
                    highlights: ["Highlight 1", "Highlight 2", "Highlight 3"],
                  },
                ],
              })
            }
            className="gap-2 border-2 bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] w-full"
            style={{
              borderColor: COLORS.gold,
              color: COLORS.gold,
              fontFamily: FONTS.sans,
              borderRadius: "0.75rem",
            }}
          >
            <Plus className={ICON.sm} />
            Add Tradition
          </Button>
        </CardContent>
      </Card>
    </>
  );
}

function FiestaSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="Fiesta & Events"
        description="Kapistahan at mga kaganapan"
        icon={Calendar}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Fiesta Date
                </Label>
                <Input
                  type="date"
                  value={config.fiesta.date}
                  onChange={(e) => updateConfig({ fiesta: { ...config.fiesta, date: e.target.value } })}
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>

              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Year
                </Label>
                <Input
                  type="number"
                  value={config.fiesta.year}
                  onChange={(e) => updateConfig({ fiesta: { ...config.fiesta, year: e.target.value } })}
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>

              <div className="flex items-end">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="showCountdown"
                    checked={config.fiesta.showCountdown}
                    onChange={(e) => updateConfig({ fiesta: { ...config.fiesta, showCountdown: e.target.checked } })}
                    className="w-5 h-5 rounded"
                    style={{ accentColor: COLORS.gold }}
                  />
                  <Label htmlFor="showCountdown" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                    Show Countdown
                  </Label>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
                Events ({config.fiesta.events.length})
              </h3>
              <div className="space-y-4">
                {config.fiesta.events.map((event: any, index: number) => (
                  <div key={event.id} className="p-5 rounded-xl border" style={{ borderColor: `${COLORS.gold}20}` }}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.gold }}>
                        Event {index + 1}
                      </span>
                      <Button
                        onClick={() => {
                          const updated = { ...config.fiesta, events: [...config.fiesta.events] };
                          updated.events.splice(index, 1);
                          updateConfig(updated);
                        }}
                        variant="ghost"
                        className="text-red-500 hover:!bg-red-50 p-2"
                        style={{ padding: "0.5rem" }}
                      >
                        <Trash2 className={ICON.sm} />
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div>
                        <Label className="mb-1 text-xs" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                          Date
                        </Label>
                        <Input
                          value={event.date}
                          onChange={(e) => {
                            const updated = { ...config.fiesta, events: [...config.fiesta.events] };
                            updated.events[index] = { ...event, date: e.target.value };
                            updateConfig(updated);
                          }}
                          className="border-2 h-10"
                          style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                        />
                      </div>

                      <div>
                        <Label className="mb-1 text-xs" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                          Time
                        </Label>
                        <Input
                          value={event.time}
                          onChange={(e) => {
                            const updated = { ...config.fiesta, events: [...config.fiesta.events] };
                            updated.events[index] = { ...event, time: e.target.value };
                            updateConfig(updated);
                          }}
                          className="border-2 h-10"
                          style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                        />
                      </div>

                      <div>
                        <Label className="mb-1 text-xs" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                          Title
                        </Label>
                        <Input
                          value={event.title}
                          onChange={(e) => {
                            const updated = { ...config.fiesta, events: [...config.fiesta.events] };
                            updated.events[index] = { ...event, title: e.target.value };
                            updateConfig(updated);
                          }}
                          className="border-2 h-10"
                          style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                        />
                      </div>

                      <div>
                        <Label className="mb-1 text-xs" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                          Type
                        </Label>
                        <Input
                          value={event.type}
                          onChange={(e) => {
                            const updated = { ...config.fiesta, events: [...config.fiesta.events] };
                            updated.events[index] = { ...event, type: e.target.value };
                            updateConfig(updated);
                          }}
                          className="border-2 h-10"
                          style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                        />
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div>
                        <Label className="mb-1 text-xs" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                          Location
                        </Label>
                        <Input
                          value={event.location}
                          onChange={(e) => {
                            const updated = { ...config.fiesta, events: [...config.fiesta.events] };
                            updated.events[index] = { ...event, location: e.target.value };
                            updateConfig(updated);
                          }}
                          className="border-2 h-10"
                          style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                        />
                      </div>

                      <div>
                        <Label className="mb-1 text-xs" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                          Description
                        </Label>
                        <Input
                          value={event.description}
                          onChange={(e) => {
                            const updated = { ...config.fiesta, events: [...config.fiesta.events] };
                            updated.events[index] = { ...event, description: e.target.value };
                            updateConfig(updated);
                          }}
                          className="border-2 h-10"
                          style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                onClick={() =>
                  updateConfig({
                    fiesta: {
                      ...config.fiesta,
                      events: [
                        ...config.fiesta.events,
                        {
                          id: `e${Date.now()}`,
                          date: "Feb 00",
                          time: "0:00 PM",
                          title: "Bagong Event",
                          location: "Location",
                          description: "Deskripsyon",
                          type: "General",
                        },
                      ],
                    },
                  })
                }
                className="gap-2 border-2 bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] w-full"
                style={{
                  borderColor: COLORS.gold,
                  color: COLORS.gold,
                  fontFamily: FONTS.sans,
                  borderRadius: "0.75rem",
                }}
              >
                <Plus className={ICON.sm} />
                Add Event
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function PrayersSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="Novena Prayers"
        description="9 na araw ng panalangin"
        icon={Church}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Novena Start Date
                </Label>
                <Input
                  type="date"
                  value={config.prayers.novenaStart}
                  onChange={(e) => updateConfig({ prayers: { ...config.prayers, novenaStart: e.target.value } })}
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>

              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Fiesta Date
                </Label>
                <Input
                  type="date"
                  value={config.prayers.fiestaDate}
                  onChange={(e) => updateConfig({ prayers: { ...config.prayers, fiestaDate: e.target.value } })}
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>
            </div>

            <div className="space-y-4">
              {config.prayers.dailyPrayers.map((prayer: any, index: number) => (
                <div key={prayer.day} className="p-5 rounded-xl border" style={{ borderColor: `${COLORS.gold}20}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-lg" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
                      Day {prayer.day}
                    </h4>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label className="mb-1 text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                        Title
                      </Label>
                      <Input
                        value={prayer.title}
                        onChange={(e) => {
                          const updated = { ...config.prayers, dailyPrayers: [...config.prayers.dailyPrayers] };
                          updated.dailyPrayers[index] = { ...prayer, title: e.target.value };
                          updateConfig(updated);
                        }}
                        className="border-2 h-10"
                        style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                      />
                    </div>

                    <div>
                      <Label className="mb-1 text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                        Prayer Content
                      </Label>
                      <Textarea
                        value={prayer.prayer}
                        onChange={(e) => {
                          const updated = { ...config.prayers, dailyPrayers: [...config.prayers.dailyPrayers] };
                          updated.dailyPrayers[index] = { ...prayer, prayer: e.target.value };
                          updateConfig(updated);
                        }}
                        rows={4}
                        className="border-2 resize-none"
                        style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function ContactSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="Contact Information"
        description="Mga detalye ng kontek"
        icon={Users}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Email
                </Label>
                <Input
                  type="email"
                  value={config.contact.email}
                  onChange={(e) => updateConfig({ contact: { ...config.contact, email: e.target.value } })}
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>

              <div>
                <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Phone
                </Label>
                <Input
                  value={config.contact.phone || ""}
                  onChange={(e) => updateConfig({ contact: { ...config.contact, phone: e.target.value } })}
                  placeholder="(Optional)"
                  className="border-2 h-11"
                  style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
                />
              </div>
            </div>

            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Location
              </Label>
              <Textarea
                value={config.contact.location}
                onChange={(e) => updateConfig({ contact: { ...config.contact, location: e.target.value } })}
                rows={2}
                className="border-2 resize-none"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Parish Name
              </Label>
              <Input
                value={config.contact.parish}
                onChange={(e) => updateConfig({ contact: { ...config.contact, parish: e.target.value } })}
                className="border-2 h-11"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function SocialSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="Social Media"
        description="Social media links"
        icon={Facebook}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            <div>
              <Label className="mb-2 font-medium flex items-center gap-2" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                <Facebook className={ICON.lg} style={{ color: "#1877F2" }} />
                Facebook URL
              </Label>
              <Input
                value={config.socialMedia.facebook}
                onChange={(e) => updateConfig({ socialMedia: { ...config.socialMedia, facebook: e.target.value } })}
                placeholder="https://facebook.com/..."
                className="border-2 h-11"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div>
              <Label className="mb-2 font-medium flex items-center gap-2" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                <Instagram className={ICON.lg} style={{ color: "#E4405F" }} />
                Instagram URL
              </Label>
              <Input
                value={config.socialMedia.instagram}
                onChange={(e) => updateConfig({ socialMedia: { ...config.socialMedia, instagram: e.target.value } })}
                placeholder="https://instagram.com/..."
                className="border-2 h-11"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div>
              <Label className="mb-2 font-medium flex items-center gap-2" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                <FileText className={ICON.lg} style={{ color: "#FF0000" }} />
                YouTube URL (Optional)
              </Label>
              <Input
                value={config.socialMedia.youtube || ""}
                onChange={(e) => updateConfig({ socialMedia: { ...config.socialMedia, youtube: e.target.value } })}
                placeholder="https://youtube.com/..."
                className="border-2 h-11"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function SEOSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  return (
    <>
      <SectionHeader
        title="SEO Settings"
        description="Search engine optimization"
        icon={Hash}
      />
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Meta Title
              </Label>
              <Input
                value={config.seo.metaTitle}
                onChange={(e) => updateConfig({ seo: { ...config.seo, metaTitle: e.target.value } })}
                className="border-2 h-11"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Meta Description
              </Label>
              <Textarea
                value={config.seo.metaDescription}
                onChange={(e) => updateConfig({ seo: { ...config.seo, metaDescription: e.target.value } })}
                rows={2}
                className="border-2 resize-none"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>

            <div>
              <Label className="mb-2 font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                Keywords (comma-separated)
              </Label>
              <Textarea
                value={config.seo.keywords}
                onChange={(e) => updateConfig({ seo: { ...config.seo, keywords: e.target.value } })}
                rows={2}
                className="border-2 resize-none"
                style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function ImagesSection({ config, updateConfig }: { config: any; updateConfig: any }) {
  const [activeTab, setActiveTab] = useState<"heroes" | "home" | "tradisyon">("heroes");

  // Ensure pageImages exists
  const pageImages = config.pageImages || {};

  // Image field definitions with labels
  const heroImages = [
    { key: "heroBackground", label: "Home Hero Background" },
    { key: "angKwentoHero", label: "Ang Kwento Hero" },
    { key: "tradisyonHero", label: "Tradisyon Hero" },
    { key: "fiestaHero", label: "Fiesta Hero" },
    { key: "panalanginHero", label: "Panalangin Hero" },
    { key: "communityHero", label: "Community Hero" },
    { key: "galleryHero", label: "Gallery Hero" },
  ];

  const homeImages = [
    { key: "homeFeature1", label: "Home Feature Card 1" },
    { key: "homeFeature2", label: "Home Feature Card 2" },
    { key: "homeFeature3", label: "Home Feature Card 3" },
    { key: "homeEvent1", label: "Home Event Card 1" },
    { key: "homeEvent2", label: "Home Event Card 2" },
    { key: "homeEvent3", label: "Home Event Card 3" },
    { key: "homeEvent4", label: "Home Event Card 4" },
    { key: "homeEvent5", label: "Home Event Card 5" },
    { key: "homeEvent6", label: "Home Event Card 6" },
    { key: "homeEvent7", label: "Home Event Card 7" },
  ];

  const tradisyonImages = [
    { key: "tradisyonGallery1", label: "Tradisyon Gallery 1" },
    { key: "tradisyonGallery2", label: "Tradisyon Gallery 2" },
    { key: "tradisyonGallery3", label: "Tradisyon Gallery 3" },
    { key: "tradisyonGallery4", label: "Tradisyon Gallery 4" },
    { key: "tradisyonGallery5", label: "Tradisyon Gallery 5" },
  ];

  const getCurrentImages = () => {
    switch (activeTab) {
      case "heroes": return heroImages;
      case "home": return homeImages;
      case "tradisyon": return tradisyonImages;
    }
  };

  const handleImageUpload = (key: string, file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Mangyaring pumili lamang ng larawan.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Ang larawan ay masyadong malaki. Maximum na size ay 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      updateConfig({ pageImages: { ...pageImages, [key]: base64 } });
    };
    reader.readAsDataURL(file);
  };

  const ImageInput = ({ key, label }: { key: string; label: string }) => (
    <div className="space-y-3">
      <Label className="font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
        {label}
      </Label>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            value={pageImages[key] || ""}
            onChange={(e) => updateConfig({ pageImages: { ...pageImages, [key]: e.target.value } })}
            placeholder="https://..."
            className="border-2 h-11 pr-20"
            style={{ borderColor: COLORS.gold, fontFamily: FONTS.sans }}
          />
        </div>
        <label className="relative">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImageUpload(key, file);
            }}
            className="hidden"
          />
          <Button
            type="button"
            className="h-11 px-4 gap-2 whitespace-nowrap"
            style={{ backgroundColor: `${COLORS.gold}20`, color: COLORS.gold, borderColor: COLORS.gold }}
            onClick={(e) => {
              (e.currentTarget.previousElementSibling as HTMLInputElement)?.click();
            }}
          >
            <Upload className={ICON.sm} />
            Upload
          </Button>
        </label>
      </div>
      {pageImages[key] && (
        <div className="mt-2">
          <img
            src={pageImages[key]}
            alt={label}
            className="h-24 w-auto rounded-lg border-2 object-cover"
            style={{ borderColor: `${COLORS.gold}30` }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
      )}
    </div>
  );

  return (
    <>
      <SectionHeader
        title="Image Management"
        description="Pamahalaan ang mga larawan sa buong website"
        icon={ImageIcon}
      />

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {[
          { value: "heroes" as const, label: "Page Heroes" },
          { value: "home" as const, label: "Home Page" },
          { value: "tradisyon" as const, label: "Tradisyon" },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-4 py-2 rounded-xl border-2 transition-all font-medium ${
              activeTab === tab.value ? "ring-2 ring-offset-2" : ""
            }`}
            style={{
              borderColor: activeTab === tab.value ? COLORS.gold : `${COLORS.gold}30`,
              backgroundColor: activeTab === tab.value ? COLORS.gold : "transparent",
              color: activeTab === tab.value ? "white" : COLORS.muted,
              fontFamily: FONTS.sans,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            {getCurrentImages().map((image) => (
              <ImageInput key={image.key} {...image} />
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function JsonBinSection() {
  const {
    jsonBinSettings,
    updateJsonBinSettings,
    syncToJsonBin,
    syncFromJsonBin,
    isSyncing,
    syncError,
  } = useConfig();
  const [statusMessage, setStatusMessage] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleSaveSettings = () => {
    if (!jsonBinSettings.binId || !jsonBinSettings.apiKey) {
      setStatusMessage("error");
      return;
    }
    setStatusMessage("saved");
    setTimeout(() => setStatusMessage(""), 3000);
  };

  const handleCreateBin = async () => {
    if (!jsonBinSettings.apiKey) {
      alert("Mangyaring ilagay muna ang API Key");
      return;
    }

    setIsCreating(true);
    try {
      // Import config dynamically to avoid circular dependency
      const { defaultConfig } = await import("../lib/config");
      const binId = await createJsonBin(defaultConfig, jsonBinSettings.apiKey);
      updateJsonBinSettings({ binId, enabled: true });
      setStatusMessage("created");
      setTimeout(() => setStatusMessage(""), 3000);
    } catch (e: any) {
      alert("Error sa pag-create ng bin: " + e.message);
    } finally {
      setIsCreating(false);
    }
  };

  const handleTestConnection = async () => {
    if (!jsonBinSettings.binId || !jsonBinSettings.apiKey) {
      alert("Mangyaring ilagay ang Bin ID at API Key");
      return;
    }

    const isValid = await validateJsonBin(jsonBinSettings.binId, jsonBinSettings.apiKey);
    if (isValid) {
      alert("✅ Maayos na ang koneksyon!");
    } else {
      alert("❌ Mali ang Bin ID o API Key");
    }
  };

  const handleSyncTo = async () => {
    const success = await syncToJsonBin();
    if (success) {
      setStatusMessage("synced");
      setTimeout(() => setStatusMessage(""), 3000);
    } else {
      alert("Error: " + syncError);
    }
  };

  const handleSyncFrom = async () => {
    const success = await syncFromJsonBin();
    if (success) {
      alert("✅ Na-sync ang config galing sa JSONBin!");
      setTimeout(() => window.location.reload(), 1500);
    } else {
      alert("Error: " + syncError);
    }
  };

  return (
    <>
      <SectionHeader
        title="JSONBin Cloud Storage"
        description="I-sync ang config sa cloud para ma-share sa ibang admins"
        icon={Cloud}
      />

      {/* Connection Status Card */}
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
                Kasalukuyang Status
              </h3>
              <p className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                {jsonBinSettings.enabled
                  ? "✅ Nakonekta sa JSONBin"
                  : "⚪ Hindi nakonekta"}
              </p>
            </div>
            {jsonBinSettings.binId && (
              <Button
                onClick={handleTestConnection}
                variant="ghost"
                className="gap-2 border-2"
                style={{ borderColor: COLORS.gold, color: COLORS.gold }}
              >
                <RefreshCw className={ICON.sm} />
                Test Connection
              </Button>
            )}
          </div>

          {jsonBinSettings.binId && (
            <div className="p-4 rounded-xl" style={{ backgroundColor: `${COLORS.gold}10` }}>
              <div className="flex items-center gap-2 mb-2">
                <LinkIcon className={ICON.sm} style={{ color: COLORS.gold }} />
                <span className="text-sm font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Bin ID: {jsonBinSettings.binId}
                </span>
              </div>
              <a
                href={`https://jsonbin.io/${jsonBinSettings.binId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs underline"
                style={{ color: COLORS.gold, fontFamily: FONTS.sans }}
              >
                Buksa sa JSONBin.io →
              </a>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Settings Card */}
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <div className="space-y-6">
            {/* Enable JSONBin */}
            <div className="flex items-center justify-between p-4 rounded-xl border-2"
                 style={{ borderColor: `${COLORS.gold}30}` }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                     style={{ backgroundColor: `${COLORS.gold}20` }}>
                  <Database className={ICON.lg} style={{ color: COLORS.gold }} />
                </div>
                <div>
                  <h4 className="font-semibold" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                  Enable JSONBin Sync
                  </h4>
                  <p className="text-xs" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                    Auto-sync ang config sa cloud
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                id="enableJsonBin"
                checked={jsonBinSettings.enabled}
                onChange={(e) => updateJsonBinSettings({ enabled: e.target.checked })}
                className="w-5 h-5 rounded"
                style={{ accentColor: COLORS.gold }}
              />
            </div>

            {/* API Key */}
            <div>
              <Label className="mb-2 font-medium flex items-center gap-2"
                     style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                <Key className={ICON.sm} style={{ color: COLORS.gold }} />
                JSONBin API Key (X-Master-Key)
              </Label>
              <Input
                type="password"
                value={jsonBinSettings.apiKey}
                onChange={(e) => updateJsonBinSettings({ apiKey: e.target.value })}
                placeholder="$2a$10$..."
                className="border-2 h-11 font-mono text-sm"
                style={{ borderColor: COLORS.gold, fontFamily: "monospace" }}
              />
              <p className="text-xs mt-2" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                Kunin mo sa{" "}
                <a
                  href="https://jsonbin.io/api-keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: COLORS.gold, textDecoration: "underline" }}
                >
                  jsonbin.io/api-keys
                </a>
              </p>
            </div>

            {/* Bin ID */}
            <div>
              <Label className="mb-2 font-medium flex items-center gap-2"
                     style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
                <Hash className={ICON.sm} style={{ color: COLORS.gold }} />
                Bin ID
              </Label>
              <Input
                value={jsonBinSettings.binId}
                onChange={(e) => updateJsonBinSettings({ binId: e.target.value })}
                placeholder="65f4d3..."
                className="border-2 h-11 font-mono text-sm"
                style={{ borderColor: COLORS.gold, fontFamily: "monospace" }}
              />
            </div>

            {/* Status Messages */}
            {statusMessage === "saved" && (
              <div className="p-3 rounded-lg flex items-center gap-2"
                   style={{ backgroundColor: "#dcfce7", color: "#166534" }}>
                <CheckCircle className={ICON.sm} />
                <span className="text-sm" style={{ fontFamily: FONTS.sans }}>
                  Na-save ang settings!
                </span>
              </div>
            )}
            {statusMessage === "created" && (
              <div className="p-3 rounded-lg flex items-center gap-2"
                   style={{ backgroundColor: "#dcfce7", color: "#166534" }}>
                <CheckCircle className={ICON.sm} />
                <span className="text-sm" style={{ fontFamily: FONTS.sans }}>
                  Na-create ang bagong bin! Nakonekta na.
                </span>
              </div>
            )}
            {statusMessage === "synced" && (
              <div className="p-3 rounded-lg flex items-center gap-2"
                   style={{ backgroundColor: "#dcfce7", color: "#166534" }}>
                <CheckCircle className={ICON.sm} />
                <span className="text-sm" style={{ fontFamily: FONTS.sans }}>
                  Na-sync sa JSONBin!
                </span>
              </div>
            )}
            {syncError && (
              <div className="p-3 rounded-lg flex items-center gap-2"
                   style={{ backgroundColor: "#fee2e2", color: "#991b1b" }}>
                <AlertCircle className={ICON.sm} />
                <span className="text-sm" style={{ fontFamily: FONTS.sans }}>
                  {syncError}
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Actions Card */}
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: "white" }}>
        <CardContent className={CARD.padding.xl}>
          <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
            Mga Aksyon
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Create New Bin */}
            <Button
              onClick={handleCreateBin}
              disabled={isCreating || !jsonBinSettings.apiKey}
              className="w-full gap-2 py-3"
              style={{
                backgroundColor: "#3b82f6",
                color: "white",
                fontFamily: FONTS.sans,
                opacity: (isCreating || !jsonBinSettings.apiKey) ? 0.5 : 1,
                cursor: (isCreating || !jsonBinSettings.apiKey) ? "not-allowed" : "pointer",
              }}
            >
              <Database className={ICON.sm} />
              {isCreating ? "Creating..." : "Create New Bin"}
            </Button>

            {/* Sync to JSONBin */}
            <Button
              onClick={handleSyncTo}
              disabled={isSyncing || !jsonBinSettings.binId}
              className="w-full gap-2 py-3"
              style={{
                backgroundColor: "#10b981",
                color: "white",
                fontFamily: FONTS.sans,
                opacity: (isSyncing || !jsonBinSettings.binId) ? 0.5 : 1,
                cursor: (isSyncing || !jsonBinSettings.binId) ? "not-allowed" : "pointer",
              }}
            >
              {isSyncing ? <RefreshCw className={ICON.sm} animate-spin /> : <Upload className={ICON.sm} />}
              {isSyncing ? "Syncing..." : "Upload to Cloud"}
            </Button>

            {/* Sync from JSONBin */}
            <Button
              onClick={handleSyncFrom}
              disabled={isSyncing || !jsonBinSettings.binId}
              className="w-full gap-2 py-3"
              style={{
                backgroundColor: "#8b5cf6",
                color: "white",
                fontFamily: FONTS.sans,
                opacity: (isSyncing || !jsonBinSettings.binId) ? 0.5 : 1,
                cursor: (isSyncing || !jsonBinSettings.binId) ? "not-allowed" : "pointer",
              }}
            >
              {isSyncing ? <RefreshCw className={ICON.sm} animate-spin /> : <Download className={ICON.sm} />}
              {isSyncing ? "Syncing..." : "Download from Cloud"}
            </Button>

            {/* Save Settings */}
            <Button
              onClick={handleSaveSettings}
              className="w-full gap-2 py-3"
              style={{
                backgroundColor: COLORS.gold,
                color: "white",
                fontFamily: FONTS.sans,
              }}
            >
              <Save className={ICON.sm} />
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className={`${CARD.shadow.lg}`} style={{ backgroundColor: `${COLORS.gold}10}`, border: `1px solid ${COLORS.gold}30` }}>
        <CardContent className={CARD.padding.lg}>
          <h4 className="font-semibold mb-3 flex items-center gap-2" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
            <Clock className={ICON.sm} style={{ color: COLORS.gold }} />
            Paano gamitin ang JSONBin?
          </h4>
          <ol className="space-y-2 text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
            <li>
              <strong>1.</strong> Gumawa ng account sa{" "}
              <a
                href="https://jsonbin.io"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: COLORS.gold, textDecoration: "underline", fontWeight: 600 }}
              >
                jsonbin.io
              </a>
            </li>
            <li><strong>2.</strong> Pumunta sa API Keys at kumuha ng X-Master-Key</li>
            <li><strong>3.</strong> Ilagay ang API Key dito at pindutin "Create New Bin"</li>
            <li><strong>4.</strong> I-enable ang sync para auto-upload sa bawat save</li>
            <li><strong>5.</strong> I-share ang Bin ID at API Key sa ibang admins</li>
          </ol>
          <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: "rgba(201, 168, 76, 0.1)" }}>
            <p className="text-xs" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              <strong>Free Tier:</strong> 25 requests/day, 10 bins, 150KB per bin. Sapat para sa community website.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
