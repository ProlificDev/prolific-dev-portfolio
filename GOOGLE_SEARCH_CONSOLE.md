# Google Search Console Setup Guide — `ifechukwuawuzie.online`

## 1. Add Your Domain to Google Search Console
1. Open [Google Search Console](https://search.google.com/search-console).
2. Click **Add property** and choose **Domain** (recommended, covers `https://`, `http://`, and `www`).
3. Enter `ifechukwuawuzie.online` and click **Continue**.

## 2. Verify Ownership Using a DNS TXT Record
1. Copy the `google-site-verification=...` TXT record provided by Google.
2. Open your DNS provider (Netlify DNS or your domain registrar).
3. Add a new **TXT** record:
   - **Host / Name:** `@`
   - **Value:** the exact `google-site-verification=...` string
   - **TTL:** Auto / 300
4. Wait a few minutes for DNS propagation, then click **Verify** in Search Console.

## 3. Submit Your Sitemap
1. In the left sidebar, open **Sitemaps**.
2. Enter `sitemap.xml` (full URL: `https://ifechukwuawuzie.online/sitemap.xml`) and click **Submit**.
3. Confirm `robots.txt` is reachable at `https://ifechukwuawuzie.online/robots.txt` and references the sitemap.

## 4. Request Indexing for Priority Pages
1. Use the **URL Inspection** bar at the top of Search Console.
2. Inspect and click **Request Indexing** for:
   - `https://ifechukwuawuzie.online/`
   - `https://ifechukwuawuzie.online/about`
   - `https://ifechukwuawuzie.online/projects`
   - `https://ifechukwuawuzie.online/projects/numshift`
   - `https://ifechukwuawuzie.online/projects/digitalwashapp`
   - `https://ifechukwuawuzie.online/hire-me`
   - `https://ifechukwuawuzie.online/blog`

## 5. Monitor Performance
- Open **Performance → Search results** weekly to track **Total clicks**, **Total impressions**, **Average CTR**, and **Top queries** (e.g., `Ifechukwu Awuzie`, `Full Stack Developer in Nigeria`).
- Check **Indexing → Pages** to confirm there are no unexpected 404s or canonical issues.
