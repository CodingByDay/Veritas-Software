---
title: "Request approval workflow"
slug: "approval-workflow"
description: "A concept for an internal application that replaces email-based approvals."
date: 2026-12-20
categories: ["Process digitalisation"]
technologies: ["dotnet", "React", "SQL", "REST API"]
projectType: "demo"
featured: true
weight: 2
cover: "cover.svg"
coverAlt: "Illustrative mockup of a request list with approval statuses"
context: "An imagined company where purchase requests are approved by several people in turn."
problem: "Requests sent by email get lost, and their status and decision history are not visible."
solution: "A single application with defined approval steps, roles and a record of every change."
services: ["digitalisation", "custom-software"]
---
## Architecture

A React client talks to a .NET REST API; requests, steps and history are stored in a relational database. Access is controlled by role.

## Main functionality

- Submitting requests and tracking status
- Approval steps based on amount or request type
- Decision history with time and author
- Overview of pending requests
