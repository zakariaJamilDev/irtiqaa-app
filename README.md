# اِرتقاء · Irtiqaa: landing page

Static website for the Android app **اِرتقاء: قرآن وأذان وأذكار** (`com.zakaria.quranapp`).
Plain HTML, CSS and JavaScript: no build step, no cookies, no analytics, no third-party requests.

| Page | URL |
|---|---|
| Home | https://zakariajamildev.github.io/irtiqaa-app/ |
| Privacy | https://zakariajamildev.github.io/irtiqaa-app/privacy.html |
| Social preview | https://zakariajamildev.github.io/irtiqaa-app/assets/og-image.png |
| Google Play | https://play.google.com/store/apps/details?id=com.zakaria.quranapp |

## Meta Ads Manager: website URLs

Paste one of these in **Website URL** of the matching ad:

```text
https://zakariajamildev.github.io/irtiqaa-app/?src=feed
https://zakariajamildev.github.io/irtiqaa-app/?src=reels
https://zakariajamildev.github.io/irtiqaa-app/?src=stories
```

The download buttons pass the campaign on to Google Play as an install referrer:

| Landing URL | utm_source | utm_medium | utm_campaign |
|---|---|---|---|
| no parameter | landing | web | irtiqaa_v21_site |
| `?src=feed` | facebook | cpc | irtiqaa_v21_feed |
| `?src=reels` | facebook | cpc | irtiqaa_v21_reels |
| `?src=stories` | facebook | cpc | irtiqaa_v21_stories |
| `?src=<name>` | landing | web | irtiqaa_v21_`<name>` |

`utm_source`, `utm_medium`, `utm_campaign` and `utm_content` can also be set in the URL and take priority.
Letters, digits, `.`, `_` and `-` only; any other value is ignored. Results appear in Play Console under acquisition reports.

## GitHub Pages

1. **Settings → Pages → Build and deployment**: Source **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
2. Wait for the green check in the **Actions** tab.
3. Open the home page, `privacy.html`, and any wrong address (it should show the 404 page).
4. Refresh the link preview with the [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/).

Search engines read `robots.txt` only at the root of a domain, so submit `sitemap.xml` directly in Google Search Console.

## Local preview

```bash
python -m http.server 8000
```

## Credits

Fonts: Cairo and Amiri Quran, SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).
Contact: contact.irtiqaa@gmail.com
