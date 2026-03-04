import React, { type ReactNode } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export interface ModalProps {
  /** Modal title displayed in the header */
  title: string;
  /** Modal body content */
  children: ReactNode;
  /** Close handler */
  onClose: () => void;
  /** Additional class for the modal container */
  className?: string;
}

/** Animated overlay modal with header and scrollable body */
export const Modal: React.FC<ModalProps> = ({
  title,
  children,
  onClose,
  className = "",
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className={`w-full max-w-lg bg-background border border-white/10 shadow-2xl relative flex flex-col max-h-[85vh] ${className}`}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10 shrink-0">
          <h3 className="text-xl font-medium tracking-wide">{title}</h3>
          <button
            onClick={onClose}
            className="text-dim hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">{children}</div>
      </motion.div>
    </div>
  );
};
