import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../../primitives/Button";

export interface CookieBannerProps {
  /** localStorage key for consent state @default "open_consent" */
  storageKey?: string;
  /** Banner title */
  title?: string;
  /** Banner description */
  description?: string;
  /** Accept button label */
  acceptLabel?: string;
  /** Delay before showing (ms) @default 1500 */
  delay?: number;
  /** Called when user accepts */
  onAccept?: () => void;
  /** Called when user declines */
  onDecline?: () => void;
  className?: string;
}

/** Animated cookie/consent banner — bottom-right fixed position */
export const CookieBanner: React.FC<CookieBannerProps> = ({
  storageKey = "open_consent",
  title = "SYSTEM_NOTICE",
  description = "We only collect anonymous usage data to help us improve the tool suite.",
  acceptLabel = "--acknowledge",
  delay = 1500,
  onAccept,
  onDecline,
  className = "",
}) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(storageKey);
    if (!consent) {
      const timer = setTimeout(() => setShow(true), delay);
      return () => clearTimeout(timer);
    }
    if (consent === "granted") {
      onAccept?.();
    }
  }, [storageKey, delay, onAccept]);

  const handleAccept = () => {
    localStorage.setItem(storageKey, "granted");
    onAccept?.();
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className={`fixed bottom-6 right-6 z-50 max-w-sm w-full ${className}`}
        >
          <div className="bg-background border border-white/10 p-6 shadow-2xl">
            <h4 className="font-mono text-xs text-accent mb-2">{title}</h4>
            <p className="text-sm text-muted mb-6 leading-relaxed">
              {description}
            </p>
            <div className="flex gap-4">
              <Button onClick={handleAccept}>{acceptLabel}</Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
