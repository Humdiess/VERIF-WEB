"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, ArrowRight, Loader2, Camera, FileUp, AlertCircle } from "lucide-react";
import dynamic from "next/dynamic";
import { scanFileForQr } from "@/lib/pdf-scanner";

const QrScannerModal = dynamic(() => import("./qr-scanner-modal"), {
  ssr: false,
});

export default function VerifyForm() {
  const [certId, setCertId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId.trim()) return;
    setIsLoading(true);
    setError(null);
    router.push(`/verify?id=${certId.trim()}`);
  };

  const handleScan = (result: string) => {
    setCertId(result);
    setIsLoading(true);
    setError(null);
    router.push(`/verify?id=${result}`);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await scanFileForQr(file);
      let finalId = result.trim();
      try {
        const url = new URL(finalId);
        const idFromUrl = url.searchParams.get("id");
        if (idFromUrl) finalId = idFromUrl;
      } catch {
        // Not a URL
      }
      setCertId(finalId);
      router.push(`/verify?id=${finalId}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Gagal memproses dokumen.";
      setError(msg);
      setIsLoading(false);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-xl mx-auto"
      >
        <div className="relative group">
          {/* Subtle gradient border effect on desktop when focused */}
          <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-gray-200 via-gray-100 to-gray-200 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -m-[1px] hidden sm:block" />
          
          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0 sm:rounded-2xl sm:border sm:border-border sm:bg-white sm:shadow-sm sm:transition-shadow sm:duration-300 sm:group-focus-within:shadow-lg sm:group-focus-within:border-gray-300">
            
            {/* Input container */}
            <div className="flex items-center rounded-2xl border border-border bg-white shadow-sm sm:border-0 sm:shadow-none sm:bg-transparent flex-1">
              <Search className="ml-4 h-4 w-4 text-muted-foreground/50 shrink-0 sm:ml-5 sm:h-5 sm:w-5" />
              <input
                type="text"
                value={certId}
                onChange={(e) => setCertId(e.target.value)}
                placeholder="Masukkan ID atau Nomor Sertifikat..."
                className="flex-1 min-w-0 bg-transparent px-3 py-4 text-sm placeholder:text-muted-foreground/40 focus:outline-none sm:px-4 sm:py-4.5 sm:text-[15px]"
                id="verify-input"
              />
            </div>

            {/* Divider */}
            <div className="hidden sm:block h-5 w-px bg-border shrink-0 ml-2" />

            {/* Submit button */}
            <button
              type="submit"
              disabled={!certId.trim() || isLoading}
              className="w-full sm:w-auto flex h-12 sm:h-10 items-center justify-center gap-1.5 rounded-2xl sm:rounded-xl bg-foreground px-5 text-sm font-medium text-white transition-all duration-200 hover:bg-foreground/90 disabled:opacity-30 disabled:cursor-not-allowed shrink-0 sm:mr-2 sm:ml-3 sm:gap-2"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span className="font-semibold text-xs sm:text-sm">Verifikasi</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 border border-red-100">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-center gap-4">
          <div className="h-px bg-border flex-1" />
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Atau gunakan</span>
          <div className="h-px bg-border flex-1" />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setIsScannerOpen(true)}
            className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-white p-4 text-muted-foreground transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 hover:text-foreground hover:shadow-sm"
          >
            <Camera className="h-6 w-6" />
            <span className="text-xs font-medium sm:text-sm">Scan Kamera</span>
          </button>
          
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-white p-4 text-muted-foreground transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 hover:text-foreground hover:shadow-sm"
          >
            <FileUp className="h-6 w-6" />
            <span className="text-xs font-medium sm:text-sm">Upload Dokumen</span>
          </button>
        </div>
        
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="application/pdf,image/png,image/jpeg"
          className="hidden"
        />
      </motion.form>

      <QrScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScan={handleScan}
      />
    </>
  );
}

