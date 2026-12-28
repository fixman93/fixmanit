"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { objectId } from "@/lib/validation/admin";
import { ContactMessage } from "@/models/ContactMessage";

export async function setMessageStatus(formData: FormData): Promise<void> {
  await requireAdmin("editor");
  const id = objectId.parse(formData.get("id"));
  const status = z.enum(["new", "read", "archived"]).parse(formData.get("status"));
  await connectDb();
  await ContactMessage.updateOne({ _id: id }, { status });
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(formData: FormData): Promise<void> {
  await requireAdmin("admin");
  const id = objectId.parse(formData.get("id"));
  await connectDb();
  await ContactMessage.deleteOne({ _id: id });
  redirect("/admin/messages?deleted=1");
}
