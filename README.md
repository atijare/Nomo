# Nomo

[**Watch the Project 3 teaser**](https://youtu.be/NSm7_q5NBco) · [**Watch the Project 3 walkthrough**](https://youtu.be/orcrLupDjK8)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.23540486.svg)](https://doi.org/10.5281/zenodo.23540486)
[![CI](https://github.com/atijare/Nomo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/atijare/Nomo/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/atijare/Nomo/ci-metrics/ci-tests.json)](https://github.com/atijare/Nomo/actions/workflows/ci.yml)
[![JavaScript coverage](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/atijare/Nomo/ci-metrics/ci-coverage.json)](https://github.com/atijare/Nomo/actions/workflows/ci.yml)

Nomo is a restaurant discovery web app for five North Carolina cities. Browse by city, cuisine, or dish, compare and save places to try, and earn food passport stamps through demo orders. The app stores its demo data in the browser.

## Project 3 improvements

This fork extends the [original Project 2 Nomo repository](https://github.com/stardust-skye/Nomo), which already supported restaurant discovery, menus, reservations, demo checkout, passport stamps, and a community feed.

- **Saved restaurants and personal collections** let signed-in diners bookmark restaurants and organize them into named lists.
- **Restaurant comparison** shows up to three restaurants side by side. The shortlist stays in place while diners search or filter Explore.
- **Passport progress and stamp history** summarize visits and cuisines explored and display stamps in order of recency.
- **Community note management** adds sorting, author editing and deletion, and reporting.

[Watch the original Project 2 demo](https://drive.google.com/file/d/1C21V_6h4hnrj18iJf7XVyExx2dGDpPCt/view?usp=sharing)

## Getting started

Use Node.js 20 and npm to run the web app.

```bash
git clone https://github.com/atijare/Nomo.git
cd Nomo
npm ci
npm start
```

Open [Nomo on localhost](http://localhost:3000).

## Tests

```bash
npx playwright install chromium
npm test
node --test unit-tests/passport-progress.test.js
```

The Project 3 comparison M0 passed on the bundled catalog with **three restaurants shown side by side and zero menu navigations**. See the [comparison M0 documentation](./docs/features/discovery.rst#project-3-comparison-m0) for the test command.

## Repository structure

- [`apps/web/`](./apps/web/) contains the web app.
- [`tests/`](./tests/) contains the Playwright tests.
- [`unit-tests/`](./unit-tests/) contains passport progress unit tests.
- [`docs/`](./docs/) contains the Sphinx documentation.

## Contributing

Before opening a PR, read [`CONTRIBUTING.md`](./CONTRIBUTING.md) — it covers branching strategy, commit conventions, PR process, and CI/CD.

## Documentation

Sphinx builds the technical documentation from [the source files](./docs/). The [original project's documentation site](https://stardust-skye.github.io/Nomo/) covers the inherited app.

Locally, you can build and serve the documentation with the following commands:

* **Build documentation locally:**
  ```bash
  npm run docs
  ```
* **Serve documentation locally:**
  ```bash
  npm run docs:serve
  ```
  Then view at `http://localhost:8085`.

Key documentation chapters:
- [Contributing guide](./CONTRIBUTING.md)
- [Architecture Decision Records](./docs/adr)
- [Installation Guide](./INSTALL.md)
- [Third-Party Libraries & Licenses](./THIRD_PARTY_LIBRARIES.md)

## License

This project is licensed under the [MIT License](./LICENSE).

## AI Use and Human Review

Nomo supports transparent AI-assisted development. Agent instructions and applicable review-bot configurations are maintained in the repository. Contributors are expected to review AI-assisted changes, run relevant tests, and disclose material AI assistance in pull requests.

Automated review does not replace human judgment. See [AI Use Disclosure](docs/AI_USAGE.md) for the project's policy and verification practices.
