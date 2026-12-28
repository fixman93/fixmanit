import "server-only";

/**
 * Server-only environment access. Nothing in this module may be imported by a
 * Client Component; the `server-only` import enforces that at build time.
 */
function read(name: string): string | undefined {
  const value = process.env[name];
  return value && value.trim() !== "" ? value.trim() : undefined;
}

export const env = {
  get mongoUri() {
    return read("MONGODB_URI");
  },
  get mongoDb() {
    return read("MONGODB_DB") ?? "fixmanit";
  },
  get authSecret() {
    const secret = read("AUTH_SECRET");
    if (!secret || secret.length < 32) {
      throw new Error("AUTH_SECRET must be set to at least 32 characters.");
    }
    return secret;
  },
  get mailerSendApiKey() {
    return read("MAILERSEND_API_KEY");
  },
  get mailerSendFromEmail() {
    return read("MAILERSEND_FROM_EMAIL");
  },
  get mailerSendFromName() {
    return read("MAILERSEND_FROM_NAME") ?? "FIXMAN Website";
  },
  get contactNotificationEmail() {
    return read("CONTACT_NOTIFICATION_EMAIL");
  },
  /** Shared secret Vercel Cron sends as "Authorization: Bearer <CRON_SECRET>". */
  get cronSecret() {
    return read("CRON_SECRET");
  },
  get anthropicConfigured() {
    return Boolean(read("ANTHROPIC_API_KEY"));
  },
  /** Author of AI drafts; defaults to the first active admin. */
  get blogAuthorEmail() {
    return read("BLOG_AUTHOR_EMAIL");
  },
  /** Who is notified about new AI drafts; defaults to CONTACT_NOTIFICATION_EMAIL. */
  get blogReviewEmail() {
    return read("BLOG_REVIEW_EMAIL") ?? read("CONTACT_NOTIFICATION_EMAIL");
  },
  get blobToken() {
    return read("BLOB_READ_WRITE_TOKEN");
  },
  get googleSiteVerification() {
    return read("GOOGLE_SITE_VERIFICATION");
  },
  get bingSiteVerification() {
    return read("BING_SITE_VERIFICATION");
  },
  get isProductionDeployment() {
    // On Vercel, only the production deployment should be indexed.
    const vercelEnv = read("VERCEL_ENV");
    return vercelEnv ? vercelEnv === "production" : process.env.NODE_ENV === "production";
  },
};

export const isDbConfigured = (): boolean => !!read("MONGODB_URI");
