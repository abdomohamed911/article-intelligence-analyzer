# Article Intelligence Analyzer

A small web app that sends the URL of an article to the [MeaningCloud](https://www.meaningcloud.com/developer/sentiment-analysis) sentiment API and shows what comes back: sentiment polarity, agreement, subjectivity, confidence and irony.

This is a learning project from the Udacity front-end nanodegree, not a content-analysis platform.

## What it does

1. `src/client/views/index.html` renders a form with one field, `#URI`.
2. `handleSubmit` in `src/client/views/js/handleSubmit.js` checks the URL with `valid-url` and posts it to the server as JSON: `{ "URI": "https://example.com/article" }`.
3. The Express server (`src/server/index.js`) takes `URI`, calls `analyse()` in `src/server/analyse.js`, which hits MeaningCloud's `sentiment-2.1` endpoint.
4. The server returns either `{ sample, code }` on success or `{ msg, code }` on an error, and the page writes the five fields into the results list.

Fields returned in `sample`: `score_tag`, `agreement`, `subjectivity`, `confidence`, `irony`.

## The API key

The server needs a MeaningCloud API key to call the API. Without one, MeaningCloud rejects the request and the page shows its error message.

- The key is read from the `API_KEY` environment variable (see `.env.example`). Get a free key at meaningcloud.com, then create a `.env` file in the project root:

  ```
  API_KEY=your_meaningcloud_api_key
  ```

- **The tests do not need a key.** `src/server/__test__/analyse.test.js` mocks `axios`, so the suite runs offline and with no credentials. The client tests (`src/client/__test__/`) only exercise URL validation and the submit handler.

## Requirements

- Node.js 18 or newer
- npm 9 or newer

## Setup

```bash
git clone https://github.com/abdomohamed911/article-intelligence-analyzer.git
cd article-intelligence-analyzer
npm install
```

## Scripts

| Command | What it does |
|---|---|
| `npm test` | Runs the Jest suite (3 suites, 8 tests). No API key needed. |
| `npm start` | Starts the Express server on port **8000**. |
| `npm run dev` | Starts webpack-dev-server with the development config. |
| `npm run build` | Builds the client bundle into `dist/` with the production config. |

The server port is hard-coded to 8000 in `src/server/index.js`, and the client posts to `http://localhost:8000/`, so both expect 8000. Run `npm run build` first if you want the server to serve the built page from `dist/`.

## Project layout

```
article-intelligence-analyzer/
  src/
    client/
      index.js                  # client entry point
      views/index.html          # the page
      views/js/checkURL.js      # URL validation (valid-url)
      views/js/handleSubmit.js  # form submit, fetch, render results
      views/public/style.scss   # styles
      __test__/                 # client tests (jsdom)
    server/
      index.js                  # Express app
      analyse.js                # MeaningCloud call and response mapping
      __test__/analyse.test.js  # server test with axios mocked
  webpack.common.js, webpack.dev.js, webpack.prod.js
  .babelrc, .env.example, package.json
```

## What it does not do

- No caching, batch endpoint, readability, tone or key-phrase analysis. The response has the five sentiment fields only.
- The client shows one URL at a time; there is no history.
- Errors are passed through as MeaningCloud's own message with its status code.

## License

MIT

---

**Abdelrahman Mohamed** | [GitHub](https://github.com/abdomohamed911)
