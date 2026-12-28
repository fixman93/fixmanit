"use client";

import { useState } from "react";
import { changeOwnPassword, createUser, updateOwnProfile, updateUser } from "@/actions/admin/users";
import { saveSettings } from "@/actions/admin/settings";
import { ActionForm, SubmitButton } from "@/components/admin/action-form";
import { ImageField } from "@/components/admin/image-field";
import { Checkbox, FieldError, Input, Label, Select, Textarea } from "@/components/ui/form";

type Errors = Record<string, string> | undefined;

function Field({
  name,
  label,
  errors,
  defaultValue,
  type = "text",
  hint,
  autoComplete,
}: {
  name: string;
  label: string;
  errors: Errors;
  defaultValue?: string | number;
  type?: string;
  hint?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        aria-invalid={!!errors?.[name]}
        autoComplete={autoComplete}
      />
      {hint ? <p className="text-muted mt-1 text-xs">{hint}</p> : null}
      <FieldError message={errors?.[name]} />
    </div>
  );
}

export type ProfileValues = {
  name: string;
  jobTitle: string;
  bio: string;
  avatarUrl: string;
  linkedinUrl: string;
};

function ProfileFields({ v, errors }: { v: ProfileValues; errors: Errors }) {
  const [avatar, setAvatar] = useState(v.avatarUrl);
  return (
    <>
      <input type="hidden" name="avatarUrl" value={avatar} />
      <Field name="name" label="Display name" errors={errors} defaultValue={v.name} />
      <Field name="jobTitle" label="Job title" errors={errors} defaultValue={v.jobTitle} />
      <div className="sm:col-span-2">
        <Label htmlFor="bio">Author bio (shown under articles)</Label>
        <Textarea id="bio" name="bio" rows={3} className="min-h-0" defaultValue={v.bio} />
      </div>
      <Field name="linkedinUrl" label="LinkedIn URL" errors={errors} defaultValue={v.linkedinUrl} />
      <div className="max-w-48">
        <ImageField label="Avatar" value={avatar} onChange={setAvatar} error={errors?.avatarUrl} />
      </div>
    </>
  );
}

export function CreateUserForm() {
  return (
    <ActionForm action={createUser} resetOnSuccess className="grid gap-4 sm:grid-cols-2">
      {(s) => (
        <>
          <Field name="email" label="Email" type="email" errors={s.errors} autoComplete="off" />
          <div>
            <Label htmlFor="role">Role</Label>
            <Select id="role" name="role" defaultValue="author">
              <option value="author">Author: writes own drafts</option>
              <option value="editor">Editor: publishes, manages content and messages</option>
              <option value="admin">Admin: everything incl. users and settings</option>
            </Select>
          </div>
          <Field
            name="password"
            label="Temporary password"
            type="password"
            errors={s.errors}
            autoComplete="new-password"
            hint="At least 12 characters with letters and a number."
          />
          <ProfileFields
            v={{ name: "", jobTitle: "", bio: "", avatarUrl: "", linkedinUrl: "" }}
            errors={s.errors}
          />
          <div className="sm:col-span-2">
            <SubmitButton size="sm">Create user</SubmitButton>
          </div>
        </>
      )}
    </ActionForm>
  );
}

export function EditUserForm({
  id,
  role,
  active,
  profile,
}: {
  id: string;
  role: string;
  active: boolean;
  profile: ProfileValues;
}) {
  return (
    <ActionForm action={updateUser} className="grid gap-4 sm:grid-cols-2">
      {(s) => (
        <>
          <input type="hidden" name="id" value={id} />
          <div>
            <Label htmlFor="role">Role</Label>
            <Select id="role" name="role" defaultValue={role}>
              <option value="author">Author</option>
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
            </Select>
          </div>
          <label className="text-ink flex items-center gap-2 self-end pb-3 text-sm">
            <Checkbox name="active" defaultChecked={active} /> Account active
          </label>
          <ProfileFields v={profile} errors={s.errors} />
          <Field
            name="newPassword"
            label="Set new password (optional)"
            type="password"
            errors={s.errors}
            autoComplete="new-password"
            hint="Leave empty to keep the current password."
          />
          <div className="sm:col-span-2">
            <SubmitButton size="sm">Save user</SubmitButton>
          </div>
        </>
      )}
    </ActionForm>
  );
}

export function OwnProfileForm({ profile }: { profile: ProfileValues }) {
  return (
    <ActionForm action={updateOwnProfile} className="grid gap-4 sm:grid-cols-2">
      {(s) => (
        <>
          <ProfileFields v={profile} errors={s.errors} />
          <div className="sm:col-span-2">
            <SubmitButton size="sm">Save profile</SubmitButton>
          </div>
        </>
      )}
    </ActionForm>
  );
}

export function ChangePasswordForm() {
  return (
    <ActionForm action={changeOwnPassword} resetOnSuccess className="grid gap-4 sm:grid-cols-3">
      {(s) => (
        <>
          <Field
            name="currentPassword"
            label="Current password"
            type="password"
            errors={s.errors}
            autoComplete="current-password"
          />
          <Field
            name="newPassword"
            label="New password"
            type="password"
            errors={s.errors}
            autoComplete="new-password"
          />
          <Field
            name="confirmPassword"
            label="Confirm new password"
            type="password"
            errors={s.errors}
            autoComplete="new-password"
          />
          <div className="sm:col-span-3">
            <SubmitButton size="sm">Change password</SubmitButton>
          </div>
        </>
      )}
    </ActionForm>
  );
}

