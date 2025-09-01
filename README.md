# News Scraper with Crawlee + Playwright

This project is a simple **web scraper** built using 
[Crawlee](https://crawlee.dev) and 
[Playwright](https://playwright.dev).  
It visits a news portal, extracts headlines, and manages crawling workflow. 

Crawlee acts as the **scraper manager**, handling queues, retries, and storing results, while Playwright is the **browser automation tool** that opens websites, renders pages, and extracts data just like a real browser. Together, they make scraping dynamic websites much easier and more reliable.  


---

<h2>🚀 Setup &amp; Run</h2>

Follow these steps to get started:

<ol>
  <li>
    <strong>Initialize a Node.js project:</strong>
    <pre><code>npm init -y</code></pre>
  </li>
  <li>
    <strong>Install dependencies:</strong>
    <pre><code>npm install crawlee playwright</code></pre>
  </li>
  <li>
    <strong>Install Playwright browsers:</strong>
    <pre><code>npx playwright install</code></pre>
  </li>
  <li>
    <strong>Create a file <code>scraper.mjs</code> and add the following code:</strong>
    <pre><code class="language-javascript">
import { PlaywrightCrawler } from 'crawlee';

const crawler = new PlaywrightCrawler({
    async requestHandler({ page, request, enqueueLinks, log }) {
        log.info(`Visiting: ${request.url}`);

        // Extract headlines
        const headlines = await page.$$eval('h2', elements =>
            elements.map(el => el.textContent.trim())
        );

        console.log('Headlines:', headlines);

        // Enqueue article links for further scraping
        await enqueueLinks({
            selector: 'a',
            label: 'ARTICLE',
        });
    },

    async failedRequestHandler({ request }) {
        console.log(`Request ${request.url} failed too many times.`);
    },
});

// Start the crawl
await crawler.run(['https://www.bbc.com/news']);
    </code></pre>
  </li>
  <li>
    <strong>Run the scraper:</strong>
    <pre><code>node scraper.mjs</code></pre>
  </li>
</ol>

<h3>📂 Storage Folder</h3>
<p>
When you run the scraper, Crawlee automatically creates a <code>storage/</code> folder in your project.<br>
This folder is where Crawlee manages its internal state and results:
</p>
<ul>
  <li><strong>datasets/</strong> &rarr; stores extracted data (JSON, CSV, etc.)</li>
  <li><strong>request_queues/</strong> &rarr; keeps track of pending and visited URLs</li>
  <li><strong>key_value_stores/</strong> &rarr; used for configs and snapshots</li>
</ul>
<p>
You don’t need to create this folder yourself — Crawlee will generate it.<br>
If you delete it, Crawlee will recreate it on the next run.
</p>

<h2>✅ Next Steps</h2>
Extend the scraper to extract article titles, authors, and content.

Save results into the datasets folder (Crawlee handles this automatically).

Optionally, configure proxies if scraping larger news portals.