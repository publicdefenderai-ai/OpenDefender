import { BrandShieldIcon } from "@/components/brand-logo";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { widgetsDesignCopy } from "@/locales/widgets-design";
import "@/styles/widgets-design.css";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Copy, Search, BookOpen } from "lucide-react";
import { EmbeddableSearch } from "@/components/widgets/embeddable-search";
import { RightsCard } from "@/components/widgets/rights-card";
import { GlossaryWidget } from "@/components/widgets/glossary-widget";

function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { setStatus(""); clearTimeout(timer.current); }, [text]);
  const handleCopy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Embed code copied.");
      timer.current = setTimeout(() => setStatus(""), 2000);
    } catch {
      setStatus("Copy unavailable. Select the embed code below and copy it manually.");
    }
  };
  return <div className="widgets-copy">
    <Button variant="outline" size="sm" onClick={handleCopy}>
      <Copy className="h-4 w-4 mr-1" aria-hidden="true" /> Copy
    </Button>
    <p role="status">{status}</p>
  </div>;
}

export default function Widgets() {
  const { i18n } = useTranslation();
  const language = i18n.language.startsWith("es") ? "es" : i18n.language.startsWith("zh") ? "zh" : "en";
  const copy = widgetsDesignCopy[language];
  const [searchTheme, setSearchTheme] = useState<"light" | "dark">("light");
  const [searchLanguage, setSearchLanguage] = useState<"en" | "es">("en");
  const [searchCompact, setSearchCompact] = useState(false);

  const [rightsTheme, setRightsTheme] = useState<"light" | "dark">("light");
  const [rightsLanguage, setRightsLanguage] = useState<"en" | "es">("en");
  const [rightsVariant, setRightsVariant] = useState<"full" | "compact" | "mini">("full");

  const [glossaryTheme, setGlossaryTheme] = useState<"light" | "dark">("light");
  const [glossaryLanguage, setGlossaryLanguage] = useState<"en" | "es">("en");

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://opendefender.ai';

  const generateSearchEmbed = () => {
    const params = new URLSearchParams({
      theme: searchTheme,
      lang: searchLanguage,
      compact: searchCompact.toString()
    }).toString();
    return `<!-- OpenDefender Search Widget -->
<iframe
  src="${baseUrl}/embed/search?${params}"
  width="400"
  height="300"
  frameborder="0"
  style="border: none; border-radius: 8px;"
  title="OpenDefender search widget"
></iframe>`;
  };

  const generateRightsEmbed = () => {
    const params = new URLSearchParams({
      theme: rightsTheme,
      lang: rightsLanguage,
      variant: rightsVariant
    }).toString();
    const height = rightsVariant === "mini" ? "60" : rightsVariant === "compact" ? "250" : "450";
    return `<!-- OpenDefender Rights Card -->
<iframe
  src="${baseUrl}/embed/rights?${params}"
  width="420"
  height="${height}"
  frameborder="0"
  style="border: none; border-radius: 8px;"
  title="OpenDefender Know Your Rights widget"
></iframe>`;
  };

  const generateGlossaryEmbed = () => {
    const params = new URLSearchParams({
      theme: glossaryTheme,
      lang: glossaryLanguage
    }).toString();
    return `<!-- OpenDefender Glossary Widget -->
<iframe
  src="${baseUrl}/embed/glossary?${params}"
  width="420"
  height="450"
  frameborder="0"
  style="border: none; border-radius: 8px;"
  title="OpenDefender legal glossary widget"
></iframe>`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div data-skip-content tabIndex={-1} lang="en" className="widgets-page">
        <header className="widgets-hero" lang={language}>
          <p className="widgets-kicker">{copy.kicker}</p>
          <h1>{copy.title} <span>{copy.accent}</span></h1>
          <p>{copy.intro}</p>
          {language !== "en" && <p className="widgets-language-note">{copy.englishNotice}</p>}
        </header>

        <Tabs defaultValue="search" className="space-y-6">
          <TabsList aria-label="Widget type" className="widgets-tabs">
            <TabsTrigger value="search" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Search
            </TabsTrigger>
            <TabsTrigger value="rights" className="flex items-center gap-2">
              <BrandShieldIcon size={16} />
              Rights Card
            </TabsTrigger>
            <TabsTrigger value="glossary" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Glossary
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search">
            <div className="widgets-workspace">
              <Card className="widgets-panel">
                <CardHeader>
                  <h2>Search Widget</h2>
                  <CardDescription>
                    A search bar that lets users find legal resources, charges, and definitions.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="search-theme">Theme</Label>
                      <Select value={searchTheme} onValueChange={(v: "light" | "dark") => setSearchTheme(v)}>
                        <SelectTrigger id="search-theme"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="dark">Dark</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="search-language">Language</Label>
                      <Select value={searchLanguage} onValueChange={(v: "en" | "es") => setSearchLanguage(v)}>
                        <SelectTrigger id="search-language"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="compact-mode">Compact Mode</Label>
                    <Switch id="compact-mode" checked={searchCompact} onCheckedChange={setSearchCompact} />
                  </div>
                </CardContent>
              </Card>

              <Card className="widgets-panel">
                <CardHeader>
                  <h2>Preview</h2>
                </CardHeader>
                <CardContent className={searchTheme === "dark" ? "bg-gray-900 rounded-lg p-4" : ""}>
                  <div lang={searchLanguage}><EmbeddableSearch
                    baseUrl={baseUrl}
                    theme={searchTheme}
                    language={searchLanguage}
                    compact={searchCompact}
                  /></div>
                </CardContent>
              </Card>

              <Card className="widgets-code">
                <CardHeader className="widgets-code-heading">
                  <div>
                    <h2>Embed Code</h2>
                    <CardDescription>Copy this code to embed the search widget</CardDescription>
                  </div>
                  <CopyButton text={generateSearchEmbed()} />
                </CardHeader>
                <CardContent>
                  <pre tabIndex={0} aria-label="Embed code" className="widgets-code-text">
                    {generateSearchEmbed()}
                  </pre>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="rights">
            <div className="widgets-workspace">
              <Card className="widgets-panel">
                <CardHeader>
                  <h2>Know Your Rights Card</h2>
                  <CardDescription>
                    An informational card showing essential rights when interacting with law enforcement.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="rights-theme">Theme</Label>
                      <Select value={rightsTheme} onValueChange={(v: "light" | "dark") => setRightsTheme(v)}>
                        <SelectTrigger id="rights-theme"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="dark">Dark</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="rights-language">Language</Label>
                      <Select value={rightsLanguage} onValueChange={(v: "en" | "es") => setRightsLanguage(v)}>
                        <SelectTrigger id="rights-language"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="rights-variant">Variant</Label>
                    <Select value={rightsVariant} onValueChange={(v: "full" | "compact" | "mini") => setRightsVariant(v)}>
                      <SelectTrigger id="rights-variant"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full">Full</SelectItem>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="mini">Mini (Button)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="widgets-panel">
                <CardHeader>
                  <h2>Preview</h2>
                </CardHeader>
                <CardContent className={`flex justify-center ${rightsTheme === "dark" ? "bg-gray-900 rounded-lg p-4" : ""}`}>
                  <div lang={rightsLanguage}><RightsCard
                    baseUrl={baseUrl}
                    theme={rightsTheme}
                    language={rightsLanguage}
                    variant={rightsVariant}
                  /></div>
                </CardContent>
              </Card>

              <Card className="widgets-code">
                <CardHeader className="widgets-code-heading">
                  <div>
                    <h2>Embed Code</h2>
                    <CardDescription>Copy this code to embed the rights card</CardDescription>
                  </div>
                  <CopyButton text={generateRightsEmbed()} />
                </CardHeader>
                <CardContent>
                  <pre tabIndex={0} aria-label="Embed code" className="widgets-code-text">
                    {generateRightsEmbed()}
                  </pre>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="glossary">
            <div className="widgets-workspace">
              <Card className="widgets-panel">
                <CardHeader>
                  <h2>Legal Glossary Widget</h2>
                  <CardDescription>
                    An expandable list of legal terms and definitions.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="glossary-theme">Theme</Label>
                      <Select value={glossaryTheme} onValueChange={(v: "light" | "dark") => setGlossaryTheme(v)}>
                        <SelectTrigger id="glossary-theme"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="dark">Dark</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="glossary-language">Language</Label>
                      <Select value={glossaryLanguage} onValueChange={(v: "en" | "es") => setGlossaryLanguage(v)}>
                        <SelectTrigger id="glossary-language"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="widgets-panel">
                <CardHeader>
                  <h2>Preview</h2>
                </CardHeader>
                <CardContent className={glossaryTheme === "dark" ? "bg-gray-900 rounded-lg p-4" : ""}>
                  <div lang={glossaryLanguage}><GlossaryWidget
                    baseUrl={baseUrl}
                    theme={glossaryTheme}
                    language={glossaryLanguage}
                  /></div>
                </CardContent>
              </Card>

              <Card className="widgets-code">
                <CardHeader className="widgets-code-heading">
                  <div>
                    <h2>Embed Code</h2>
                    <CardDescription>Copy this code to embed the glossary widget</CardDescription>
                  </div>
                  <CopyButton text={generateGlossaryEmbed()} />
                </CardHeader>
                <CardContent>
                  <pre tabIndex={0} aria-label="Embed code" className="widgets-code-text">
                    {generateGlossaryEmbed()}
                  </pre>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <Card className="widgets-instructions">
          <CardHeader>
            <h2>Embedding Instructions</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                All widgets use iframe embedding. Your website must allow iframe embeds and access to the widget URL.
                Simply copy the embed code for your chosen widget and paste it into your HTML.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-muted rounded-lg p-4">
                  <h3 className="font-medium mb-2 flex items-center gap-2">
                    <Search className="h-4 w-4" /> Search Widget
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Recommended size: 400x300px. Shows search results with links to full resources.
                  </p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <h3 className="font-medium mb-2 flex items-center gap-2">
                    <BrandShieldIcon size={16} /> Rights Card
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Available in full (450px), compact (250px), or mini (60px) heights.
                  </p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <h3 className="font-medium mb-2 flex items-center gap-2">
                    <BookOpen className="h-4 w-4" /> Glossary
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Recommended size: 420x450px. Shows expandable legal term definitions.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <nav className="widgets-related" aria-label={copy.related} lang={language}>
          <a href="/api-docs">{copy.api}</a>
          <a href="/tech-docs">{copy.guide}</a>
          <a href="https://github.com/publicdefenderai-ai/OpenDefender">{copy.repository}</a>
        </nav>
      </div>

      <Footer />
    </div>
  );
}
