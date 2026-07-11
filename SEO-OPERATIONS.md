# Tanishq.work Search Operations

The repository now handles the code-controlled parts of entity SEO, image SEO,
structured data, prerendering, sitemaps, and IndexNow readiness. Search-engine
account ownership still requires a signed-in human account.

## One-time setup

1. Add `tanishq.work` as a Domain property in Google Search Console and verify it
   with the DNS record Google provides.
2. Submit `https://tanishq.work/sitemap.xml` and
   `https://tanishq.work/image-sitemap.xml`.
3. Inspect the homepage, profile, four project pages, and the canonical portrait
   URL through URL Inspection.
4. Add the site in Bing Webmaster Tools by importing the verified Search Console
   property, then submit both sitemaps.
5. Create a Plausible site for `tanishq.work` and set this Netlify environment
   variable:

   ```text
   VITE_PLAUSIBLE_DOMAIN=tanishq.work
   ```

   Use `VITE_PLAUSIBLE_SCRIPT_SRC` only when analytics is proxied or self-hosted.

Build-time HTML verification tags are supported through optional Netlify
environment variables:

```text
GOOGLE_SITE_VERIFICATION=...
BING_SITE_VERIFICATION=...
```

DNS verification remains preferable for the Google Domain property.

## IndexNow

The public IndexNow key is:

```text
438984dd2788b1cf76ff838fc980fa2f
```

After production deploys, notify Bing and participating engines with the changed
canonical URLs. The key file is served at:

```text
https://tanishq.work/438984dd2788b1cf76ff838fc980fa2f.txt
```

Run the repository submission command after a successful production deploy:

```bash
npm run submit:indexnow
```

## Monthly review

- Compare branded impressions for `Tanishq Aggarwal` and project-name variants.
- Review image impressions and the queries attached to the portrait.
- Check indexed versus submitted pages and sitemap errors.
- Record backlinks and legitimate third-party mentions.
- Review AI answers for incorrect identity or project claims.
- Publish one first-person build note only when it adds new evidence or thinking.
- Update `LAST_UPDATED` and the relevant evidence verification dates when claims
  or project status changes.

Do not create fake reviews, manufactured Reddit discussions, bulk directory
links, unsupported Wikipedia entries, or invented impact numbers.
