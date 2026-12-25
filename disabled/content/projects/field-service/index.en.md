---
title: "Field work orders"
slug: "field-work-orders"
description: "A concept for an Android application that records field work."
date: 2026-12-15
categories: ["Android applications"]
technologies: ["Android", "Kotlin", "REST API", "SQL"]
projectType: "demo"
featured: true
weight: 3
cover: "cover.svg"
coverAlt: "Illustrative mockup of an Android app with a list of work orders"
context: "An imagined service team visiting locations with weak or intermittent connectivity."
problem: "Field reports arrive on paper and are retyped later."
solution: "A mobile app that records work on site and synchronises it when a network is available."
services: ["android-development", "custom-software"]
---
## Architecture

The Android app stores work orders locally and exchanges them with the central system through a REST API.

## Main functionality

- Daily list of work orders
- Recording completed work and materials used
- Offline operation with later synchronisation
