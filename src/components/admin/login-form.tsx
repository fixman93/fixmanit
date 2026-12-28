"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { login } from "@/actions/auth";
import { initialFormState } from "@/lib/admin/form-state";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initialFormState);
  return (
    <form action={action} className="space-y-5">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="username" required autoFocus />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>
      {state.message ? (
        <p role="alert" className="bg-danger/10 text-danger rounded-xl px-4 py-3 text-sm">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
        Sign in
      </Button>
    </form>
  );
}
