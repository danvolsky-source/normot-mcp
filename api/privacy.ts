// Vercel Function: the privacy policy of the MCP server, served at /privacy (see vercel.json).
// Directory listings (Claude Connectors Directory, ChatGPT apps) require a public HTTPS privacy policy.
// Keep it in step with src/stats.ts and src/handler.ts: it must say exactly what they record.

const UPDATED = "2026-12-21";

const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NORMOT MCP server — Privacy policy</title>
<style>
body{font:16px/1.6 system-ui,-apple-system,"Segoe UI",Arial,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem;color:#1a1a1a}
h1{font-size:1.5rem}h2{font-size:1.15rem;margin-top:2rem}
section[lang=he]{direction:rtl;border-top:1px solid #ddd;margin-top:2.5rem;padding-top:1rem}
code{background:#f3f3f3;padding:0 .25rem;border-radius:3px}
@media (prefers-color-scheme:dark){body{background:#111;color:#eee}code{background:#222}}
</style>
</head>
<body>
<h1>NORMOT MCP server — Privacy policy</h1>
<p>Applies to the MCP server at <code>https://mcp.normot.co.il/mcp</code>. Last updated ${UPDATED}.
The website normot.co.il has its own terms: <a href="https://normot.co.il/terms">normot.co.il/terms</a>.</p>

<h2>What the server does</h2>
<p>The server answers read-only questions about Israeli regulatory norms. It has no accounts and no sign-in.
It reads only public data from the NORMOT public API and never writes anything on your behalf.</p>

<h2>Data collected</h2>
<ul>
<li><b>Daily usage counters</b>: date, the MCP method (for example <code>tools/call</code>), the tool name,
the client name your app sends when it connects (for example "claude-ai"), the HTTP User-Agent (first 120 characters) and a count.</li>
<li><b>Search words</b>: for the <code>search_norms</code> tool only, the search text (first 200 characters), stored with the date and a count,
so we learn which norms people look for. Do not put personal details in search text.</li>
<li><b>Request logs</b> at our host: method, tool name, client name, User-Agent, status and duration. Tool arguments are not written to these logs.</li>
</ul>
<p>We do not collect IP addresses, names, e-mail addresses, account identifiers or the content of your conversation with the AI assistant.
Arguments of tools other than <code>search_norms</code> are not stored.</p>

<h2>How it is used</h2>
<p>Only to see how the server is used, which norms are missing and whether it works. It is not used for advertising and is not sold.</p>

<h2>Storage and third parties</h2>
<p>The server runs on Vercel. Counters and search words are stored in the NORMOT database on Supabase (EU region).
No other party receives the data.</p>

<h2>Retention</h2>
<p>Host request logs are kept for a short period set by the host (days). Counters and search words have no fixed deletion date.
They are not linked to any person, so they cannot be looked up or deleted per user.</p>

<h2>Contact</h2>
<p>Questions or requests: <a href="mailto:info@normot.co.il">info@normot.co.il</a>.</p>

<section lang="he">
<h2>מדיניות פרטיות — שרת ה-MCP של נורמות</h2>
<p>השרת עונה על שאלות קריאה בלבד על נורמות רגולטוריות בישראל, בלי חשבון ובלי כניסה, ומשתמש רק במידע ציבורי של נורמות.</p>
<p>נשמרים: מוני שימוש יומיים (תאריך, סוג הקריאה, שם הכלי, שם האפליקציה המתחברת, User-Agent ומספר), ובכלי החיפוש בלבד — טקסט החיפוש (עד 200 תווים) עם התאריך.
לא נשמרים כתובת IP, שם, דוא״ל, מזהה חשבון או תוכן השיחה שלכם עם העוזר. אל תכתבו פרטים אישיים בטקסט החיפוש.</p>
<p>המידע משמש רק כדי לדעת איך השרת עובד ואילו נורמות מחפשים. לא לפרסום ולא למכירה. אחסון: Vercel ו-Supabase. אין לו תאריך מחיקה קבוע, והוא אינו מקושר לאדם.</p>
<p>יצירת קשר: <a href="mailto:info@normot.co.il">info@normot.co.il</a></p>
</section>
</body>
</html>
`;

export function GET(): Response {
  return new Response(HTML, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
