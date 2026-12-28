import { z } from "zod";

const BLOB_HOST = /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i;

/** Image URLs must be local (/uploads/...) or from our Vercel Blob store, so next/image can optimise them. */
export const imageUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^\/(?!\/)/.test(v) || BLOB_HOST.test(v), {
    message: "Use an uploaded image (local /uploads path or Vercel Blob URL).",
  });

export const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^https?:\/\/[^\s]+$/i.test(v), {
    message: "Enter a full URL starting with https://",
  });

export const slugField = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Slug is required.")
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only.");

export const objectId = z.string().regex(/^[a-f0-9]{24}$/i, "Invalid id.");
