# Contributing to the Engineering Portfolio

This repository is a public-facing engineering portfolio. Accuracy, accessibility, and working project links are more important than visual novelty or inflated claims.

## Content standards

- Keep project descriptions consistent with the source repositories and their current status.
- Distinguish local prototypes, static guest walkthroughs, deployed frontends, and authenticated backend services.
- Quote metrics only when the source, evaluation split, and verification evidence are available.
- Do not invent usage, performance, deployment, or adoption figures.
- Check that resume PDFs, screenshots, and external links are intended for public access.
- Avoid committing secrets, private documents, or generated local configuration.

## Frontend workflow

Use the repository's package scripts and existing Vite/TypeScript conventions. Keep assets optimized, provide descriptive alternative text, preserve semantic headings, and check both narrow and desktop layouts. Do not commit build output unless a project explicitly tracks it.

## Verification and review

Before a content change, compare the wording with the linked project's README and evidence documents. Before a UI change, run the configured lint/build/verification scripts and inspect the result in a browser. Check internal links, resume links, and featured demos manually.

Use a focused branch and conventional commit, for example `fix(projects): distinguish guest preview access` or `docs(resume): align project status wording`. Use the PR template and list the exact checks and URLs reviewed.