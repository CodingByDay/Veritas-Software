---
title: "Terenski radni nalozi"
slug: "terenski-nalozi"
description: "Koncept Android aplikacije za evidenciju radova na terenu."
date: 2026-12-15
categories: ["Android aplikacije"]
technologies: ["Android", "Kotlin", "REST API", "SQL"]
projectType: "demo"
featured: true
weight: 3
cover: "cover.svg"
coverAlt: "Ilustrativni prikaz Android aplikacije sa listom radnih naloga"
context: "Zamišljeni servisni tim koji obilazi lokacije sa slabom ili povremenom mrežom."
problem: "Izveštaji sa terena stižu na papiru i naknadno se prekucavaju."
solution: "Mobilna aplikacija koja beleži rad na licu mesta i sinhronizuje ga kada ima mreže."
services: ["android-development", "custom-software"]
---
## Arhitektura

Android aplikacija čuva naloge lokalno i razmenjuje ih sa centralnim sistemom preko REST API-ja.

## Glavne funkcionalnosti

- Dnevni pregled naloga
- Unos obavljenog rada i utrošenog materijala
- Rad bez mreže uz naknadnu sinhronizaciju
