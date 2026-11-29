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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="사이트 QR 코드"
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-3xl bg-[var(--color-surface)] p-8 text-center"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="닫기"
                className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--color-text-muted)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text-main)]"
              >
                <X size={20} />
              </button>

              <h2 className="mb-1 text-xl font-bold text-[var(--color-primary)]">나의 사역 DNA 찾기</h2>
              <p className="mb-6 text-sm text-[var(--color-text-muted)]">QR 코드를 스캔해서 테스트를 시작하세요</p>

              <div className="mx-auto mb-6 w-fit rounded-2xl border border-[var(--color-border)] bg-white p-4">
                <QRCodeSVG
                  value={SITE_URL}
                  size={240}
                  level="M"
                  marginSize={1}
                  bgColor="#ffffff"
                  fgColor="#1e1e2e"
                />
              </div>

              <button
                type="button"
                onClick={copy}
                className="w-full flex items-center justify-center gap-2 rounded-full border border-[var(--color-border)] py-3 text-sm font-semibold text-[var(--color-text-main)] hover:bg-[var(--color-bg)] transition-colors"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "복사했어요" : "ministry-match.notish.cloud 링크 복사"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
