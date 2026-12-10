// Service landing pages. One page per search intent, in both languages.
// slug: URL path under /pl/ or /en/. title/description: what Google shows.
// h1 and the first sentence carry the phrase people type; the rest stays short and concrete.
export const pages = {
  ai: {
    pl: {
      slug: 'wdrozenie-ai',
      title: 'Wdrożenie AI w firmie – automatyzacja i asystenci AI | Krzysztof Pietrowicz',
      description: 'Wdrażam AI w małych i średnich firmach: odczyt dokumentów, automatyzacja procesów, asystenci na danych firmy i integracja z Twoimi systemami. Pilot w 2–6 tygodni.',
      serviceType: 'Wdrożenie sztucznej inteligencji',
      h1: 'Wdrożenie AI w firmie',
      lead: 'Zaczynam od jednego procesu, który zabiera Twojemu zespołowi najwięcej czasu, i buduję działające rozwiązanie, nie prezentację o strategii.',
      items: [
        'Odczyt faktur, umów i formularzy z PDF prosto do Twojego systemu',
        'Klasyfikacja i szkice odpowiedzi na maile oraz zgłoszenia klientów',
        'Asystent AI, który odpowiada na pytania na podstawie dokumentów firmy',
        'Raporty z danych, które dziś składasz ręcznie w Excelu',
        'Integracja AI z CRM, ERP i narzędziami, których już używasz',
        'Kontrola jakości: testy odpowiedzi, limity kosztów, wyjątki zatwierdza człowiek'
      ],
      why: [
        'Każdy pilot ma mierzalny cel, np. liczbę godzin oszczędzonych w tygodniu.',
        'Dane i klucze API zostają po stronie serwera, nigdy w przeglądarce.',
        'Doświadczenie z systemów, w których błąd kosztuje: fintech w Revolut i PwC.'
      ],
      faq: [
        ['Od czego zacząć wdrażanie AI w firmie?', 'Od procesu, który jest powtarzalny, opiera się na dokumentach lub tekście i zabiera dużo czasu. Na pierwszej rozmowie wybieramy jeden taki proces i ustalamy, jak zmierzymy efekt.'],
        ['Ile kosztuje wdrożenie AI w małej firmie?', 'Zaczynamy od przeglądu w stałej cenie. Pilot jednego procesu to zwykle 2–6 tygodni pracy, a wycenę podaję po przeglądzie, gdy wiemy, co obejmuje.'],
        ['Czy dane mojej firmy trafią do OpenAI lub innych dostawców?', 'Dobieram rozwiązanie do Twoich wymagań: API bez trenowania modeli na Twoich danych, przetwarzanie w UE albo model uruchomiony na Twojej infrastrukturze.'],
        ['Co, jeśli AI się pomyli?', 'Projektuję proces tak, żeby niepewne przypadki trafiały do człowieka. Jakość mierzę na Twoich przykładach, zanim cokolwiek trafi na produkcję.'],
        ['Czy pracujesz z firmami spoza Warszawy?', 'Tak. Pracuję zdalnie z firmami z całej Polski i Europy. Spotkanie w Warszawie też jest możliwe.']
      ]
    },
    en: {
      slug: 'ai-implementation',
      title: 'AI implementation for businesses – automation & AI assistants | Chris Pietrowicz',
      description: 'I implement AI in small and mid-sized companies: document processing, workflow automation, assistants on your company data and integration with your systems. A pilot in 2–6 weeks.',
      serviceType: 'AI implementation',
      h1: 'AI implementation for your business',
      lead: 'I start with the one process that takes your team the most time, and build a working solution, not a strategy deck.',
      items: [
        'Extracting data from invoices, contracts and PDF forms into your system',
        'Classifying emails and support tickets and drafting replies',
        'An AI assistant that answers questions from your company documents',
        'Reports from data you currently assemble by hand in spreadsheets',
        'Connecting AI to your CRM, ERP and the tools you already use',
        'Quality control: tested answers, cost limits, a person approves exceptions'
      ],
      why: [
        'Every pilot has a measurable goal, such as hours saved per week.',
        'Data and API keys stay on the server, never in the browser.',
        'Experience from systems where mistakes are expensive: fintech at Revolut and PwC.'
      ],
      faq: [
        ['Where should a company start with AI?', 'With a process that is repetitive, based on documents or text, and takes a lot of time. On the first call we pick one such process and agree how to measure the result.'],
        ['How much does AI implementation cost for a small business?', 'We start with a fixed-price review. A pilot for one process is usually 2–6 weeks of work, and I quote it after the review, once we know what it involves.'],
        ['Will my company data be sent to OpenAI or other providers?', 'I match the setup to your requirements: APIs that do not train on your data, processing in the EU, or a model running on your own infrastructure.'],
        ['What if the AI makes a mistake?', 'I design the process so uncertain cases go to a person. I measure quality on your own examples before anything reaches production.'],
        ['Do you work with companies outside Poland?', 'Yes. I work remotely with companies across Europe and the UK.']
      ]
    }
  },

  apps: {
    pl: {
      slug: 'aplikacje-dla-firm',
      title: 'Aplikacje dla firm na zamówienie – narzędzia wewnętrzne i MVP | Krzysztof Pietrowicz',
      description: 'Tworzę aplikacje webowe dla firm: narzędzia wewnętrzne zamiast Excela, panele klienta, integracje i MVP gotowe na produkcję. Jeden programista od zakresu po wdrożenie.',
      serviceType: 'Tworzenie oprogramowania na zamówienie',
      h1: 'Aplikacje dla firm na zamówienie',
      lead: 'Narzędzia wewnętrzne, panele dla klientów i MVP gotowe na prawdziwych użytkowników. Rozmawiasz z osobą, która pisze kod.',
      items: [
        'Aplikacja zamiast arkusza, na którym pracuje cały zespół',
        'Panel dla klientów lub partnerów z logowaniem, rolami i uprawnieniami',
        'Integracje między systemami: API, płatności, CRM, księgowość',
        'Prototyp z Lovable, Bolt lub Cursora doprowadzony do wersji produkcyjnej',
        'Przejęcie i uporządkowanie aplikacji po poprzednim wykonawcy',
        'Wdrożenie w chmurze z kopiami zapasowymi i monitoringiem błędów'
      ],
      why: [
        'Kod należy do Ciebie: jest w Twoim repozytorium, z dokumentacją.',
        'Działająca wersja co tydzień zamiast raportów ze statusem.',
        'Stack: Java, Spring Boot, TypeScript, React, PostgreSQL, chmura.'
      ],
      faq: [
        ['Ile kosztuje aplikacja dla firmy?', 'To zależy od zakresu. Zaczynamy od przeglądu w stałej cenie, a potem wyceniam każdą wersję osobno, więc nie płacisz za funkcje, których jeszcze nie potrzebujesz.'],
        ['Ile trwa zbudowanie aplikacji?', 'Pierwsza wersja produkcyjna powstaje zwykle w 2–6 tygodni. Większe systemy dzielę na kolejne wersje.'],
        ['Czy przejmiesz aplikację po innym programiście albo software housie?', 'Tak. Zaczynam od przeglądu kodu i mówię wprost, co zostawić, co poprawić, a co przepisać.'],
        ['Programista freelancer czy software house?', 'Przy projekcie dla jednej osoby lub małego zespołu freelancer jest zwykle szybszy i tańszy, bo nie płacisz za warstwę zarządzania. Przy dużych projektach z wieloma zespołami lepszy będzie software house.']
      ]
    },
    en: {
      slug: 'custom-software-development',
      title: 'Custom software development for businesses – internal tools & MVPs | Chris Pietrowicz',
      description: 'I build custom web applications for businesses: internal tools that replace spreadsheets, customer portals, integrations and production-ready MVPs. One engineer from scope to deployment.',
      serviceType: 'Custom software development',
      h1: 'Custom software for your business',
      lead: 'Internal tools, customer portals and MVPs ready for real users. You talk to the person who writes the code.',
      items: [
        'An application that replaces the spreadsheet your whole team works in',
        'A customer or partner portal with sign-in, roles and permissions',
        'Integrations between systems: APIs, payments, CRM, accounting',
        'A Lovable, Bolt or Cursor prototype taken to production',
        'Taking over and cleaning up an app from a previous developer',
        'Cloud deployment with backups and error monitoring'
      ],
      why: [
        'You own the code: it lives in your repository, with documentation.',
        'A working version every week instead of status reports.',
        'Stack: Java, Spring Boot, TypeScript, React, PostgreSQL, cloud.'
      ],
      faq: [
        ['How much does custom business software cost?', 'It depends on scope. We start with a fixed-price review, then I price each release separately, so you never pay for features you do not need yet.'],
        ['How long does it take to build?', 'A first production release usually takes 2–6 weeks. Larger systems are split into further releases.'],
        ['Can you take over an app built by another developer or agency?', 'Yes. I start with a code review and tell you plainly what to keep, what to fix and what to rewrite.'],
        ['Freelance developer or software agency?', 'For a project that needs one person or a small team, a freelancer is usually faster and cheaper because you do not pay for a management layer. For large projects with several teams, an agency is the better fit.']
      ]
    }
  },

  fintech: {
    pl: {
      slug: 'programista-fintech',
      title: 'Programista fintech – płatności, integracje, systemy finansowe | Krzysztof Pietrowicz',
      description: 'Programista z ponad 10-letnim doświadczeniem, w tym przy systemach fintech w Revolut i PwC. Integracje płatności, rozliczenia, audyt i niezawodny backend dla fintechów.',
      serviceType: 'Tworzenie oprogramowania dla fintech',
      h1: 'Programista z doświadczeniem w fintechu',
      lead: 'Oprogramowanie, w którym liczą się pieniądze, audyt i regulacje. Przy takich systemach pracowałem w Revolut i PwC.',
      items: [
        'Integracje z dostawcami płatności i bankowymi API',
        'Księgowanie transakcji, rozliczenia i uzgadnianie z raportami dostawców',
        'Ślad audytowy, uprawnienia i bezpieczne przechowywanie danych',
        'Integracje z rejestrami i systemami instytucji publicznych',
        'Silniki konfigurowalnych reguł biznesowych',
        'Dopracowanie MVP fintechu przed audytem lub rundą inwestycyjną'
      ],
      why: [
        'Revolut: oprogramowanie dla operacji, integracje regulacyjne i AI na produkcji.',
        'PwC: silnik oceny ryzyka transakcji z konfigurowalnymi regułami.',
        'Projektuję tak, żeby każdą operację dało się odtworzyć i wyjaśnić.'
      ],
      faq: [
        ['Czy pracujesz ze startupami fintech?', 'Tak, zarówno przy MVP, jak i przy systemach, które już działają na produkcji.'],
        ['Jakiego stacku używasz?', 'Głównie Java i Spring Boot oraz TypeScript i React, PostgreSQL, mikroserwisy i chmura.'],
        ['Czy współpracujesz w modelu B2B?', 'Tak, projektowo albo w ramach kontraktu B2B. Napisz, czego potrzebujesz i od kiedy.'],
        ['Czy pracujesz zdalnie?', 'Tak. Mieszkam w Warszawie i pracuję zdalnie dla firm z Polski i całej Europy.']
      ]
    },
    en: {
      slug: 'fintech-software-engineer',
      title: 'Fintech software engineer – payments, integrations, financial systems | Chris Pietrowicz',
      description: 'Software engineer with 10+ years of experience, including fintech systems at Revolut and PwC. Payment integrations, reconciliation, audit trails and reliable backends for fintech companies.',
      serviceType: 'Fintech software development',
      h1: 'Fintech software engineer',
      lead: 'Software where money, audits and regulation matter. I have worked on systems like this at Revolut and PwC.',
      items: [
        'Integrations with payment providers and banking APIs',
        'Transaction ledgers, settlement and reconciliation against provider reports',
        'Audit trails, permissions and secure data storage',
        'Integrations with public registers and government systems',
        'Configurable business-rule engines',
        'Hardening a fintech MVP before an audit or a funding round'
      ],
      why: [
        'Revolut: operations software, regulatory integrations and AI in production.',
        'PwC: a transaction risk-assessment engine with configurable rules.',
        'I design systems so every operation can be traced and explained.'
      ],
      faq: [
        ['Do you work with fintech startups?', 'Yes, both on MVPs and on systems already running in production.'],
        ['What is your stack?', 'Mainly Java and Spring Boot, TypeScript and React, PostgreSQL, microservices and cloud.'],
        ['Are you available as a contractor?', 'Yes, per project or on a B2B contract. Tell me what you need and when.'],
        ['Do you work remotely?', 'Yes. I am based in Warsaw and work remotely with companies across Europe and the UK.']
      ]
    }
  }
};
