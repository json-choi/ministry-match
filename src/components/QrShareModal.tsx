"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy, QrCode, X } from "lucide-react";

const SITE_URL = "https://ministry-match.notish.cloud/";

export default function QrShareModal() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* 클립보드 권한이 없으면 무시 */
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] transition-colors"
      >
        <QrCode size={16} strokeWidth={2.25} /> QR 코드로 공유하기
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="qr-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="사이트 QR 코드"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full w-full flex-col items-center justify-center gap-[2vh] bg-[var(--color-surface)] px-4 py-6 text-center"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="닫기"
                className="absolute right-4 top-4 rounded-full p-2 text-[var(--color-text-muted)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text-main)]"
              >
                <X size={28} />
              </button>

              <h2 className="text-[clamp(1.5rem,4.5vh,3.5rem)] font-black leading-tight text-[var(--color-primary)]">
                나의 사역 DNA 찾기
              </h2>

              <div className="aspect-square w-[min(88vw,66vh)]">
                <QRCodeSVG
                  value={SITE_URL}
                  size={1024}
                  level="M"
                  marginSize={2}
                  bgColor="#ffffff"
                  fgColor="#1e1e2e"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>

              <p className="text-[clamp(1rem,2.6vh,2rem)] font-semibold text-[var(--color-text-main)]">
                ministry-match.notish.cloud
              </p>
              <p className="text-[clamp(0.875rem,2vh,1.5rem)] text-[var(--color-text-muted)]">
                QR 코드를 스캔해서 테스트를 시작하세요
              </p>

              <button
                type="button"
                onClick={copy}
                className="mt-[1vh] inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text-main)] hover:bg-[var(--color-bg)] transition-colors"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "복사했어요" : "링크 복사"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
