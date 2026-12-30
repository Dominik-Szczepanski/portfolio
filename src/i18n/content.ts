export type Locale = 'pl' | 'en';

/**
 * Copy strings may mark short emphasis with `**double asterisks**`; components
 * render those segments as <strong> (see `emphasis()` in HomePage.astro).
 */
export const COPY = {
  pl: {
    skip: 'Przejdź do treści',
    nav: {
      projects: 'Projekty',
      approach: 'Podejście',
      about: 'O mnie',
      clients: 'Współpraca',
      contact: 'Kontakt',
    },
    hero: {
      lead: 'Projektuję i dowożę aplikacje oraz lekkie strony internetowe.',
      noteBefore: 'Pracuję głównie z ',
      noteStrong: 'narzędziami AI',
      noteAfter:
        ' — biorę na siebie architekturę, decyzje produktowe, weryfikację i wdrożenie. Dzięki temu dobieram technologię pod konkretny problem, zamiast ograniczać się do jednego języka.',
      ctaPrimary: 'Projekty',
      ctaSecondary: 'Potrzebujesz strony?',
      portraitAlt: 'Portret Dominika Szczepańskiego',
      portraitCaptionLeft: 'Dominik Szczepański',
      portraitCaptionRight: 'Polska · PL / EN',
    },
    chapters: {
      projects: {
        num: '01',
        title: 'Projekty',
        kilovMeta: '2026 — Praca licencjacka',
        kilovLeadBefore: 'Jedna, spójna aplikacja ',
        kilovLeadStrong: 'offline-first',
        kilovLeadAfter:
          ' zamiast 3–4 osobnych apek na abonament — trackera treningów, dziennika kalorii i codziennych list. Powstaje faza po fazie: każdy moduł musi udowodnić, że realnie zastępuje dedykowaną aplikację, zanim ruszy kolejny.',
        kilovFactsLabel: 'Kilov w liczbach — faza 1',
        kilovFacts: [
          { label: 'Faza 1', value: 'Treningi' },
          { label: 'Testy jednostkowe', value: '479' },
          { label: 'Walidacja', value: '4 tygodnie na siłowni' },
        ],
        kilovReadLink: 'Przeczytaj pełny opis projektu',
        kilovReadHref: '/projekty/kilov/',
        kilovSiteLink: 'Strona aplikacji',
        kilovSiteHref: 'https://kilov.dszczepanski.dev/',
        expandLabel: 'Rozwiń',
        collapseLabel: 'Zwiń',
        workIndex: [
          {
            title: 'Menedżer Ocen Okresowych',
            desc: 'Finalista (TOP 5) HackNation 2026 w Bydgoszczy — zadanie Cyfrowy Asystent Ocen Okresowych',
            when: '2026',
            external: false,
            details: {
              intro:
                'Projekt 4-osobowego zespołu llmpolska w wyzwaniu KPRM na HackNation 2026 (21–22.11.2026, Bydgoszcz). Aplikacja w przeglądarce uruchamiana lokalnie przez urząd z jednego pliku ZIP, prowadząca przez całą ocenę okresową w służbie cywilnej (arkusze A/B/C, terminy, sprzeciwy, wydruk do akt i opcjonalny, wyłączalny Partner HR oparty na AI).',
              roleHeading: 'Moja rola w projekcie',
              contributions: [
                {
                  area: 'Wymagania i mentorzy',
                  body: 'Zrozumienie, notowanie i porządkowanie ustaleń w trakcie oraz po rozmowach z mentorami KPRM (Służba Cywilna i mentor techniczny), przekładane na konkretne zadania dla zespołu i agentów.',
                },
                {
                  area: 'Bezpieczeństwo i RODO',
                  body: 'Izolacja urzędów, uprawnienia ról (notatki i oceny widoczne wyłącznie dla przełożonego i pracownika), wymagania pod RODO, eIDAS 2.0 oraz działanie bez uzależnienia od telefonu i SMS.',
                },
                {
                  area: 'Moduły domenowe i UI',
                  body: 'Panel kadr (koordynacja ocen, statystyki i zakresy dat), harmonogram przypomnień, przeliczanie terminów przy nieobecnościach, ocena kierownika urzędu, wydruk arkusza oraz kontekstowe podpowiedzi.',
                },
                {
                  area: 'QA i dostępność',
                  body: 'Bieżąca weryfikacja działania aplikacji i spięcia ścieżek między rolami, poprawki WCAG (target-size / axe-core) oraz końcowe uproszczenie interfejsu przed finałem.',
                },
              ],
              links: [
                { label: 'Pokaz online', href: 'https://hacknation-demo.llmpolska.pl' },
                { label: 'Wideo z pokazu (YouTube)', href: 'https://www.youtube.com/watch?v=3bgaxE1xBUo' },
              ],
            },
          },
          {
            title: 'Portfolio',
            desc: 'Ta strona — statyczne Astro i mały Worker na Cloudflare, publiczne repozytorium',
            when: '2026',
            external: true,
          },
          {
            title: 'Kilov — landing page',
            desc: 'Strona produktu: co już działa, co jest gotowe w kodzie, a co dopiero w planach',
            when: '2026',
            external: true,
            href: 'https://kilov.dszczepanski.dev/',
          },
          {
            title: 'Zespół post-punkowy',
            desc: 'Klimatyczny hub zamiast Linktree — muzyka, koncerty i press kit',
            when: 'Q1 2027',
            external: false,
          },
          {
            title: 'Biuro rachunkowe',
            desc: 'Wizytówka weryfikacyjna dla klientów z poleceń i lokalne SEO',
            when: 'Q1 2027',
            external: false,
          },
        ],
      },
      approach: {
        num: '02',
        title: 'Podejście',
        statementLead: 'Nie udaję, że każdy plik piszę ręcznie.',
        statementRest:
          ' Pracuję z AI — i biorę pełną odpowiedzialność za architekturę i wynik.',
        rows: [
          {
            title: 'Orkiestracja AI i człowiek w pętli',
            body: 'Pracuję na wielu modelach i agentach (równoległe warianty, wzajemny code review), ale to ja pilnuję celu, architektury danych, prostoty interfejsu i sensu produktu.',
          },
          {
            title: 'Weryfikacja zamiast ślepego zaufania',
            body: 'Kod przechodzi przez PR-y, CI, ścisły TypeScript i testy (w Kilov: 479 testów jednostkowych), a potem prawdziwe testy w terenie — np. na siłowni, gdzie realnie wychodzą detale w rodzaju poziomu dźwięku powiadomień przez słuchawki.',
          },
          {
            title: 'Technologia pod problem',
            body: 'Praca z AI zdejmuje sztywne przywiązanie do jednego języka z CV. Dobieram narzędzia do zadania — od offline-first mobile i lekkiego webu po tematy z obszaru cyberbezpieczeństwa i danych.',
          },
        ],
      },
      about: {
        num: '03',
        title: 'O mnie',
        heading: 'Informatyka, ekonometria i ok. 10 lat rugby.',
        rows: [
          {
            title: 'Studia i zainteresowania w IT',
            body: 'III rok **Informatyki i Ekonometrii**, finalista (**TOP 5**) **HackNation 2026** w Bydgoszczy. Poza budowaniem produktów i lekkich stron interesuję się **cyberbezpieczeństwem**, architekturą danych i narzędziami AI. Na co dzień pracuję jeszcze poza IT — jestem otwarty na wartościowe propozycje w branży, ale główną energię skupiam na własnych projektach i niezależnych zleceniach.',
          },
          {
            title: 'Poza ekranem',
            body: 'Od zawsze sportowiec — od ok. **10 lat trenuję rugby**, a w ostatnich latach łączę je z siłownią i przygotowaniem motorycznym pod boisko (stąd właśnie wziął się Kilov). Poza sportem i kodem wciągają mnie **finanse i gospodarka monetarna** (mechanizmy wpływu w ekonomii) oraz **gotowanie**.',
          },
        ],
      },
      clients: {
        num: '04',
        title: 'Współpraca',
        lead: 'Poza własnymi projektami tworzę szybkie, bezobsługowe strony dla lokalnych firm, zespołów muzycznych i twórców — pod własną domeną i bez miesięcznych opłat za serwer.',
        cols: [
          {
            title: 'Dla firm z poleceń',
            body: 'Czytelna wizytówka w Google z jasną ofertą, mapą dojazdu i kontaktem jednym kliknięciem na telefonie. Czysto pod RODO, bez ciężkich wtyczek i abonamentów.',
          },
          {
            title: 'Dla zespołów i twórców',
            body: 'Spójna strona zamiast generycznego Linktree — odsłuchy, łatwe w edycji daty koncertów, merch oraz gotowy press kit (bio, zdjęcia, rider) dla klubów i mediów.',
          },
        ],
        boundariesLabel: 'Zakres współpracy',
        boundaries: [
          {
            label: 'Zakres',
            body: 'Buduję lekkie, bezobsługowe strony od zera — bez ciężkiego WordPressa i zbędnych abonamentów.',
          },
          {
            label: 'Design',
            body: '**Projekt strony** biorę na siebie — pomaga, gdy masz ogólny kierunek, 1–2 inspiracje albo własne logo i kolory. Samego logo ani brandingu nie projektuję jako osobnego zlecenia; mogę je przygotować wyłącznie jako dodatkowo płatny element przy budowie strony.',
          },
          {
            label: 'Kontakt',
            body: 'Najwygodniej **e-mailem**:',
          },
        ],
        footnote:
          'Zaczynamy od krótkiej rozmowy i wyceny. W trakcie prac dostajesz prywatny link do podglądu i 2 rundy poprawek, a na koniec podpinam Twoją domenę i certyfikat HTTPS. Kod oraz domena należą w pełni do Ciebie.',
      },
      contact: {
        num: '05',
        label: 'Kontakt',
        heading: 'Porozmawiajmy.',
        copied: 'Skopiowano adres',
        copyHint: 'Kliknij, aby skopiować adres e-mail',
        footerLeft: '© 2026 Dominik Szczepański · Polska',
        footerRight: 'Bez ciasteczek śledzących',
      },
    },
    schematic: {
      ariaLabel: 'Schemat architektury offline-first Kilov',
      captionLeft: 'Architektura danych Kilov — lokalny zapis jako źródło prawdy',
      captionRight: 'Faza 1 · treningi · walidacja',
      nodes: [
        { code: '01', title: 'Interfejs mobilny', sub1: 'React Native · Expo', sub2: 'Timer endsAt · iOS notif' },
        { code: '02', title: 'Logika i migracje', sub1: 'Drizzle ORM · Jest', sub2: '479 testów · migracje SQL' },
        { code: '03', title: 'Lokalna baza danych', sub1: 'expo-sqlite (offline)', sub2: 'UUID · soft-delete' },
        { code: 'FAZA 3', title: 'Sync EU', sub1: 'Supabase · LWW', sub2: '' },
      ],
    },
    caseStudy: {
      back: 'Powrót na stronę główną',
      backHref: '/',
      liveLink: 'Strona aplikacji',
    },
  },
  en: {
    skip: 'Skip to content',
    nav: {
      projects: 'Work',
      approach: 'Approach',
      about: 'About',
      clients: 'Clients',
      contact: 'Contact',
    },
    hero: {
      lead: 'Designing and shipping software products and lightweight web builds.',
      noteBefore: 'I work primarily with ',
      noteStrong: 'AI tools',
      noteAfter:
        ' — owning architecture, product decisions, verification, and deployment. That lets me pick the right technology for each problem instead of staying boxed into a single language.',
      ctaPrimary: 'Projects',
      ctaSecondary: 'Need a website?',
      portraitAlt: 'Portrait of Dominik Szczepański',
      portraitCaptionLeft: 'Dominik Szczepański',
      portraitCaptionRight: 'Poland · PL / EN',
    },
    chapters: {
      projects: {
        num: '01',
        title: 'Work',
        kilovMeta: "2026 — Bachelor's thesis",
        kilovLeadBefore: 'One cohesive, ',
        kilovLeadStrong: 'offline-first',
        kilovLeadAfter:
          ' personal app replacing 3–4 separate, subscription-heavy apps — a workout tracker, a calorie log, and daily lists. Built strictly phase by phase: each module has to prove it can replace a dedicated app before the next one starts.',
        kilovFactsLabel: 'Kilov in numbers — phase 1',
        kilovFacts: [
          { label: 'Phase 1', value: 'Workouts' },
          { label: 'Unit tests', value: '479' },
          { label: 'Validation', value: '4 weeks at the gym' },
        ],
        kilovReadLink: 'Read full project write-up',
        kilovReadHref: '/en/projects/kilov/',
        kilovSiteLink: 'App website',
        kilovSiteHref: 'https://kilov.dszczepanski.dev/en/',
        expandLabel: 'Details',
        collapseLabel: 'Hide',
        workIndex: [
          {
            title: 'Performance Review Manager',
            desc: 'HackNation 2026 finalist (TOP 5, Bydgoszcz) — Digital Assistant for Periodic Evaluations',
            when: '2026',
            external: false,
            details: {
              intro:
                'Built by the 4-person llmpolska team for the Chancellery of the Prime Minister (KPRM) challenge at HackNation 2026 (Nov 21–22, 2026, Bydgoszcz). A browser app each public office runs locally from a single ZIP, guiding the full Polish civil-service periodic evaluation workflow (forms A/B/C, statutory deadlines, objections, archive export, and an optional, toggleable AI HR Partner).',
              roleHeading: 'My role on the project',
              contributions: [
                {
                  area: 'Requirements & mentors',
                  body: 'Capturing, clarifying, and structuring domain requirements during and after sessions with KPRM mentors (Civil Service & technical mentor), turning them into concrete tasks for the team and AI agents.',
                },
                {
                  area: 'Security & GDPR',
                  body: 'Multi-office isolation, role-based access control (keeping notes and evaluations visible only to the manager and employee), GDPR & eIDAS 2.0 requirements, and zero phone/SMS dependency.',
                },
                {
                  area: 'Domain features & UI',
                  body: 'HR coordination views (statistics, date ranges, objections), reminder scheduling, deadline recalculation for absences, head-of-office evaluation flows, printable official sheets, and contextual guidance.',
                },
                {
                  area: 'QA & accessibility',
                  body: 'Hands-on testing and verification of cross-role user journeys, WCAG accessibility fixes (target-size / axe-core), and final UI cleanup ahead of the finals.',
                },
              ],
              links: [
                { label: 'Live demo', href: 'https://hacknation-demo.llmpolska.pl' },
                { label: 'Demo video (YouTube)', href: 'https://www.youtube.com/watch?v=3bgaxE1xBUo' },
              ],
            },
          },
          {
            title: 'Portfolio',
            desc: 'This site — static Astro plus a tiny Cloudflare Worker, public repository',
            when: '2026',
            external: true,
          },
          {
            title: 'Kilov — landing page',
            desc: 'Product page: what works today, what is ready in code, and what is still planned',
            when: '2026',
            external: true,
            href: 'https://kilov.dszczepanski.dev/en/',
          },
          {
            title: 'Post-punk band',
            desc: 'Atmospheric hub replacing Linktree — music, shows, and press kit',
            when: 'Q1 2027',
            external: false,
          },
          {
            title: 'Accounting firm',
            desc: 'Referral-ready business site with local SEO and clean GDPR setup',
            when: 'Q1 2027',
            external: false,
          },
        ],
      },
      approach: {
        num: '02',
        title: 'Approach',
        statementLead: "I don't pretend to type every file by hand.",
        statementRest: ' I work with AI — and take full ownership of architecture and outcomes.',
        rows: [
          {
            title: 'AI orchestration, human in the loop',
            body: 'I work across multiple models and agents (parallel variants, cross-review of each other’s code), but I own the goal, the data architecture, interface simplicity, and whether the product makes sense at all.',
          },
          {
            title: 'Verification over blind trust',
            body: 'Code goes through PRs, CI, strict TypeScript, and tests (479 unit tests in Kilov), then real field testing — at the gym, for example, where details like notification volume through headphones actually surface.',
          },
          {
            title: 'Technology per problem',
            body: 'Working with AI removes the hard tie to a single language on a résumé. I pick tools for the task — from offline-first mobile and lightweight web to cybersecurity and data work.',
          },
        ],
      },
      about: {
        num: '03',
        title: 'About',
        heading: 'Computer science, econometrics, and about a decade of rugby.',
        rows: [
          {
            title: 'Studies & interests in tech',
            body: '3rd year of **Computer Science & Econometrics** and a **HackNation 2026** finalist (**TOP 5**, Bydgoszcz). Beyond building products and lightweight websites, I’m into **cybersecurity**, data architecture, and AI tooling. I still have a day job outside tech — I’m open to meaningful opportunities in the industry, but my main energy goes into my own projects and independent client work.',
          },
          {
            title: 'Away from the screen',
            body: 'An athlete first — I’ve been playing **rugby for about 10 years**, and lately I combine it with gym work and strength & conditioning for the pitch (which is exactly where Kilov came from). Beyond sport and code, I’m drawn to **finance and monetary economics** (how influence works in an economy) and **cooking**.',
          },
        ],
      },
      clients: {
        num: '04',
        title: 'Clients',
        lead: 'Alongside personal software, I build fast, maintenance-free websites for local businesses, bands, and independent creators — under their own domain with zero monthly hosting fees.',
        cols: [
          {
            title: 'For local businesses',
            body: 'A clear, credible presence in Google with transparent services, directions, and one-tap mobile contact. Clean GDPR setup with zero tracking cookies or plugin upkeep.',
          },
          {
            title: 'For bands & creators',
            body: 'One cohesive home replacing generic Linktree pages — streams, easily updated tour dates, merch, and a ready-to-download press kit (bio, photos, rider) for venues and promoters.',
          },
        ],
        boundariesLabel: 'Scope of work',
        boundaries: [
          {
            label: 'Scope',
            body: 'I build lightweight, maintenance-free websites from scratch — no heavy WordPress and no unnecessary subscriptions.',
          },
          {
            label: 'Design',
            body: 'I handle the **website design** — it helps if you bring a general direction, 1–2 reference sites, or your own logo and colors. I don’t take standalone logo or branding jobs; I can only add them as a separately quoted option alongside a website build.',
          },
          {
            label: 'Contact',
            body: 'The easiest way to reach me is **email**:',
          },
        ],
        footnote:
          'We start with a short call and a clear quote. As I build, you get a private preview link and 2 rounds of revisions, and at launch I connect your domain and HTTPS. You keep full ownership of both the code and the domain.',
      },
      contact: {
        num: '05',
        label: 'Contact',
        heading: "Let's talk.",
        copied: 'Email copied',
        copyHint: 'Click to copy email address',
        footerLeft: '© 2026 Dominik Szczepański · Poland',
        footerRight: 'Zero tracking cookies',
      },
    },
    schematic: {
      ariaLabel: 'Kilov offline-first data architecture diagram',
      captionLeft: 'Kilov data architecture — local storage as source of truth',
      captionRight: 'Phase 1 · workouts · in validation',
      nodes: [
        { code: '01', title: 'Mobile UI', sub1: 'React Native · Expo', sub2: 'endsAt timer · iOS notif' },
        { code: '02', title: 'Domain & migrations', sub1: 'Drizzle ORM · Jest', sub2: '479 tests · SQL migrations' },
        { code: '03', title: 'Local database', sub1: 'expo-sqlite (offline)', sub2: 'UUID · soft-delete' },
        { code: 'PHASE 3', title: 'EU Sync', sub1: 'Supabase · LWW', sub2: '' },
      ],
    },
    caseStudy: {
      back: 'Back to homepage',
      backHref: '/en/',
      liveLink: 'App website',
    },
  },
} as const;
