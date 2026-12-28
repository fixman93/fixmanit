import { getServices } from "@/content";
import { localePath } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

/**
 * /llms.txt: a plain summary of the company and its pages for AI assistants
 * (see llmstxt.org). Built from the same content as the service pages.
 */
export function GET() {
  const { street, postalCode, city } = siteConfig.address;
  const list = (locale: "en" | "sl") =>
    getServices(locale)
      .map(
        (s) =>
          `- [${s.name}](${absoluteUrl(localePath(locale, `/services/${s.slug}`))}): ${s.summary}`,
      )
      .join("\n");

  const body = `# ${siteConfig.name}

> ${siteConfig.legalName} is a software development company in ${city}, Slovenia (EU). It builds web applications, mobile apps for iOS and Android and business websites, maintains and repairs existing software (including projects built by other developers), and offers UI/UX design and SEO optimisation. It works in English and Slovenian for clients in Slovenia and across the EU.

Address: ${street}, ${postalCode} ${city}, Slovenia
Registration number: ${siteConfig.registrationNumber}
Contact: ${absoluteUrl(localePath("en", "/contact"))}

## Services

${list("en")}

## Storitve (slovenščina)

${list("sl")}

## More

- [Projects](${absoluteUrl(localePath("en", "/projects"))}): products and case studies, including FixmanHR and Foodnesi
- [Blog](${absoluteUrl(localePath("en", "/blog"))}): practical articles about building, fixing and growing software
- [Blog (slovenščina)](${absoluteUrl(localePath("sl", "/blog"))})
- [About](${absoluteUrl(localePath("en", "/about"))})
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
