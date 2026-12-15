

"use client";

import React, { useEffect, useLayoutEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

type ConsentCategories = {
  necessary: boolean; // always true
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
};

type ConsentState = {
  categories: ConsentCategories;
  timestamp: number;
  version: number;
};

const CONSENT_COOKIE_NAME = "cookie_consent_v1";
const CONSENT_VERSION = 1;

function readConsent(): ConsentState | null {
  try {
    const value = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${CONSENT_COOKIE_NAME}=`))
      ?.split("=")[1];
    if (!value) return null;
    const decoded = decodeURIComponent(value);
    const parsed = JSON.parse(decoded) as ConsentState;
    if (!parsed?.categories) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeConsent(state: ConsentState) {
  const encoded = encodeURIComponent(JSON.stringify(state));
  // 180 days expiry
  const maxAgeSeconds = 60 * 60 * 24 * 180;
  document.cookie = `${CONSENT_COOKIE_NAME}=${encoded}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax`;
}

function updateGtagConsent(categories: ConsentCategories) {
  // Default deny handled in layout via Script beforeInteractive; here we update per user choice
  const analytics = categories.analytics ? "granted" : "denied";
  const ad = categories.marketing ? "granted" : "denied";
  const functionality = categories.functional ? "granted" : "denied";
  // security_storage stays granted for essential site operation
  try {
    // @ts-ignore
    window.gtag?.("consent", "update", {
      ad_storage: ad,
      ad_user_data: ad,
      ad_personalization: ad,
      analytics_storage: analytics,
      functionality_storage: functionality,
      security_storage: "granted",
    });
  } catch {
    // no-op
  }
}

export default function CookieConsent() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [showCustomize, setShowCustomize] = useState(false);
  const [categories, setCategories] = useState<ConsentCategories>({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false,
  });

  // Banner is in the server HTML. Hide it before paint when consent is already stored.
  useLayoutEffect(() => {
    const consent = readConsent();
    if (consent) {
      document.documentElement.classList.add('has-consent');
      setCategories({ ...consent.categories, necessary: true });
      setVisible(false);
      updateGtagConsent(consent.categories);
    } else {
      document.documentElement.classList.remove('has-consent');
      setVisible(true);
    }
  }, [pathname]);

  // Listen for external open requests (cookie icon)
  useEffect(() => {
    const openHandler = () => {
      document.documentElement.classList.remove('has-consent');
      setShowCustomize(true);
      setVisible(true);
    };
    window.addEventListener("open-cookie-settings", openHandler as EventListener);
    return () => window.removeEventListener("open-cookie-settings", openHandler as EventListener);
  }, []);

  function persistAndClose(next: ConsentCategories) {
    const state: ConsentState = {
      categories: { ...next, necessary: true },
      timestamp: Date.now(),
      version: CONSENT_VERSION,
    };
    writeConsent(state);
    document.documentElement.classList.add('has-consent');
    updateGtagConsent(state.categories);
    try {
      window.dispatchEvent(
        new CustomEvent("cookie-consent-changed", { detail: state })
      );
    } catch {
      // ignore
    }
    setVisible(false);
    setShowCustomize(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie-banner t8-ckb8">
      <div className="t8-ckc8">
        <div>
          <p className="t8-ckt8">שימוש בעוגיות (Cookies)</p>
          <p className="t8-ckd8">
            אנו משתמשים בעוגיות הכרחיות לתפקוד האתר. בכפוף להסכמתך נשתמש גם בעוגיות למדידות ובשיווק. ניתן לשנות העדפה בכל עת.
            קרא עוד ב־
            <a href="/privacy-policy" className="t8-ckl8">מדיניות הפרטיות</a>.
          </p>

          {showCustomize && (
            <div className="t8-ckg8">
              <div className="t8-cko8">
                <div>
                  <div className="t8-ckn8">חיוניות</div>
                  <div className="t8-cks8">תמיד פעיל. נדרש להפעלת האתר.</div>
                </div>
                <span className="t8-ckm8">חובה</span>
              </div>
              <label className="t8-cko8">
                <div>
                  <div className="t8-ckn8">אנליטיקה</div>
                  <div className="t8-cks8">שיפור ביצועים ומדידות.</div>
                </div>
                <input
                  type="checkbox"
                  className="t8-ckp8"
                  checked={categories.analytics}
                  onChange={(e) => setCategories((c) => ({ ...c, analytics: e.target.checked }))}
                />
              </label>
              <label className="t8-cko8">
                <div>
                  <div className="t8-ckn8">שיווק</div>
                  <div className="t8-cks8">תוכן מותאם ומעקב פרסומי.</div>
                </div>
                <input
                  type="checkbox"
                  className="t8-ckp8"
                  checked={categories.marketing}
                  onChange={(e) => setCategories((c) => ({ ...c, marketing: e.target.checked }))}
                />
              </label>
              <label className="t8-cko8">
                <div>
                  <div className="t8-ckn8">פונקציונליות</div>
                  <div className="t8-cks8">שיפור חווית המשתמש.</div>
                </div>
                <input
                  type="checkbox"
                  className="t8-ckp8"
                  checked={categories.functional}
                  onChange={(e) => setCategories((c) => ({ ...c, functional: e.target.checked }))}
                />
              </label>
            </div>
          )}

          <div className="t8-ckx8">
            {!showCustomize && (
              <>
                <button
                  className="t8-cka8 t8-ckr8"
                  onClick={() =>
                    persistAndClose({ necessary: true, analytics: false, marketing: false, functional: false })
                  }
                >
                  דחיית עוגיות לא חיוניות
                </button>
                <button
                  className="t8-cka8 t8-ckz8"
                  onClick={() => setShowCustomize(true)}
                >
                  התאמה אישית
                </button>
                <button
                  className="t8-cka8 t8-cky8"
                  onClick={() =>
                    persistAndClose({ necessary: true, analytics: true, marketing: true, functional: true })
                  }
                >
                  אישור הכל
                </button>
              </>
            )}
            {showCustomize && (
              <>
                <button
                  className="t8-cka8 t8-ckr8"
                  onClick={() => setShowCustomize(false)}
                >
                  חזרה
                </button>
                <button
                  className="t8-cka8 t8-ckz8"
                  onClick={() => persistAndClose(categories)}
                >
                  שמירת העדפות
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