export type SettingsValues = {
  contactEmail: string;
  phone: string;
  streetAddress: string;
  postalCode: string;
  city: string;
  vatId: string;
  registrationNumber: string;
  linkedinUrl: string;
  githubUrl: string;
  xHandle: string;
  defaultOgImage: string;
  googleSiteVerification: string;
  bingSiteVerification: string;
  blogPostsPerPage: number;
};

export function SettingsForm({
  v,
  envNotes,
}: {
  v: SettingsValues;
  envNotes: { ga: boolean; gtm: boolean; gsc: boolean; mail: boolean; blob: boolean };
}) {
  const [og, setOg] = useState(v.defaultOgImage);
  const status = (on: boolean) =>
    on ? (
      <span className="text-success">configured</span>
    ) : (
      <span className="text-muted">not set</span>
    );
  return (
    <ActionForm action={saveSettings} className="space-y-6">
      {(s) => (
        <>
          <input type="hidden" name="defaultOgImage" value={og} />
          <fieldset className="rounded-card border-line bg-surface grid gap-4 border p-5 sm:grid-cols-2">
            <legend className="text-ink px-1 text-sm font-semibold">Company & contact</legend>
            <Field
              name="contactEmail"
              label="Public contact email"
              type="email"
              errors={s.errors}
              defaultValue={v.contactEmail}
            />
            <Field name="phone" label="Phone" errors={s.errors} defaultValue={v.phone} />
            <Field
              name="streetAddress"
              label="Street address"
              errors={s.errors}
              defaultValue={v.streetAddress}
            />
            <div className="grid grid-cols-[8rem_1fr] gap-3">
              <Field
                name="postalCode"
                label="Postal code"
                errors={s.errors}
                defaultValue={v.postalCode}
              />
              <Field name="city" label="City" errors={s.errors} defaultValue={v.city} />
            </div>
            <Field
              name="vatId"
              label="Tax number, or VAT ID with SI prefix (davčna številka / ID za DDV)"
              errors={s.errors}
              defaultValue={v.vatId}
            />
            <Field
              name="registrationNumber"
              label="Registration number (matična številka)"
              errors={s.errors}
              defaultValue={v.registrationNumber}
            />
          </fieldset>
          <fieldset className="rounded-card border-line bg-surface grid gap-4 border p-5 sm:grid-cols-3">
            <legend className="text-ink px-1 text-sm font-semibold">Social profiles</legend>
            <Field
              name="linkedinUrl"
              label="LinkedIn URL"
              errors={s.errors}
              defaultValue={v.linkedinUrl}
            />
            <Field
              name="githubUrl"
              label="GitHub URL"
              errors={s.errors}
              defaultValue={v.githubUrl}
            />
            <Field
              name="xHandle"
              label="X handle"
              errors={s.errors}
              defaultValue={v.xHandle}
              hint="Used for twitter:site."
            />
          </fieldset>
          <fieldset className="rounded-card border-line bg-surface grid gap-4 border p-5 sm:grid-cols-2">
            <legend className="text-ink px-1 text-sm font-semibold">SEO</legend>
            <ImageField
              label="Default social image (1200×630)"
              value={og}
              onChange={setOg}
              error={s.errors?.defaultOgImage}
            />
            <div className="space-y-4">
              <Field
                name="googleSiteVerification"
                label="Google Search Console verification"
                errors={s.errors}
                defaultValue={v.googleSiteVerification}
                hint="The content value of google-site-verification. GOOGLE_SITE_VERIFICATION env var takes precedence."
              />
              <Field
                name="bingSiteVerification"
                label="Bing Webmaster verification"
                errors={s.errors}
                defaultValue={v.bingSiteVerification}
                hint="The content value of msvalidate.01."
              />
              <Field
                name="blogPostsPerPage"
                label="Blog posts per page"
                type="number"
                errors={s.errors}
                defaultValue={v.blogPostsPerPage}
              />
            </div>
          </fieldset>
          <div className="rounded-card border-line bg-surface-2 text-ink-soft border p-5 text-sm">
            <p className="text-ink font-semibold">
              Environment integrations (set in Vercel → Environment Variables)
            </p>
            <ul className="mt-2 grid gap-1 sm:grid-cols-2">
              <li>Google Analytics 4 (NEXT_PUBLIC_GA_ID): {status(envNotes.ga)}</li>
              <li>Google Tag Manager (NEXT_PUBLIC_GTM_ID): {status(envNotes.gtm)}</li>
              <li>Search Console (GOOGLE_SITE_VERIFICATION): {status(envNotes.gsc)}</li>
              <li>MailerSend email notifications: {status(envNotes.mail)}</li>
              <li>Vercel Blob uploads: {status(envNotes.blob)}</li>
            </ul>
          </div>
          <SubmitButton>Save settings</SubmitButton>
        </>
      )}
    </ActionForm>
  );
}
