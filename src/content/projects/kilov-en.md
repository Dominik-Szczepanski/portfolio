---
routeSlug: kilov
locale: en
title: Kilov
subtitle: An athlete’s whole week in one log, even without a connection
summary: Kilov is an offline-first training log for athletes who follow a coach’s plan. Phase 1 — workouts — runs on local SQLite, has 479 unit tests, and is in a 4-week real-world gym validation.
year: '2026'
role: "Bachelor's thesis"
status: active
statusLabel: Phase 1 · in validation
featured: true
order: 1
liveUrl: https://kilov.dszczepanski.dev/en/
---

Kilov is my own mobile app, also built as my bachelor's thesis. It is a training log for athletes who follow a coach’s plan: gym, conditioning, and game day in one week, with the data stored on the phone and no connection needed.

Today the gym part runs in a test build. The week with conditioning, runs, and games, and plan files for the whole team, are ready in code but not released. Food and weight are planned.

## Phase by phase, with a hard bar

Kilov is not built all at once. Every phase has a hard bar: it has to hold up in daily use, not just in tests. Phase 1 is workouts, and its test is unforgiving: for 4 weeks I log **every** workout in Kilov and in no other app.

## Local relational storage over network spinners

Gym basements rarely have reliable signal, and checking off a set should feel instantaneous. Instead of flat JSON files, Kilov uses relational `expo-sqlite` paired with `Drizzle ORM` and versioned SQL migrations — catching schema errors at TypeScript compile time before code ever reaches the phone.

## Designed for sync from day one

Every record uses a client-generated UUID, millisecond timestamps, and a `deleted_at` soft-delete column. This prepares the schema for Phase 3 Last-Write-Wins cloud sync in Supabase (EU region) without rewriting local tables later.

## Surviving iOS background suspension

Because iOS suspends JavaScript when the screen locks, a naive `setInterval` rest counter drifts or stalls. Kilov stores an absolute target timestamp (`endsAt`) and schedules a native local notification. On wake, a pure function computes `Math.max(0, endsAt - now)` with zero drift.

## Verification: tests and the real world

Domain logic in `src/lib/` is covered by **479 unit tests**. Tests don't catch everything, though — only real sessions surface details like notification volume through headphones. That's why gym validation is part of the definition of done, not an afterthought.

## How it is built

Implementation is driven primarily with AI coding tools — across multiple models and agents, with cross-review. I own the product goal, the data model, interface decisions, code review, and verification of everything that ships to the phone.
