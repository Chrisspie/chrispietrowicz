// Copy for both languages. Each language uses one name consistently:
// EN pages say "Chris", PL pages say "Krzysztof". Legal/operator text keeps the full legal name.
export const content = {
  pl: {
    name: 'Krzysztof Pietrowicz',
    title: 'Wspólnik techniczny i CTO do firmy opartej na AI | Krzysztof Pietrowicz',
    description: 'Masz pomysł na firmę i szukasz wspólnika technicznego? Jako CTO zbuduję z Tobą zespół agentów AI, od obsługi pierwszego zapytania po realizację zlecenia.',
    skip: 'Przejdź do treści', menu: 'Menu', navLabel: 'Nawigacja główna',
    nav: ['Współpraca', 'Przykłady', 'O mnie', 'FAQ'],
    contactLink: 'Porozmawiajmy',
    languageLabel: 'Język strony',
    role: 'Wspólnik techniczny i CTO',
    hero: ['Czym zajmie się', 'Twój pierwszy', 'pracownik AI?'],
    lead: 'Masz pomysł na firmę w swojej branży? Zanim zaczniesz rekrutować, sprawdźmy, które zadania mogą przejąć agenci AI. Jako Twój wspólnik techniczny zbuduję i rozwinę ten zespół.',
    primary: 'Opowiedz o pomyśle', secondary: 'Poznaj zespół AI',
    credentials: 'Ponad 10 lat doświadczenia',
    heroMeta: 'Ponad 10 lat w branży IT, m.in. w Revolut i PwC. Pracuję w Warszawie i zdalnie w całej Europie.',
    portraitAlt: 'Krzysztof Pietrowicz',

    servicesTitle: 'Jak sprawdzimy, czy warto założyć razem firmę?',
    roles: [
      ['Ty znasz rynek', 'Opowiedz mi o ostatnim zleceniu, które wymagało wielu godzin pracy. Co klient chciał dostać? Za co zapłacił? Który etap zabrał najwięcej czasu?'],
      ['Ja buduję pierwszą wersję', 'Na tym samym przykładzie sprawdzę, co możemy powierzyć AI. Razem ocenimy jakość wyniku, koszt realizacji i czas potrzebny na poprawki.']
    ],
    partnershipNote: 'Zanim zdecydujemy się na spółkę, pokażemy wynik potencjalnemu klientowi i sprawdzimy, czy chce za niego zapłacić. Omówimy też podział obowiązków i ustalimy, ile czasu każde z nas może poświęcić na rozwój firmy.',
    examplesTitle: 'Jak pracuje zespół agentów AI?',
    examplesLabel: 'Przykładowe firmy według branży',
    pilotTitle: 'Jak sprawdzimy opłacalność?',
    examples: [
      {
        name: 'Hotelarstwo',
        title: 'Obsługa zapytań o konferencje w hotelach',
        intro: 'Wyobraź sobie, że prowadzimy firmę, która w imieniu kilku hoteli odpowiada na zapytania o organizację konferencji. Do jednego z nich przychodzi wiadomość.',
        brief: '„Szukamy sali na 80 osób na 12 maja. Potrzebujemy też lunchu i noclegu dla części gości. Ile to będzie kosztować?”',
        team: [
          ['Agent AI do obsługi zapytań', 'Sprawdza dostępność sali i dopytuje organizatora, ile osób zostaje na noc i na jak długo.'],
          ['Agent AI do wycen', 'Pobiera stawki z cennika hotelu. Korzysta z kalkulatora, żeby policzyć koszt sali, lunchu i pokoi. Przygotowuje ofertę do zatwierdzenia.'],
          ['Agent AI do kontaktu z klientem', 'Wysyła zatwierdzoną ofertę i wraca do klienta w ustalonym terminie. Gdy organizator prosi o rabat, przekazuje Ci rozmowę.'],
          ['Ty i ja', 'Ty negocjujesz warunki i rozwijasz relacje z hotelami. Ja łączę agentów z systemami hoteli, sprawdzam ich pracę i poprawiam błędy.']
        ],
        pilot: 'Damy agentom dziesięć zapytań, na które hotel już odpowiedział. Porównamy koszt przygotowania oferty, czas pracy zespołu i liczbę błędów w wycenach.'
      },
      {
        name: 'E-commerce',
        title: 'Karty produktów dla sklepów internetowych',
        intro: 'Znasz się na sprzedaży online. Razem możemy uruchomić usługę dla sklepów, które przed każdym sezonem dostają od dostawców setki stron katalogów.',
        brief: '„W piątek startuje nowa kolekcja. Mamy trzy katalogi i 200 modeli butów. Przygotujecie opisy i tabele rozmiarów?”',
        team: [
          ['Agent AI do analizy katalogów', 'Odczytuje kody produktów, kolory i rozmiary. Łączy warianty tego samego modelu i wskazuje braki w danych.'],
          ['Agent AI do opisów', 'Na podstawie danych od dostawcy pisze opisy w stylu sklepu. Dopasowuje parametry do pól na karcie produktu.'],
          ['Agent AI do kontroli jakości', 'Porównuje gotowe karty z katalogiem. Jeśli w dwóch plikach widzi różne składy materiału, oznacza produkt do sprawdzenia.'],
          ['Ty i ja', 'Ty wyjaśniasz rozbieżności z dostawcą i zatwierdzasz kolekcję. Ja łączę agentów ze sklepem i automatyzuję publikację zatwierdzonych kart.']
        ],
        pilot: 'Weźmiemy 20 produktów z poprzedniej kolekcji. Zmierzymy czas potrzebny na poprawki i policzymy koszt jednej gotowej karty.'
      },
      {
        name: 'Nieruchomości',
        title: 'Ogłoszenia dla biur nieruchomości',
        intro: 'Wiesz, ile pracy czeka pośrednika po oględzinach mieszkania. Nasza firma mogłaby przygotowywać ogłoszenia na kilka portali z materiałów zebranych podczas jednej wizyty.',
        brief: '„Przesyłam zdjęcia, rzut i nagranie z oględzin. Potrzebuję krótkiego ogłoszenia na portal i pełnego opisu na naszą stronę.”',
        team: [
          ['Agent AI do zbierania informacji', 'Spisuje notatkę głosową, odczytuje metraż z rzutu i przygotowuje pytania o brakujące dane, np. wysokość czynszu.'],
          ['Agent AI do ogłoszeń', 'Układa dwa opisy z potwierdzonych informacji. Uwzględnia limit znaków na portalu i styl ogłoszeń biura.'],
          ['Agent AI do weryfikacji', 'Porównuje kwoty i wymiary w obu wersjach z materiałami od pośrednika. Wskazuje szczegóły, których nie udało się potwierdzić.'],
          ['Ty i ja', 'Ty ustalasz z pośrednikiem, które atuty mieszkania podkreślić, i zatwierdzasz teksty. Ja integruję narzędzia biura i sprawdzam, gdzie agenci popełniają błędy.']
        ],
        pilot: 'Wrócimy do dziesięciu opublikowanych ofert. Porównamy czas przygotowania ogłoszeń i policzymy, ile szczegółów pośrednik musiałby poprawić.'
      }
    ],
    agencyLink: 'Jak założyć agencję usługową z agentami AI?',
    servicesNav: 'Współpraca i usługi',
    services: {
      agency: ['Wspólnik techniczny do agencji AI', 'Sprawdzimy pomysł na usługę, pokażemy ją potencjalnemu klientowi i ustalimy, co powierzyć agentom AI.'],
      ai: ['Agenci AI w Twojej firmie', 'Połączę agentów ze skrzynką pocztową i systemami firmy. Ty ustalisz, które decyzje wymagają akceptacji.'],
      apps: ['Aplikacje dla firm', 'Zbuduję narzędzie do obsługi zleceń, wycen lub pracy z klientami.'],
      fintech: ['Oprogramowanie dla fintechów', 'Zautomatyzuję rozliczenia i pomogę wykrywać transakcje, które wymagają sprawdzenia.']
    },
    more: 'Więcej', homeLabel: 'Strona główna',
    itemsTitle: 'Co możemy zbudować?', whyTitle: 'Dlaczego warto ze mną pracować?', faqTitle: 'Najczęstsze pytania', alsoTitle: 'Jak jeszcze możemy współpracować?',

    processTitle: 'Od pierwszej próby do wdrożenia',
    process: [
      ['Wybieramy zadanie', 'Około tygodnia', 'Na przykładzie z Twojej firmy ustalimy, co zabiera czas i po czym poznamy, że rozwiązanie działa.'],
      ['Testujemy pierwszą wersję', '2–6 tygodni', 'Co tydzień pokażę Ci działającą wersję. Porównamy wyniki z dotychczasowym sposobem pracy.'],
      ['Uruchamiamy narzędzie', 'Po testach', 'Wdrożę rozwiązanie i przekażę kod Twojemu zespołowi. Mogę też odpowiadać za dalszy rozwój.']
    ],
    processNote: 'Za wstępną analizę ustalamy stałą cenę. Każdą kolejną wersję wyceniam przed rozpoczęciem prac.',

    experienceTitle: 'Doświadczenie zawodowe',
    experienceIntro: 'Od ponad 10 lat pracuję w zespołach tworzących oprogramowanie dla sektora finansowego, firm technologicznych i instytucji naukowych.',
    experienceHeaders: ['Firma', 'Zakres pracy'],
    experience: [
      ['Revolut', 'Automatyzacja procesów bankowych, integracje regulacyjne i wykorzystanie AI w analizie transakcji finansowych.'],
      ['PwC', 'Systemy analizy ryzyka finansowego z konfigurowalnymi regułami wykrywania podejrzanych transakcji.'],
      ['Applause', 'Rozwój platformy do testowania oprogramowania, automatyzacja obsługi nowych klientów i integracja z Jirą.'],
      ['ITMAGINATION', 'Integracje bankowe z systemami płatności kartowych i wymiany walut.'],
      ['GMV', 'Oprogramowanie naukowe do kalibracji zegarów atomowych na podstawie danych satelitarnych. Projekt dla ESA.']
    ],

    projectsTitle: 'Własne projekty',
    solveIT: {
      label: 'SolveIT · własna firma',
      title: 'Silnik kalkulacji cen dla dystrybutorów części samochodowych',
      text: 'Dystrybutorzy obliczali ceny w Excelu. W SolveIT zbudowałem aplikację, która stosowała ich reguły cenowe do całego katalogu.',
      result: 'W kilka sekund mogli przeliczyć ceny setek tysięcy produktów.'
    },
    reviewsCoach: {
      label: 'Reviews Coach · własny produkt',
      title: 'Asystent AI do obsługi opinii Google',
      text: 'Właściciel firmy dostaje propozycję odpowiedzi bezpośrednio w Google Maps. Sprawdza treść i decyduje, co opublikować. Zbudowałem cały produkt, od rozszerzenia do Chrome i integracji z AI po obsługę płatnych subskrypcji.',
      link: 'Zobacz Reviews Coach'
    },

    aboutTitle: 'Cześć, tu Krzysztof.',
    about: [
      'Szukam wspólnika, który zna swoją branżę od podszewki. Ty wiesz, czego potrzebują klienci i za co są gotowi zapłacić. Ja jako CTO odpowiadam za technologię i sam piszę kod.',
      'Od ponad 10 lat tworzę oprogramowanie. W Revolut pracowałem nad analizą transakcji z użyciem AI. Prowadziłem też własną firmę i wiem, jak ważne jest sprawdzenie pomysłu z klientem, zanim poświęcimy miesiące na budowę produktu.',
      'Mieszkam w Warszawie. Pracuję też zdalnie w całej Polsce i Europie.'
    ],
    aboutLink: 'Profil na LinkedIn',

    contactTitle: 'Jakie zadanie powierzysz pierwszemu pracownikowi AI?',
    contactText: 'Napisz, w jakiej branży działasz, za co płacą klienci i co dziś zajmuje najwięcej czasu. Odpiszę, od czego zacząłbym test i jak widzę naszą współpracę.',
    bookingCta: 'Umów 20 minut rozmowy', emailCta: 'Napisz e-mail', copyCta: 'Kopiuj adres', copied: 'Skopiowano',
    mailSubject: 'Pomysł na wspólną firmę z agentami AI', mailBody: 'Cześć Krzysztofie,\n\nMoja branża i pomysł na firmę:\n\nKomu i co chcę sprzedawać:\n\nPierwsze zadanie dla agenta AI:\n\nJak wyobrażam sobie naszą współpracę:\n',
    projectContact: {
      primary: 'Opowiedz o projekcie', contactTitle: 'Co w Twojej firmie wciąż robicie ręcznie?',
      contactText: 'Opisz jedno zadanie. Kto dziś je wykonuje? Co zabiera najwięcej czasu? Odpiszę, co warto usprawnić w pierwszej kolejności.',
      mailSubject: 'Pomysł na usprawnienie pracy w firmie', mailBody: 'Cześć Krzysztofie,\n\nCzym zajmuje się nasza firma:\n\nJak dziś wykonujemy to zadanie:\n\nCo chcemy zmienić:\n'
    },

    personal: 'Wspólnik techniczny i CTO', back: 'Do góry',
    consentTitle: 'Analityka strony', consentText: 'Czy mogę mierzyć odwiedziny przez Google Analytics? Bez śledzenia reklamowego.',
    accept: 'Zezwól', reject: 'Nie, dziękuję', settings: 'Prywatność i analityka', privacy: 'Szczegóły', close: 'Zamknij',
    privacyTitle: 'Prywatność i analityka',
    privacyText: 'Operatorem strony jest Krzysztof Pietrowicz. Kontakt: krzysztof.pietrowicz@gmail.com. Hosting przetwarza dane techniczne potrzebne do wyświetlenia strony. Jeśli zgodzisz się na analitykę, Google Analytics otrzyma dane o wizytach i interakcjach: przeglądane strony, przybliżony region, informacje o przeglądarce i urządzeniu oraz kliknięcia linków kontaktowych i produktowych. Google przetwarza adres IP, aby określić region. Analityka korzysta z własnych plików cookie o ograniczonym czasie życia. Funkcje reklamowe są wyłączone. Treść e-maili nie jest przesyłana do analityki. Odmowa nie ogranicza korzystania ze strony. Zgodę możesz zmienić w każdej chwili. Wybór języka i decyzja o analityce są zapisywane lokalnie w przeglądarce. Dane analityczne mogą być przetwarzane przez Google poza Twoim krajem; szczegóły znajdziesz w polityce prywatności Google.',
    googlePrivacy: 'Polityka prywatności Google', analyticsStatus: ['Analityka jest wyłączona.', 'Analityka jest włączona.']
  },
  en: {
    name: 'Chris Pietrowicz',
    title: 'Technical co-founder and CTO for an AI-powered business | Chris Pietrowicz',
    description: 'Looking for a technical co-founder? You know your industry. As CTO, I’ll build a team of AI agents to help you serve clients from the first enquiry to delivery.',
    skip: 'Skip to content', menu: 'Menu', navLabel: 'Main navigation',
    nav: ['Partnership', 'Examples', 'About me', 'FAQ'],
    contactLink: 'Let’s talk',
    languageLabel: 'Website language',
    role: 'Technical co-founder and CTO',
    hero: ['What would', 'your first AI', 'employee do?'],
    lead: 'Have an idea for a business in your industry? Before you start hiring, let’s see which tasks AI agents can take on. As your technical co-founder, I’ll build that team and grow it with you.',
    primary: 'Tell me your idea', secondary: 'Meet the AI team',
    credentials: 'Over a decade of experience',
    heroMeta: 'Over 10 years in software, including roles at Revolut and PwC. Based in Warsaw, working remotely across Europe.',
    portraitAlt: 'Chris Pietrowicz',

    servicesTitle: 'Should we start a company together?',
    roles: [
      ['You know the market', 'Walk me through a recent job that took hours of work. What did the customer need? What did they pay for? Which part took the longest?'],
      ['I build the first version', 'I’ll use that same job to test what AI can handle. Together we’ll judge the quality of the result, the cost of delivery and the time it takes to make corrections.']
    ],
    partnershipNote: 'Before we decide to start a company, we’ll show a potential customer the result and find out whether they’d pay for it. We’ll also talk through responsibilities and how much time each of us can commit.',
    examplesTitle: 'How does a team of AI agents work?',
    examplesLabel: 'Business ideas by industry',
    pilotTitle: 'Would it pay off?',
    examples: [
      {
        name: 'Hospitality',
        title: 'Handling conference enquiries for hotels',
        intro: 'Imagine we run a company that handles conference enquiries on behalf of several hotels. One of them gets this email.',
        brief: '“We need a conference room for 80 people on 12 May, plus lunch and overnight accommodation for some of the guests. Could you send us a quote?”',
        team: [
          ['Enquiries agent', 'Checks room availability and asks the organiser how many people will stay overnight and for how long.'],
          ['Pricing agent', 'Looks up the hotel’s rates and uses a calculator to price the venue, lunch and rooms. Drafts a quote for your approval.'],
          ['Follow-up agent', 'Sends the approved quote and follows up on the agreed date. If the organiser asks for a discount, you take over.'],
          ['You and me', 'You negotiate terms and build relationships with hotels. I connect the agents to each hotel’s systems, check their work and fix errors.']
        ],
        pilot: 'We’ll run ten past enquiries through the AI team and compare the cost per quote, staff time and number of pricing errors with the original process.'
      },
      {
        name: 'E-commerce',
        title: 'Product pages for online shops',
        intro: 'You know online retail. We could start a service for shops that receive hundreds of pages of supplier catalogues before each new season.',
        brief: '“Our new collection goes live on Friday. We have three catalogues and 200 shoe styles. Can you get the descriptions and size charts ready?”',
        team: [
          ['Catalogue agent', 'Reads product codes, colours and sizes. Groups variants of the same style and flags missing details.'],
          ['Copywriting agent', 'Uses supplier data to write descriptions in the shop’s voice and fills in the product details for each page.'],
          ['Quality control agent', 'Checks the pages against the catalogue. If two files list different materials for a shoe, the agent flags it for review.'],
          ['You and me', 'You resolve discrepancies with the supplier and approve the collection. I connect the agents to the shop and automate publishing once you sign off.']
        ],
        pilot: 'We’ll start with 20 products from last season, time the edits and calculate the cost per finished page.'
      },
      {
        name: 'Real estate',
        title: 'Property listings for estate agencies',
        intro: 'You know how much work follows a property viewing. Our company could turn the material from a single visit into listings for several property sites.',
        brief: '“Here are the photos, floor plan and a voice note from the viewing. I need a short listing for a property portal and a full description for our website.”',
        team: [
          ['Intake agent', 'Transcribes the voice note, reads the floor area from the plan and drafts questions about missing details, such as the monthly service charge.'],
          ['Listings agent', 'Writes two descriptions using confirmed facts. Matches the agency’s style and keeps the shorter version within the portal’s character limit.'],
          ['Verification agent', 'Checks prices and measurements in both drafts against the original material. Flags any details it can’t verify.'],
          ['You and me', 'You agree on selling points with the estate agent and approve the copy. I connect the AI agents to the agency’s tools and track where they make mistakes.']
        ],
        pilot: 'We’ll revisit ten published listings, compare preparation time and count how many details the estate agent would need to correct.'
      }
    ],
    agencyLink: 'How to start a service agency with AI agents',
    servicesNav: 'Partnership and services',
    services: {
      agency: ['Technical co-founder for your AI agency', 'We’ll test your service idea, pitch a first client and decide which tasks to give AI agents.'],
      ai: ['AI agents for your business', 'I’ll connect agents to your inbox and business software. You decide which actions need approval.'],
      apps: ['Business applications', 'I’ll build software to manage orders, prepare quotes or work directly with clients.'],
      fintech: ['Fintech software', 'I’ll automate reconciliation and help your team spot transactions that need review.']
    },
    more: 'Learn more', homeLabel: 'Home',
    itemsTitle: 'What could we build?', whyTitle: 'Why work with me?', faqTitle: 'Frequently asked questions', alsoTitle: 'Other ways to work together',

    processTitle: 'From first test to launch',
    process: [
      ['Pick a task', 'About a week', 'We’ll use a real example to identify what takes time and agree on how to measure success.'],
      ['Test the first version', '2–6 weeks', 'I’ll show you working software each week. We’ll compare the results with the way you work today.'],
      ['Go live', 'After testing', 'I’ll deploy the software and hand the code over to your team. I can also stay on to develop it further.']
    ],
    processNote: 'We agree on a fixed fee for the initial review. I quote for each release before work starts.',

    experienceTitle: 'Professional experience',
    experienceIntro: 'For over 10 years, I’ve worked on teams building software for financial institutions, technology companies and research organisations.',
    experienceHeaders: ['Company', 'Scope of work'],
    experience: [
      ['Revolut', 'Banking process automation, regulatory integrations and AI tools for analysing financial transactions.'],
      ['PwC', 'Financial risk analysis systems with configurable rules for detecting suspicious transactions.'],
      ['Applause', 'Development of a software testing platform, automated customer onboarding and Jira integration.'],
      ['ITMAGINATION', 'Integrations between banking applications, card payment systems and currency exchange services.'],
      ['GMV', 'Scientific software for an ESA project to calibrate atomic clocks using satellite data.']
    ],

    projectsTitle: 'My own projects',
    solveIT: {
      label: 'SolveIT · my company',
      title: 'Pricing engine for automotive parts distributors',
      text: 'Distributors used Excel to calculate prices. At SolveIT, I built an application that applied their pricing rules across the entire catalogue.',
      result: 'They could recalculate prices for hundreds of thousands of products in seconds.'
    },
    reviewsCoach: {
      label: 'Reviews Coach · my product',
      title: 'An AI assistant for Google reviews',
      text: 'Business owners get a draft reply directly in Google Maps. They review the wording and decide what to publish. I built the full product, from the Chrome extension and AI integration to paid subscriptions.',
      link: 'Visit Reviews Coach'
    },

    aboutTitle: 'Hi, I’m Chris.',
    about: [
      'I’m looking for a co-founder who knows their industry inside out. You know what customers need and what they’ll pay for. As CTO, I’ll lead the technical side and write the code myself.',
      'I’ve spent over a decade building software. At Revolut, I worked on AI tools for analysing transactions. Running my own company taught me to test ideas with customers before spending months building a product.',
      'I’m based in Warsaw and work remotely across Europe.'
    ],
    aboutLink: 'LinkedIn profile',

    contactTitle: 'What’s the first task you’d give an AI employee?',
    contactText: 'Tell me about your industry, what customers pay for and which task takes the most time. I’ll reply with what I’d test first and how we could work together.',
    bookingCta: 'Book a 20-minute call', emailCta: 'Email me', copyCta: 'Copy address', copied: 'Copied',
    mailSubject: 'Starting a business together with AI agents', mailBody: 'Hi Chris,\n\nMy industry and business idea:\n\nWhat I’d sell and to whom:\n\nThe first task I’d give an AI agent:\n\nHow I see us working together:\n',
    projectContact: {
      primary: 'Tell me about your project', contactTitle: 'What does your team still do by hand?',
      contactText: 'Describe a task, who handles it today and what takes the most time. I’ll reply with the first improvement I’d test.',
      mailSubject: 'Improving a workflow at my company', mailBody: 'Hi Chris,\n\nWhat our company does:\n\nHow we handle the task today:\n\nWhat we’d like to change:\n'
    },

    personal: 'Technical co-founder and CTO', back: 'Back to top',
    consentTitle: 'Website analytics', consentText: 'May I measure visits with Google Analytics? No advertising tracking.',
    accept: 'Allow', reject: 'No thanks', settings: 'Privacy & analytics', privacy: 'Details', close: 'Close',
    privacyTitle: 'Privacy & analytics',
    privacyText: 'This website is operated by Krzysztof (Chris) Pietrowicz. Contact: krzysztof.pietrowicz@gmail.com. Hosting processes the technical request data needed to serve the website. If you allow analytics, Google Analytics receives visit and interaction data, such as pages viewed, approximate region, browser/device information and clicks on contact or product links. Google processes IP addresses to derive regional data. Analytics uses first-party cookies with a limited lifetime. No advertising features are enabled. Email contents are never sent to Analytics. You can refuse analytics and still use the entire site, or change your choice here at any time. Consent and language preferences are stored locally in your browser. Analytics data may be processed by Google outside your country; see Google’s privacy information for details.',
    googlePrivacy: 'Google’s privacy information', analyticsStatus: ['Analytics is currently off.', 'Analytics is currently allowed.']
  }
};
