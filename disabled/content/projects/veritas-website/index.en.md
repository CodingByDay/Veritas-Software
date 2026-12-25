---
title: "Veritas Software corporate website"
slug: "veritas-website"
description: "A fast, bilingual static website with a contact form and no database."
date: 2026-12-25
categories: ["Web platforms"]
technologies: ["Hugo", "HTML", "CSS", "JavaScript", "Netlify"]
projectType: "internal"
featured: true
weight: 1
cover: "cover.svg"
coverAlt: "Flow diagram: Markdown content, Hugo build, static files and Netlify"
context: "The company needs a dependable way to present its services and receive enquiries, in Serbian and English."
problem: "The company needs a site that is easy to update, loads quickly and needs no server maintenance."
solution: "A statically generated site with Markdown content and automatic deployment from a Git repository."
services: ["web-development"]
---
## Architecture

Markdown content → Hugo → static HTML, CSS and JavaScript → Netlify. A change in the Git repository triggers a new deployment. There is no database or admin panel to protect.

## Main functionality

- Serbian and English versions with linked pages
- Contact form with validation and spam protection
- Projects and articles are added as Markdown files
- Light and dark themes
