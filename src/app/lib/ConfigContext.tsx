import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { SiteConfig, defaultConfig, CONFIG_KEY } from "./config";
import { createJsonBin, readJsonBin, updateJsonBin, validateJsonBin } from "./jsonbin";

// Deep merge function to combine saved config with default config
function deepMerge<T>(defaultObj: T, savedObj: Partial<T>): T {
  const result = { ...defaultObj };

  for (const key in savedObj) {
    if (Object.prototype.hasOwnProperty.call(savedObj, key)) {
      const savedValue = (savedObj as any)[key];
      const defaultValue = (defaultObj as any)[key];

      if (savedValue !== null && typeof savedValue === "object" && !Array.isArray(savedValue) && defaultValue !== null && typeof defaultValue === "object" && !Array.isArray(defaultValue)) {
        // Recursively merge nested objects
        result[key as keyof T] = deepMerge(defaultValue, savedValue);
      } else {
        // Use saved value for primitives and arrays
        result[key as keyof T] = savedValue;
      }
    }
  }

  return result;
}

const JSONBIN_SETTINGS_KEY = "sanMatiasJsonBinSettings";

interface JsonBinSettings {
  enabled: boolean;
  binId: string;
  apiKey: string;
}

interface ConfigContextType {
  config: SiteConfig;
  updateConfig: (updates: Partial<SiteConfig>) => void;
  resetConfig: () => void;
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  // JSONBin functions
  jsonBinSettings: JsonBinSettings;
  updateJsonBinSettings: (settings: Partial<JsonBinSettings>) => void;
  syncToJsonBin: () => Promise<boolean>;
  syncFromJsonBin: () => Promise<boolean>;
  isSyncing: boolean;
  syncError: string | null;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export function ConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(defaultConfig);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [jsonBinSettings, setJsonBinSettings] = useState<JsonBinSettings>({
    enabled: false,
    binId: "",
    apiKey: "",
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  // Load config and settings on mount
  useEffect(() => {
    // Load config from localStorage
    const savedConfig = localStorage.getItem(CONFIG_KEY);
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        const mergedConfig = deepMerge(defaultConfig, parsed);
        setConfig(mergedConfig);
      } catch (e) {
        console.error("Failed to parse config:", e);
      }
    }

    // Load JSONBin settings
    const savedJsonBinSettings = localStorage.getItem(JSONBIN_SETTINGS_KEY);
    if (savedJsonBinSettings) {
      try {
        setJsonBinSettings(JSON.parse(savedJsonBinSettings));
      } catch (e) {
        console.error("Failed to parse JSONBin settings:", e);
      }
    }

    // Check auth status
    const auth = localStorage.getItem("sanMatiasAdminAuth");
    if (auth === "Passis Matias321") {
      setIsAuthenticated(true);
    }
  }, []);

  // Save config (to localStorage and JSONBin if enabled)
  const updateConfig = async (updates: Partial<SiteConfig>) => {
    const newConfig = { ...config, ...updates };
    setConfig(newConfig);
    localStorage.setItem(CONFIG_KEY, JSON.stringify(newConfig));

    // Sync to JSONBin if enabled
    if (jsonBinSettings.enabled && jsonBinSettings.binId && jsonBinSettings.apiKey) {
      try {
        await updateJsonBin(jsonBinSettings.binId, newConfig, jsonBinSettings.apiKey);
      } catch (e) {
        console.error("Failed to sync to JSONBin:", e);
      }
    }
  };

  const resetConfig = () => {
    setConfig(defaultConfig);
    localStorage.removeItem(CONFIG_KEY);
  };

  const login = (password: string): boolean => {
    if (password === "Passis Matias321") {
      setIsAuthenticated(true);
      localStorage.setItem("sanMatiasAdminAuth", "Passis Matias321");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("sanMatiasAdminAuth");
  };

  const updateJsonBinSettings = (settings: Partial<JsonBinSettings>) => {
    const newSettings = { ...jsonBinSettings, ...settings };
    setJsonBinSettings(newSettings);
    localStorage.setItem(JSONBIN_SETTINGS_KEY, JSON.stringify(newSettings));
  };

  const syncToJsonBin = async (): Promise<boolean> => {
    if (!jsonBinSettings.binId || !jsonBinSettings.apiKey) {
      setSyncError("Missing Bin ID or API Key");
      return false;
    }

    setIsSyncing(true);
    setSyncError(null);

    try {
      await updateJsonBin(jsonBinSettings.binId, config, jsonBinSettings.apiKey);
      return true;
    } catch (e: any) {
      setSyncError(e.message || "Failed to sync to JSONBin");
      return false;
    } finally {
      setIsSyncing(false);
    }
  };

  const syncFromJsonBin = async (): Promise<boolean> => {
    if (!jsonBinSettings.binId || !jsonBinSettings.apiKey) {
      setSyncError("Missing Bin ID or API Key");
      return false;
    }

    setIsSyncing(true);
    setSyncError(null);

    try {
      const remoteConfig = await readJsonBin(jsonBinSettings.binId, jsonBinSettings.apiKey);
      const mergedConfig = deepMerge(defaultConfig, remoteConfig);
      setConfig(mergedConfig);
      localStorage.setItem(CONFIG_KEY, JSON.stringify(mergedConfig));
      return true;
    } catch (e: any) {
      setSyncError(e.message || "Failed to sync from JSONBin");
      return false;
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <ConfigContext.Provider
      value={{
        config,
        updateConfig,
        resetConfig,
        isAuthenticated,
        login,
        logout,
        jsonBinSettings,
        updateJsonBinSettings,
        syncToJsonBin,
        syncFromJsonBin,
        isSyncing,
        syncError,
      }}
    >
      {children}
    </ConfigContext.Provider>
  );
}

export function useConfig() {
  const context = useContext(ConfigContext);
  if (context === undefined) {
    throw new Error("useConfig must be used within a ConfigProvider");
  }
  return context;
}
