---
title: "Tok odobravanja zahteva"
slug: "odobravanje-zahteva"
description: "Koncept interne aplikacije koja zamenjuje odobravanje putem emaila."
date: 2026-12-20
categories: ["Digitalizacija procesa"]
technologies: ["dotnet", "React", "SQL", "REST API"]
projectType: "demo"
featured: true
weight: 2
cover: "cover.svg"
coverAlt: "Ilustrativni prikaz liste zahteva sa statusima odobravanja"
context: "Zamišljena firma u kojoj zahteve za nabavku odobrava više osoba redom."
problem: "Zahtevi poslati emailom se gube, a status i istorija odluka nisu vidljivi."
solution: "Jedinstvena aplikacija sa definisanim koracima odobravanja, ulogama i evidencijom svake promene."
services: ["digitalisation", "custom-software"]
---
## Arhitektura

React klijent komunicira sa .NET REST API-jem; zahtevi, koraci i istorija čuvaju se u relacionoj bazi. Pristup se kontroliše prema ulogama.

## Glavne funkcionalnosti

- Podnošenje zahteva i praćenje statusa
- Koraci odobravanja prema iznosu ili vrsti zahteva
- Istorija odluka sa vremenom i autorom
- Pregled zahteva koji čekaju
