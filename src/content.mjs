// Copy for both languages. Each language uses one name consistently:
// EN pages say "Chris", PL pages say "Krzysztof". Legal/operator text keeps the full legal name.
export const content = {
  pl: {
    name: 'Krzysztof Pietrowicz',
    title: 'Od prototypu do działającej aplikacji | Krzysztof Pietrowicz',
    description: 'Doprowadzam działające prototypy, MVP, arkusze i narzędzia wewnętrzne do postaci niezawodnej aplikacji: logowanie, płatności, dane, integracje i wdrożenie.',
    skip: 'Przejdź do treści', menu: 'Menu', navLabel: 'Nawigacja główna',
    nav: ['Współpraca', 'Przykład', 'O mnie', 'Kontakt'],
    languageLabel: 'Język strony',
    hero: 'Twój prototyp działa. Zróbmy z niego produkt.',
    lead: 'Zamieniam MVP, aplikacje zbudowane z AI i zespołowe arkusze w oprogramowanie, na którym można polegać.',
    primary: 'Opowiedz mi o swoim prototypie', secondary: 'Zobacz przykład',
    heroMeta: 'Programista, 10+ lat. Revolut, PwC, Applause, projekt ESA w GMV.',
    portraitAlt: 'Krzysztof Pietrowicz',

    situationsTitle: 'Z czym przychodzisz',
    situations: [
      ['Prototyp lub MVP', 'Z Lovable, Cursora albo od freelancera. Nie wiadomo, czy wytrzyma prawdziwych klientów.'],
      ['Arkusz całego zespołu', 'Stał się systemem przez przypadek.'],
      ['Narzędzie, z którego wyrosłeś', 'Każda zmiana jest ryzykowna.']
    ],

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
    mailSubject: 'Mój prototyp / projekt', mailBody: 'Cześć Krzysztof,\n\nCo mam teraz:\n\nKto z tego korzysta:\n\nCo przeszkadza:\n',

    personal: 'Niezależne usługi programistyczne.', back: 'Do góry',
    consentTitle: 'Analityka strony', consentText: 'Czy mogę mierzyć odwiedziny przez Google Analytics? Bez śledzenia reklamowego.',
    accept: 'Zezwól', reject: 'Nie, dziękuję', settings: 'Prywatność i analityka', privacy: 'Szczegóły', close: 'Zamknij',
    privacyTitle: 'Prywatność i analityka',
    privacyText: 'Operatorem strony jest Krzysztof Pietrowicz. Kontakt: krzysztof.pietrowicz@gmail.com. Hosting przetwarza dane techniczne potrzebne do wyświetlenia strony. Jeśli zgodzisz się na analitykę, Google Analytics otrzyma dane o wizytach i interakcjach: przeglądane strony, przybliżony region, informacje o przeglądarce i urządzeniu oraz kliknięcia linków kontaktowych i produktowych. Google przetwarza adres IP, aby określić region. Analityka korzysta z własnych plików cookie o ograniczonym czasie życia. Funkcje reklamowe są wyłączone. Treść e-maili nie jest przesyłana do analityki. Odmowa nie ogranicza korzystania ze strony. Zgodę możesz zmienić w każdej chwili. Wybór języka i decyzja o analityce są zapisywane lokalnie w przeglądarce. Dane analityczne mogą być przetwarzane przez Google poza Twoim krajem; szczegóły znajdziesz w polityce prywatności Google.',
    googlePrivacy: 'Polityka prywatności Google', analyticsStatus: ['Analityka jest wyłączona.', 'Analityka jest włączona.']
  },
  en: {
    name: 'Chris Pietrowicz',
    title: 'From prototype to production software | Chris Pietrowicz',
    description: 'I turn working prototypes, MVPs, spreadsheets and internal tools into software people can rely on: sign-in, payments, data, integrations and deployment.',
    skip: 'Skip to content', menu: 'Menu', navLabel: 'Main navigation',
    nav: ['How it works', 'Example', 'About', 'Contact'],
    languageLabel: 'Website language',
    hero: 'Your prototype works. Let’s make it a product.',
    lead: 'I turn MVPs, AI-built apps and team spreadsheets into software you can rely on.',
    primary: 'Tell me about your prototype', secondary: 'See an example',
    heroMeta: 'Software engineer, 10+ years. Revolut, PwC, Applause, ESA project at GMV.',
    portraitAlt: 'Chris Pietrowicz',

    situationsTitle: 'What you bring',
    situations: [
      ['A prototype or MVP', 'Built in Lovable, Cursor or by a freelancer. Not sure it will survive real customers.'],
      ['A team spreadsheet', 'It became the system by accident.'],
      ['An outgrown internal tool', 'Every change feels risky.']
    ],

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
    mailSubject: 'My prototype / project', mailBody: 'Hi Chris,\n\nWhat I have now:\n\nWho uses it:\n\nWhat is getting in the way:\n',

    personal: 'Independent software services.', back: 'Back to top',
    consentTitle: 'Website analytics', consentText: 'May I measure visits with Google Analytics? No advertising tracking.',
    accept: 'Allow', reject: 'No thanks', settings: 'Privacy & analytics', privacy: 'Details', close: 'Close',
    privacyTitle: 'Privacy & analytics',
    privacyText: 'This website is operated by Krzysztof (Chris) Pietrowicz. Contact: krzysztof.pietrowicz@gmail.com. Hosting processes the technical request data needed to serve the website. If you allow analytics, Google Analytics receives visit and interaction data, such as pages viewed, approximate region, browser/device information and clicks on contact or product links. Google processes IP addresses to derive regional data. Analytics uses first-party cookies with a limited lifetime. No advertising features are enabled. Email contents are never sent to Analytics. You can refuse analytics and still use the entire site, or change your choice here at any time. Consent and language preferences are stored locally in your browser. Analytics data may be processed by Google outside your country; see Google’s privacy information for details.',
    googlePrivacy: 'Google’s privacy information', analyticsStatus: ['Analytics is currently off.', 'Analytics is currently allowed.']
  }
};
