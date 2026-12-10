// Copy for both languages. Each language uses one name consistently:
// EN pages say "Chris", PL pages say "Krzysztof". Legal/operator text keeps the full legal name.
export const content = {
  pl: {
    name: 'Krzysztof Pietrowicz',
    title: 'Wdrożenie AI i aplikacje dla firm | Krzysztof Pietrowicz, Warszawa',
    description: 'Wdrażam AI w firmach i tworzę aplikacje na zamówienie: automatyzacja dokumentów, narzędzia wewnętrzne, MVP i systemy fintech. Programista z 10+ latami doświadczenia (Revolut, PwC).',
    skip: 'Przejdź do treści', menu: 'Menu', navLabel: 'Nawigacja główna',
    nav: ['Usługi', 'Przykład', 'O mnie', 'Kontakt'],
    languageLabel: 'Język strony',
    hero: 'Wdrażam AI i buduję aplikacje dla firm.',
    lead: 'Automatyzacja pracy z dokumentami, narzędzia wewnętrzne zamiast Excela i prototypy doprowadzone do produkcji.',
    primary: 'Opowiedz o swoim projekcie', secondary: 'Zobacz usługi',
    heroMeta: 'Programista, 10+ lat. Fintech: Revolut, PwC. Warszawa, zdalnie w całej Polsce i Europie.',
    portraitAlt: 'Krzysztof Pietrowicz',

    servicesTitle: 'W czym pomagam',
    services: {
      ai: ['Wdrożenie AI w firmie', 'Odczyt dokumentów, automatyzacja i asystenci AI podłączeni do Twoich systemów.'],
      apps: ['Aplikacje dla firm', 'Narzędzia wewnętrzne zamiast Excela, panele klienta i MVP gotowe na produkcję.'],
      fintech: ['Oprogramowanie dla fintechów', 'Płatności, rozliczenia i integracje. Doświadczenie z Revolut i PwC.']
    },
    more: 'Więcej', homeLabel: 'Strona główna', servicesNav: 'Usługi',
    itemsTitle: 'Co konkretnie robię', whyTitle: 'Dlaczego ze mną', faqTitle: 'Najczęstsze pytania', alsoTitle: 'Inne usługi',

    processTitle: 'Jak pracujemy',
    process: [
      ['Przegląd', 'ok. 1 tydzień', 'Plan na piśmie: co zostawić, co poprawić, co wdrożyć najpierw.'],
      ['Pierwsza wersja', '2–6 tygodni', 'Najważniejsze najpierw. Działająca wersja co tydzień.'],
      ['Wdrożenie', 'dalej, jeśli chcesz', 'Kod w Twoim repozytorium. Rozwijam dalej albo przekazuję zespołowi.']
    ],
    processNote: 'Przegląd ma stałą cenę. Budowę wyceniam per wersja.',

    caseLabel: 'Przykład',
    caseTitle: 'Reviews Coach: od pomysłu do płatnych subskrypcji',
    caseText: [
      'Mój własny produkt: rozszerzenie Chrome, które przygotowuje odpowiedzi na opinie w Google Maps. Zbudowałem całość sam.'
    ],
    caseFacts: [
      ['Logowanie', 'Google OAuth'],
      ['Płatności', 'Trial i plan Pro'],
      ['AI', 'Klucze tylko na backendzie']
    ],
    caseLink: 'Zobacz reviewscoach.com',

    aboutTitle: 'O mnie',
    about: [
      'Programista z ponad 10-letnim doświadczeniem w fintechu, platformach B2B i oprogramowaniu naukowym.',
      'Pracujesz bezpośrednio ze mną: ustalam zakres, piszę kod i wdrażam. Bez pośredników.'
    ],
    aboutLink: 'Profil na LinkedIn',

    contactTitle: 'Napisz, co masz',
    contactText: 'Kilka zdań wystarczy. Odpiszę, czy mogę pomóc i od czego bym zaczął.',
    bookingCta: 'Umów 20 minut rozmowy', emailCta: 'Napisz e-mail', copyCta: 'Kopiuj adres', copied: 'Skopiowano',
    mailSubject: 'Mój projekt', mailBody: 'Cześć Krzysztof,\n\nCo mam teraz:\n\nKto z tego korzysta:\n\nCo przeszkadza:\n',

    personal: 'Niezależne usługi programistyczne.', back: 'Do góry',
    consentTitle: 'Analityka strony', consentText: 'Czy mogę mierzyć odwiedziny przez Google Analytics? Bez śledzenia reklamowego.',
    accept: 'Zezwól', reject: 'Nie, dziękuję', settings: 'Prywatność i analityka', privacy: 'Szczegóły', close: 'Zamknij',
    privacyTitle: 'Prywatność i analityka',
    privacyText: 'Operatorem strony jest Krzysztof Pietrowicz. Kontakt: krzysztof.pietrowicz@gmail.com. Hosting przetwarza dane techniczne potrzebne do wyświetlenia strony. Jeśli zgodzisz się na analitykę, Google Analytics otrzyma dane o wizytach i interakcjach: przeglądane strony, przybliżony region, informacje o przeglądarce i urządzeniu oraz kliknięcia linków kontaktowych i produktowych. Google przetwarza adres IP, aby określić region. Analityka korzysta z własnych plików cookie o ograniczonym czasie życia. Funkcje reklamowe są wyłączone. Treść e-maili nie jest przesyłana do analityki. Odmowa nie ogranicza korzystania ze strony. Zgodę możesz zmienić w każdej chwili. Wybór języka i decyzja o analityce są zapisywane lokalnie w przeglądarce. Dane analityczne mogą być przetwarzane przez Google poza Twoim krajem; szczegóły znajdziesz w polityce prywatności Google.',
    googlePrivacy: 'Polityka prywatności Google', analyticsStatus: ['Analityka jest wyłączona.', 'Analityka jest włączona.']
  },
  en: {
    name: 'Chris Pietrowicz',
    title: 'AI implementation & custom software for businesses | Chris Pietrowicz',
    description: 'I implement AI in companies and build custom business software: document automation, internal tools, MVPs and fintech systems. Software engineer with 10+ years (Revolut, PwC).',
    skip: 'Skip to content', menu: 'Menu', navLabel: 'Main navigation',
    nav: ['Services', 'Example', 'About', 'Contact'],
    languageLabel: 'Website language',
    hero: 'I implement AI and build software for businesses.',
    lead: 'Document automation, internal tools that replace spreadsheets, and prototypes taken to production.',
    primary: 'Tell me about your project', secondary: 'See services',
    heroMeta: 'Software engineer, 10+ years. Fintech: Revolut, PwC. Based in Warsaw, working remotely across Europe.',
    portraitAlt: 'Chris Pietrowicz',

    servicesTitle: 'What I help with',
    services: {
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

    caseLabel: 'Example',
    caseTitle: 'Reviews Coach: from idea to paid subscriptions',
    caseText: [
      'My own product: a Chrome extension that drafts replies to Google Maps reviews. I built all of it myself.'
    ],
    caseFacts: [
      ['Sign-in', 'Google OAuth'],
      ['Payments', 'Free trial and Pro plan'],
      ['AI', 'Keys on the backend only']
    ],
    caseLink: 'Visit reviewscoach.com',

    aboutTitle: 'About me',
    about: [
      'Software engineer with 10+ years in fintech, B2B platforms and scientific software.',
      'You work with me directly: I scope, write the code and deploy. No handoffs.'
    ],
    aboutLink: 'LinkedIn profile',

    contactTitle: 'Tell me what you have',
    contactText: 'A few sentences are enough. I’ll reply with whether I can help and where I’d start.',
    bookingCta: 'Book a 20-minute call', emailCta: 'Email me', copyCta: 'Copy address', copied: 'Copied',
    mailSubject: 'My project', mailBody: 'Hi Chris,\n\nWhat I have now:\n\nWho uses it:\n\nWhat is getting in the way:\n',

    personal: 'Independent software services.', back: 'Back to top',
    consentTitle: 'Website analytics', consentText: 'May I measure visits with Google Analytics? No advertising tracking.',
    accept: 'Allow', reject: 'No thanks', settings: 'Privacy & analytics', privacy: 'Details', close: 'Close',
    privacyTitle: 'Privacy & analytics',
    privacyText: 'This website is operated by Krzysztof (Chris) Pietrowicz. Contact: krzysztof.pietrowicz@gmail.com. Hosting processes the technical request data needed to serve the website. If you allow analytics, Google Analytics receives visit and interaction data, such as pages viewed, approximate region, browser/device information and clicks on contact or product links. Google processes IP addresses to derive regional data. Analytics uses first-party cookies with a limited lifetime. No advertising features are enabled. Email contents are never sent to Analytics. You can refuse analytics and still use the entire site, or change your choice here at any time. Consent and language preferences are stored locally in your browser. Analytics data may be processed by Google outside your country; see Google’s privacy information for details.',
    googlePrivacy: 'Google’s privacy information', analyticsStatus: ['Analytics is currently off.', 'Analytics is currently allowed.']
  }
};
