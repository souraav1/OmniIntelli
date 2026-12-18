"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import type { Locale } from "@/lib/cms/types";

export interface CookiePreferences {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  savedAt?: string;
}

const DEFAULT_COOKIE_PREFS: CookiePreferences = {
  necessary: true,
  functional: false,
  analytics: false,
  marketing: false,
};

const STORAGE_KEY = "oi_cookie_preferences_v1";
const COOKIE_EVENT = "oi-cookie-consent-changed";

let cachedRaw: string | null | undefined = undefined;
let cachedParsed: { prefs: CookiePreferences; hasSaved: boolean } = {
  prefs: DEFAULT_COOKIE_PREFS,
  hasSaved: false,
};

function readCookieSnapshot(): { prefs: CookiePreferences; hasSaved: boolean } {
  if (typeof window === "undefined") {
    return cachedParsed;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = { prefs: DEFAULT_COOKIE_PREFS, hasSaved: false };
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    cachedParsed = {
      prefs: {
        necessary: true,
        functional: Boolean(parsed.functional),
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
        savedAt: parsed.savedAt,
      },
      hasSaved: true,
    };
    return cachedParsed;
  } catch {
    return cachedParsed;
  }
}

const SERVER_SNAPSHOT = { prefs: DEFAULT_COOKIE_PREFS, hasSaved: true };

function getServerCookieSnapshot() {
  return SERVER_SNAPSHOT;
}

function subscribeCookieStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(COOKIE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(COOKIE_EVENT, callback);
  };
}

interface SiteContextValue {
  locale: Locale;
  cookiePrefs: CookiePreferences;
  bannerVisible: boolean;
  cookieModalOpen: boolean;
  openCookieModal: () => void;
  closeCookieModal: () => void;
  saveCookiePreferences: (
    next: Omit<CookiePreferences, "necessary" | "savedAt">
  ) => void;
  acceptAllCookies: () => void;
  rejectOptionalCookies: () => void;
  expertModalOpen: boolean;
  expertTopicPrefill: string | undefined;
  openExpertModal: (prefillTopic?: string) => void;
  closeExpertModal: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const cookieState = useSyncExternalStore(
    subscribeCookieStore,
    readCookieSnapshot,
    getServerCookieSnapshot
  );

  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [expertModalOpen, setExpertModalOpen] = useState(false);
  const [expertTopicPrefill, setExpertTopicPrefill] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const persistCookiePrefs = useCallback(
    (next: Omit<CookiePreferences, "necessary" | "savedAt">) => {
      const payload: CookiePreferences = {
        necessary: true,
        functional: Boolean(next.functional),
        analytics: Boolean(next.analytics),
        marketing: Boolean(next.marketing),
        savedAt: new Date().toISOString(),
      };
      setCookieModalOpen(false);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        document.cookie = `oi_cookie_consent=${encodeURIComponent(
          JSON.stringify({
            f: payload.functional,
            a: payload.analytics,
            m: payload.marketing,
          })
        )}; Path=/; Max-Age=15552000; SameSite=Lax`;
        window.dispatchEvent(new Event(COOKIE_EVENT));
      } catch {
        // Ignore storage restrictions
      }
    },
    []
  );

  const acceptAllCookies = useCallback(() => {
    persistCookiePrefs({ functional: true, analytics: true, marketing: true });
  }, [persistCookiePrefs]);

  const rejectOptionalCookies = useCallback(() => {
    persistCookiePrefs({
      functional: false,
      analytics: false,
      marketing: false,
    });
  }, [persistCookiePrefs]);

  const openExpertModal = useCallback((prefillTopic?: string) => {
    setExpertTopicPrefill(prefillTopic);
    setExpertModalOpen(true);
  }, []);

  const closeExpertModal = useCallback(() => {
    setExpertModalOpen(false);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        locale,
        cookiePrefs: cookieState.prefs,
        bannerVisible: !cookieState.hasSaved,
        cookieModalOpen,
        openCookieModal: () => setCookieModalOpen(true),
        closeCookieModal: () => setCookieModalOpen(false),
        saveCookiePreferences: persistCookiePrefs,
        acceptAllCookies,
        rejectOptionalCookies,
        expertModalOpen,
        expertTopicPrefill,
        openExpertModal,
        closeExpertModal,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteContext() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSiteContext must be used inside SiteProvider");
  }
  return ctx;
}
