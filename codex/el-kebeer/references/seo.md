# SEO: cheap ways to get the answer

The two big leaks: raw HTML in the context, and raw API/CSV rows in the context. A page is 50k-500k characters; the facts you need are ~10 lines.

## Pages
- Status / redirects: `curl -sIL -o /dev/null -w '%{http_code} %{url_effective} %{num_redirects}\n' <url>`. Not: fetching the page.
- Headers: `curl -sI <url> | grep -iE 'x-robots|canonical|cache|location|content-type'`. Not: full header dump.
- Title, meta, canonical, h1: `curl -sL <url> | grep -oiE '<title[^>]*>[^<]*|<meta[^>]+(description|robots)[^>]*>|<link[^>]+canonical[^>]*>|<h1[^>]*>[^<]*'`. Not: reading the HTML.
- Schema types: `curl -sL <url> | grep -o '"@type"[^,]*' | sort | uniq -c`. Not: reading the JSON-LD.
- Many URLs: a loop that prints ONE line per URL, written to a CSV file. Not: one fetch per turn.
- robots.txt: `curl -s <site>/robots.txt | grep -iE 'disallow|sitemap' | head -40`. Not: whole file on big sites.
- Sitemap: count and sample: `curl -s <sitemap> | grep -c '<loc>'`, then `grep -o '<loc>[^<]*' | head -20`. Not: reading the XML.

The `page_seo` example in `scripts/mcp-template.mjs` does the page row in one call.

## Search Console, GA4, Serpstat and other APIs
- Ask for less: the fewest dimensions, a date range, a `rowLimit`, server-side filters and ordering.
- Save every response to a file (`data/<source>-<query>-<date>.json`). Aggregate with `jq` or a script. Only the aggregate enters the context: top 20 rows, totals, deltas.
- Before any paid call, check whether a saved file already answers it. Reuse within the same day.
- Period comparison: compute the delta in the script; return only rows that moved more than a threshold.
- Batch: one call for 100 keywords, not 100 calls.

## Crawl exports and CSVs (Screaming Frog, Sitebulb, log files)
- Never Read a crawl export. First `head -1` for the columns and `wc -l` for the size.
- Then count by issue: `awk -F, '$N != 200' file.csv | wc -l`, or a short Python/`jq`/`sqlite3` aggregate.
- Report shape: issue, count, 3 example URLs. Not the URL list.

## Content work
- Outline first with the main model, then cheap models draft sections in parallel from a brief that carries the facts. The main model edits the final text.
- Arabic text costs more tokens than English for the same meaning. Keep briefs, notes and internal tables in English; write the deliverable in Arabic once, at the end.
- Rewriting one section: pass that section only, not the whole article.
- Competitor pages: extract headings and word count (`grep -oiE '<h[1-3][^>]*>[^<]*'`), not the full page.

## Never read whole
Raw HTML, rendered DOM dumps, crawl CSV/XLSX exports, full sitemaps, server access logs, full API responses, PageSpeed/Lighthouse JSON (pick with `jq '.categories, .audits["largest-contentful-paint"].displayValue'`).

## Worth turning into a tool (see tool-builder.md)
On-page facts for a URL list, GSC query-vs-page deltas, sitemap-vs-index diff, schema validation summary, internal-link counts.
