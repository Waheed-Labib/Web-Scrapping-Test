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
