"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { uploadImage } from "@/components/admin/upload";

export function ImageField({
  value,
  onChange,
  label,
  error,
}: {
  value: string;
  onChange: (url: string) => void;
  label: string;
  error?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setUploadError("");
    try {
      onChange(await uploadImage(file));
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <span className="text-ink mb-2 block text-sm font-semibold">{label}</span>
      {value ? (
        <div className="border-line bg-surface-2 relative aspect-[16/9] overflow-hidden rounded-xl border">
          <Image src={value} alt="" fill sizes="400px" className="object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Remove image"
            className="bg-ink/80 text-background absolute top-2 right-2 inline-flex size-8 items-center justify-center rounded-full"
          >
            <X aria-hidden className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => input.current?.click()}
          disabled={busy}
          className="border-line-strong text-muted hover:bg-surface-2 flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-sm"
        >
          {busy ? (
            <Loader2 aria-hidden className="size-5 animate-spin" />
          ) : (
            <ImagePlus aria-hidden className="size-5" />
          )}
          {busy ? "Uploading…" : "Upload image (max 4 MB)"}
        </button>
      )}
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      {uploadError || error ? (
        <p className="text-danger mt-1.5 text-sm">{uploadError || error}</p>
      ) : null}
    </div>
  );
}
