---
title: "Korporativni sajt Veritas Software"
slug: "veritas-sajt"
description: "Brz, dvojezičan statički sajt sa kontakt formom, bez baze podataka."
date: 2026-12-25
categories: ["Web platforme"]
technologies: ["Hugo", "HTML", "CSS", "JavaScript", "Netlify"]
projectType: "internal"
featured: true
weight: 1
cover: "cover.svg"
coverAlt: "Šema toka: Markdown sadržaj, Hugo build, statički fajlovi i Netlify"
context: "Kompaniji je potreban pouzdan način da predstavi usluge i primi upite, na srpskom i engleskom."
problem: "Potreban je sajt koji se lako ažurira, brzo učitava i ne zahteva održavanje servera."
solution: "Statički generisan sajt sa sadržajem u Markdown-u i automatskom isporukom iz Git repozitorijuma."
services: ["web-development"]
---
## Arhitektura

Markdown sadržaj → Hugo → statički HTML, CSS i JavaScript → Netlify. Izmena u Git repozitorijumu pokreće novu isporuku. Nema baze podataka ni administrativnog panela koje bi trebalo štititi.

## Glavne funkcionalnosti

- Srpska i engleska verzija sa povezanim stranicama
- Kontakt forma sa proverom unosa i zaštitom od neželjenih poruka
- Projekti i tekstovi dodaju se kao Markdown fajlovi
- Svetla i tamna tema
