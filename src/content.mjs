// Copy for both languages. Each language uses one name consistently:
// EN pages say "Chris", PL pages say "Krzysztof". Legal/operator text keeps the full legal name.
export const content = {
  pl: {
    name: 'Krzysztof Pietrowicz',
    title: 'Partner techniczny i CTO dla Twojej agencji AI | Krzysztof Pietrowicz',
    description: 'Znasz branżę i masz pomysł na agencję usługową opartą na AI? Zbuduję narzędzia do realizacji zleceń. Jestem też otwarty na rolę wspólnika technicznego i CTO.',
    skip: 'Przejdź do treści', menu: 'Menu', navLabel: 'Nawigacja główna',
    nav: ['Współpraca', 'Przykłady', 'O mnie', 'FAQ'],
    contactLink: 'Porozmawiajmy',
    languageLabel: 'Język strony',
    role: 'Partner techniczny dla agencji AI',
    hero: ['Ty znasz branżę.', 'Ja zajmę się', 'technologią.'],
    lead: 'Masz pomysł na agencję usługową opartą na AI? Nie musisz programować. Zbuduję dla Ciebie system do obsługi zleceń. Mogę też dołączyć jako wspólnik i CTO.',
    primary: 'Opowiedz o pomyśle', secondary: 'Zobacz przykłady',
    credentials: 'Ponad 10 lat doświadczenia',
    heroMeta: 'Programista, 10+ lat. Fintech: Revolut, PwC. Warszawa, zdalnie w całej Polsce i Europie.',
    portraitAlt: 'Krzysztof Pietrowicz',

    servicesTitle: 'Jak możemy współpracować?',
    roles: [
      ['Realizuję Twój pomysł', 'Masz pomysł na usługę i kogoś, komu chcesz ją pokazać. Ustalamy zakres i wycenę. Buduję pierwszą wersję, testujemy ją na przykładowym zleceniu i pokazuję Ci, jak obsłużyć kolejne.'],
      ['Dołączam jako wspólnik i CTO', 'Ty rozwijasz ofertę, sprzedaż i relacje z klientami. Ja odpowiadam za technologię i sam piszę kod. Zanim zdecydujemy się na spółkę, sprawdzamy, jak nam się razem pracuje.']
    ],
    examplesTitle: 'Co może sprzedawać Twoja agencja?',
    examplesLabel: 'Przykłady z branż',
    examples: [
      ['Nieruchomości', 'Pakiet ogłoszeń dla biura nieruchomości', 'Agent przesyła zdjęcia, plan mieszkania i notatkę głosową z oględzin.', 'Buduję narzędzie, które z tych materiałów układa opisy na różne portale. AI zaznacza brakujące informacje, np. wysokość czynszu.', 'Potwierdzasz szczegóły z agentem, wybierasz najważniejsze atuty mieszkania i oddajesz gotowe ogłoszenia.'],
      ['E-commerce', 'Karty produktów dla sklepów internetowych', 'Sklep chce wprowadzić do sprzedaży nową kolekcję. Przesyła katalogi od kilku dostawców.', 'Łączę narzędzie ze sklepem. AI odczytuje parametry, dopasowuje je do pól w sklepie i przygotowuje opisy w stylu marki.', 'Sprawdzasz nietypowe warianty i zatwierdzasz opisy. Sklep dostaje uzupełnione karty produktów gotowe do publikacji.'],
      ['Hotelarstwo', 'Obsługa opinii gości dla hoteli', 'Sieć hoteli zleca Ci odpowiadanie na opinie gości i wyłapywanie powtarzających się skarg.', 'Buduję panel, w którym AI grupuje uwagi, proponuje odpowiedzi w języku gościa i oznacza sprawy wymagające rozmowy z recepcją.', 'Ustalasz z hotelem, jak rozwiązać trudne sprawy, zatwierdzasz odpowiedzi i co miesiąc wysyłasz dyrekcji listę problemów.']
    ],
    myRole: 'Co buduję', yourRole: 'Twoja rola',
    agencyLink: 'Jak założyć agencję AI z partnerem technicznym?',
    servicesNav: 'Usługi',
    services: {
      agency: ['Partner techniczny dla agencji AI', 'Realizacja Twojego pomysłu na agencję usługową, także z możliwością współpracy w roli CTO.'],
      ai: ['Wdrożenie AI w firmie', 'Odczyt dokumentów, automatyzacja i asystenci AI podłączeni do Twoich systemów.'],
      apps: ['Aplikacje dla firm', 'Narzędzia wewnętrzne zamiast Excela, panele klienta i MVP gotowe na produkcję.'],
      fintech: ['Oprogramowanie dla fintechów', 'Płatności, rozliczenia i integracje. Doświadczenie z Revolut i PwC.']
    },
    more: 'Więcej', homeLabel: 'Strona główna',
    itemsTitle: 'Co konkretnie robię', whyTitle: 'Dlaczego ze mną', faqTitle: 'Najczęstsze pytania', alsoTitle: 'Inne usługi',

    processTitle: 'Jak pracujemy',
    process: [
      ['Przegląd', 'ok. 1 tydzień', 'Plan na piśmie: co zostawić, co poprawić, co wdrożyć najpierw.'],
      ['Pierwsza wersja', '2–6 tygodni', 'Najważniejsze najpierw. Działająca wersja co tydzień.'],
      ['Wdrożenie', 'dalej, jeśli chcesz', 'Kod w Twoim repozytorium. Rozwijam dalej albo przekazuję zespołowi.']
    ],
    processNote: 'Przegląd ma stałą cenę. Budowę wyceniam per wersja.',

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
      title: 'SolveIT — system wyceny części samochodowych',
      text: 'W ramach własnej firmy przeniosłem kalkulacje cen z Excela do dedykowanej aplikacji. Dystrybutorzy mogli przeliczać ceny setek tysięcy produktów w kilka sekund.'
    },
    reviewsCoach: {
      title: 'Reviews Coach — asystent AI do obsługi opinii Google',
      text: 'Mój autorski produkt dla lokalnych firm. Rozszerzenie Chrome wykorzystujące AI do przygotowywania odpowiedzi na opinie klientów w Google Maps.',
      link: 'Zobacz Reviews Coach'
    },

    aboutTitle: 'Cześć, tu Krzysztof.',
    about: [
      'Od ponad 10 lat tworzę oprogramowanie. W Revolut pracowałem m.in. nad analizą transakcji z użyciem AI. We własnej firmie budowałem narzędzia dla dystrybutorów części samochodowych.',
      'Najlepiej pracuje mi się z ludźmi, którzy znają swoją branżę od podszewki. Ty potrafisz ocenić, czy efekt nadaje się do wysłania klientowi. Ja potrafię przełożyć Twoje zasady na działające narzędzie.',
      'Mieszkam w Warszawie. Pracuję też zdalnie w całej Polsce i Europie.'
    ],
    aboutLink: 'Profil na LinkedIn',

    contactTitle: 'Jaki masz pomysł na agencję?',
    contactText: 'Napisz, w jakiej branży działasz, komu chcesz pomóc i co klient ma od Ciebie dostać. Jeśli szukasz wspólnika, daj mi znać. Odpiszę, jak widzę naszą współpracę.',
    bookingCta: 'Umów 20 minut rozmowy', emailCta: 'Napisz e-mail', copyCta: 'Kopiuj adres', copied: 'Skopiowano',
    mailSubject: 'Pomysł na agencję z AI', mailBody: 'Cześć Krzysztofie,\n\nMoja branża i doświadczenie:\n\nKomu i jaką usługę chcę sprzedawać:\n\nPrzykładowe zlecenie:\n\nJak wyobrażam sobie współpracę (projekt lub wspólnik i CTO):\n',
    projectContact: {
      primary: 'Opowiedz o swoim projekcie', contactTitle: 'Nad czym pracujesz?',
      contactText: 'Kilka zdań wystarczy. Odpiszę, czy mogę pomóc i od czego bym zaczął.',
      mailSubject: 'Mój projekt', mailBody: 'Cześć Krzysztofie,\n\nCo mam teraz:\n\nKto z tego korzysta:\n\nCo przeszkadza:\n'
    },

    personal: 'Partner techniczny dla agencji AI', back: 'Do góry',
    consentTitle: 'Analityka strony', consentText: 'Czy mogę mierzyć odwiedziny przez Google Analytics? Bez śledzenia reklamowego.',
    accept: 'Zezwól', reject: 'Nie, dziękuję', settings: 'Prywatność i analityka', privacy: 'Szczegóły', close: 'Zamknij',
    privacyTitle: 'Prywatność i analityka',
    privacyText: 'Operatorem strony jest Krzysztof Pietrowicz. Kontakt: krzysztof.pietrowicz@gmail.com. Hosting przetwarza dane techniczne potrzebne do wyświetlenia strony. Jeśli zgodzisz się na analitykę, Google Analytics otrzyma dane o wizytach i interakcjach: przeglądane strony, przybliżony region, informacje o przeglądarce i urządzeniu oraz kliknięcia linków kontaktowych i produktowych. Google przetwarza adres IP, aby określić region. Analityka korzysta z własnych plików cookie o ograniczonym czasie życia. Funkcje reklamowe są wyłączone. Treść e-maili nie jest przesyłana do analityki. Odmowa nie ogranicza korzystania ze strony. Zgodę możesz zmienić w każdej chwili. Wybór języka i decyzja o analityce są zapisywane lokalnie w przeglądarce. Dane analityczne mogą być przetwarzane przez Google poza Twoim krajem; szczegóły znajdziesz w polityce prywatności Google.',
    googlePrivacy: 'Polityka prywatności Google', analyticsStatus: ['Analityka jest wyłączona.', 'Analityka jest włączona.']
  },
  en: {
    name: 'Chris Pietrowicz',
    title: 'Technical co-founder and CTO for your AI agency | Chris Pietrowicz',
    description: 'Starting an AI-powered service agency in an industry you know? I’ll build the tools to deliver client work. I’m open to joining as your technical co-founder and CTO.',
    skip: 'Skip to content', menu: 'Menu', navLabel: 'Main navigation',
    nav: ['Partnership', 'Examples', 'About me', 'FAQ'],
    contactLink: 'Let’s talk',
    languageLabel: 'Website language',
    role: 'Technical partner for AI agencies',
    hero: ['You know', 'your industry.', 'I’ll build the tech.'],
    lead: 'Have an idea for an AI-powered service agency? You don’t need to code. I’ll build the tools to handle client work. I’m open to joining as your technical co-founder and CTO.',
    primary: 'Tell me your idea', secondary: 'See examples',
    credentials: '10+ years of experience',
    heroMeta: 'Software engineer, 10+ years. Fintech: Revolut, PwC. Based in Warsaw, working remotely across Europe.',
    portraitAlt: 'Chris Pietrowicz',

    servicesTitle: 'How can we work together?',
    roles: [
      ['I build your first version', 'You have a service in mind and someone to show it to. We agree on the scope and price. I build the tools, we try them on a sample job and I show you how to handle the next one yourself.'],
      ['I join as co-founder and CTO', 'You shape the offer, sell the service and work with clients. I take responsibility for the technology and write the code myself. We try working together before deciding whether to start a company.']
    ],
    examplesTitle: 'What could your agency sell?',
    examplesLabel: 'Industry examples',
    examples: [
      ['Real estate', 'Listing packages for estate agents', 'An agent sends you photos, a floor plan and a voice note from a viewing.', 'I build a tool that turns those materials into listings tailored to each property website. AI flags missing details, such as the monthly service charge.', 'You check the facts with the agent, highlight the property’s selling points and deliver listings ready to publish.'],
      ['E-commerce', 'Product pages for online shops', 'A retailer wants to launch a new collection and sends you catalogues from several suppliers.', 'I connect a tool to the shop. AI extracts specifications, matches them to fields in the shop and drafts descriptions in the brand’s voice.', 'You check unusual product variants and approve the copy. The retailer gets a complete set of product pages ready to publish.'],
      ['Hospitality', 'Guest review management for hotels', 'A hotel group hires you to respond to guest reviews and flag recurring complaints.', 'I build a dashboard that groups comments by topic, drafts replies in each guest’s language and flags issues to discuss with reception.', 'You work with the hotel to resolve sensitive issues, approve replies and send a monthly breakdown of complaints to management.']
    ],
    myRole: 'What I build', yourRole: 'Your role',
    agencyLink: 'How to start an AI agency with a technical partner',
    services: {
      agency: ['Technical partner for AI agencies', 'I build the tools behind your service agency and can also explore joining as your CTO.'],
      ai: ['AI implementation', 'Document processing, automation and AI assistants connected to your systems.'],
      apps: ['Custom business software', 'Internal tools that replace spreadsheets, customer portals and production-ready MVPs.'],
      fintech: ['Fintech software engineering', 'Payments, reconciliation and integrations. Experience from Revolut and PwC.']
    },
    more: 'Learn more', homeLabel: 'Home', servicesNav: 'Services',
    itemsTitle: 'What I do', whyTitle: 'Why work with me', faqTitle: 'Frequently asked questions', alsoTitle: 'Other services',

    processTitle: 'How we work',
    process: [
      ['Review', 'about 1 week', 'A written plan: what to keep, what to fix, what to ship first.'],
      ['First release', '2–6 weeks', 'The most important part first. A working version every week.'],
      ['Launch', 'ongoing if you want', 'Code in your repository. I carry on or hand over to your team.']
    ],
    processNote: 'The review has a fixed price. The build is priced per release.',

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
      title: 'SolveIT — pricing software for car parts distributors',
      text: 'At my own company, I moved pricing calculations from Excel into a custom application. Distributors could recalculate prices for hundreds of thousands of products in seconds.'
    },
    reviewsCoach: {
      title: 'Reviews Coach — AI assistant for Google reviews',
      text: 'I created this Chrome extension for local businesses. It uses AI to draft replies to customer reviews in Google Maps.',
      link: 'Visit Reviews Coach'
    },

    aboutTitle: 'Hi, I’m Chris.',
    about: [
      'I’ve spent over a decade building software. At Revolut, I worked on AI tools for analysing transactions. At my own company, I built pricing software for car parts distributors.',
      'I like working with people who know their industry inside out. You know when the work is good enough to send to a client. I can turn the way you make those decisions into a tool you can use every day.',
      'I’m based in Warsaw and work remotely across Europe.'
    ],
    aboutLink: 'LinkedIn profile',

    contactTitle: 'What’s your agency idea?',
    contactText: 'Tell me about your industry, who you want to serve and what you’d deliver. If you’re looking for a co-founder, mention that too. I’ll reply with how I think we could work together.',
    bookingCta: 'Book a 20-minute call', emailCta: 'Email me', copyCta: 'Copy address', copied: 'Copied',
    mailSubject: 'My AI agency idea', mailBody: 'Hi Chris,\n\nMy industry and experience:\n\nThe service I want to sell and to whom:\n\nA typical client job:\n\nHow I’d like to work together (project or co-founder and CTO):\n',
    projectContact: {
      primary: 'Tell me about your project', contactTitle: 'What are you working on?',
      contactText: 'A few sentences are enough. I’ll reply with whether I can help and where I’d start.',
      mailSubject: 'My project', mailBody: 'Hi Chris,\n\nWhat I have now:\n\nWho uses it:\n\nWhat is getting in the way:\n'
    },

    personal: 'Technical partner for AI agencies', back: 'Back to top',
    consentTitle: 'Website analytics', consentText: 'May I measure visits with Google Analytics? No advertising tracking.',
    accept: 'Allow', reject: 'No thanks', settings: 'Privacy & analytics', privacy: 'Details', close: 'Close',
    privacyTitle: 'Privacy & analytics',
    privacyText: 'This website is operated by Krzysztof (Chris) Pietrowicz. Contact: krzysztof.pietrowicz@gmail.com. Hosting processes the technical request data needed to serve the website. If you allow analytics, Google Analytics receives visit and interaction data, such as pages viewed, approximate region, browser/device information and clicks on contact or product links. Google processes IP addresses to derive regional data. Analytics uses first-party cookies with a limited lifetime. No advertising features are enabled. Email contents are never sent to Analytics. You can refuse analytics and still use the entire site, or change your choice here at any time. Consent and language preferences are stored locally in your browser. Analytics data may be processed by Google outside your country; see Google’s privacy information for details.',
    googlePrivacy: 'Google’s privacy information', analyticsStatus: ['Analytics is currently off.', 'Analytics is currently allowed.']
  }
};
