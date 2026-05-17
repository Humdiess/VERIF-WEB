"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, QrCode, Camera, AlertCircle, RefreshCw } from "lucide-react";

interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScan: (result: string) => void;
}

export default function QrScannerModal({
  isOpen,
  onClose,
  onScan,
}: QrScannerModalProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const scannerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const scannedRef = useRef(false);

  const stopScanner = useCallback(async () => {
    if (scannerRef.current && isRunning) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch {
        // ignore stop errors
      }
    }
    setIsRunning(false);
    setIsStarting(false);
  }, [isRunning]);

  const startScanner = useCallback(async () => {
    if (!containerRef.current || isStarting || isRunning) return;
    setError(null);
    setIsStarting(true);
    scannedRef.current = false;

    try {
      const { Html5Qrcode } = await import("html5-qrcode");
      const scannerId = "qr-scanner-container";

      if (scannerRef.current) {
        try {
          await scannerRef.current.stop();
          scannerRef.current.clear();
        } catch {
          // ignore
        }
      }

      const html5QrCode = new Html5Qrcode(scannerId);
      scannerRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 12,
          qrbox: { width: 240, height: 240 },
          aspectRatio: 1.0,
        },
        (decodedText) => {
          if (scannedRef.current) return;
          scannedRef.current = true;
          // Extract ID from URL if QR contains a full URL
          let result = decodedText.trim();
          try {
            const url = new URL(result);
            const idFromUrl = url.searchParams.get("id");
            if (idFromUrl) result = idFromUrl;
          } catch {
            // not a URL, use raw value
          }
          onScan(result);
          onClose();
        },
        () => {
          // scan in progress — no-op
        }
      );

      setIsRunning(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(
        msg.includes("permission") || msg.includes("Permission")
          ? "Akses kamera ditolak. Izinkan kamera di pengaturan browser Anda."
          : "Gagal mengakses kamera. Pastikan tidak ada aplikasi lain yang menggunakannya."
      );
    } finally {
      setIsStarting(false);
    }
  }, [isStarting, isRunning, onScan, onClose]);

  // Start scanner when modal opens; stop it when modal closes (via cleanup)
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => startScanner(), 300);
    return () => {
      clearTimeout(timer);
      stopScanner();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        try {
          scannerRef.current.stop().then(() => scannerRef.current?.clear());
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const handleClose = async () => {
    await stopScanner();
    onClose();
  };

  const handleRetry = async () => {
    await stopScanner();
    setError(null);
    setTimeout(() => startScanner(), 200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl bg-white overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-white">
                  <QrCode className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Scan QR Code
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Arahkan kamera ke QR code sertifikat
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scanner Area */}
            <div className="relative bg-black" style={{ aspectRatio: "1/1" }}>
              {/* Scanner container — must exist in DOM before scanner starts */}
              <div
                id="qr-scanner-container"
                ref={containerRef}
                className="w-full h-full"
              />

              {/* Loading overlay */}
              {isStarting && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 gap-3">
                  <Camera className="h-8 w-8 text-white/50 animate-pulse" />
                  <p className="text-xs text-white/60">
                    Memulai kamera...
                  </p>
                </div>
              )}

              {/* Error overlay */}
              {error && !isStarting && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 gap-4 p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-danger-light">
                    <AlertCircle className="h-7 w-7 text-danger" />
                  </div>
                  <p className="text-center text-sm text-white/80 leading-relaxed">
                    {error}
                  </p>
                  <button
                    onClick={handleRetry}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Coba Lagi
                  </button>
                </div>
              )}

              {/* Corner decorators for scan guide */}
              {isRunning && !error && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="relative h-48 w-48">
                    {/* Top-left */}
                    <span className="absolute top-0 left-0 h-8 w-8 border-t-2 border-l-2 border-white rounded-tl-md" />
                    {/* Top-right */}
                    <span className="absolute top-0 right-0 h-8 w-8 border-t-2 border-r-2 border-white rounded-tr-md" />
                    {/* Bottom-left */}
                    <span className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-white rounded-bl-md" />
                    {/* Bottom-right */}
                    <span className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-white rounded-br-md" />
                    {/* Scan line animation */}
                    <motion.span
                      className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-80"
                      animate={{ top: ["10%", "90%", "10%"] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer hint */}
            <div className="px-5 py-3.5 text-center border-t border-border">
              <p className="text-xs text-muted-foreground">
                QR code akan terdeteksi secara otomatis
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
