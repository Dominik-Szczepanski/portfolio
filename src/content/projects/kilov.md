---
routeSlug: kilov
locale: pl
title: Kilov
subtitle: Cały tydzień zawodnika w jednym dzienniku, także bez internetu
summary: Kilov to dziennik treningowy offline-first dla zawodników, którzy trenują według planu trenera. Faza 1 — treningi — ma lokalną bazę SQLite, 479 testów jednostkowych i przechodzi 4-tygodniową walidację na siłowni.
year: '2026'
role: Praca licencjacka
status: active
statusLabel: Faza 1 · walidacja
featured: true
order: 1
liveUrl: https://kilov.dszczepanski.dev/
---

Kilov to moja autorska aplikacja mobilna, realizowana również jako praca licencjacka. To dziennik dla zawodników, którzy trenują według planu trenera: siłownia, kondycja i mecz w jednym tygodniu, z danymi zapisanymi na telefonie i bez potrzeby internetu.

Dziś w buildzie testowym działa siłownia. Tydzień z motoryką, biegiem i meczem oraz plany w pliku dla drużyny są gotowe w kodzie, przed wydaniem. Jedzenie i waga są w planach.

## Faza po fazie, z twardym kryterium

Kilov nie powstaje „wszystko naraz”. Każda faza ma twarde kryterium: musi sprawdzić się w codziennym użyciu, a nie tylko w testach. Faza 1 to treningi, a jej test jest bezlitosny: przez 4 tygodnie loguję **każdy** trening w Kilov, a nie w żadnej innej aplikacji.

## Lokalna baza zamiast oczekiwania na sieć

Na siłowniach zasięg bywa słaby, a odhaczanie serii musi być natychmiastowe. Zamiast płaskich plików JSON używam relacyjnego `expo-sqlite` z `Drizzle ORM` i wersjonowanymi migracjami SQL — błędy schematu wyłapuje kompilator jeszcze przed uruchomieniem na telefonie.

## Przygotowanie pod synchronizację od pierwszego dnia

Każdy rekord otrzymuje identyfikator UUID generowany po stronie klienta, znacznik czasu w milisekundach oraz kolumnę `deleted_at` (soft-delete). Taki model pozwala w kolejnej fazie wdrożyć synchronizację Last-Write-Wins w Supabase (region UE) bez przepisywania lokalnej bazy.

## Odporność na usypianie JavaScriptu w iOS

Zamiast zliczać sekundy przez `setInterval`, przerwa zapisuje absolutny znacznik końca (`endsAt`) i planuje lokalne powiadomienie systemowe. Po wybudzeniu ekranu czysta funkcja przelicza pozostały czas bez gubienia sekund — deterministycznie, nawet po zablokowaniu iPhone’a.

## Weryfikacja: testy i teren

Logikę domenową w `src/lib/` pokrywa **479 testów jednostkowych**. Testy nie wyłapią jednak wszystkiego — dopiero realne treningi pokazują detale w rodzaju poziomu dźwięku powiadomień przez słuchawki. Dlatego walidacja na siłowni jest częścią definicji „gotowe”, a nie dodatkiem.

## Jak powstaje projekt

Kod implementuję głównie w pracy z narzędziami AI — na wielu modelach i agentach, z wzajemnym code review. Biorę na siebie cel produktu, architekturę danych, decyzje o interfejsie, przegląd zmian i weryfikację tego, co trafia na telefon.
