# Connecting hamzasein.com/tomorrow

Add this to `vercel.json` in the main site repo (HWezyrmas/Hamzaweb), replacing BLOG_URL with this project's
Vercel address (for example `tomorrow-headline.vercel.app`):

```json
{
  "rewrites": [
    { "source": "/tomorrow", "destination": "https://BLOG_URL/tomorrow" },
    { "source": "/tomorrow/:path*", "destination": "https://BLOG_URL/tomorrow/:path*" }
  ]
}
```
