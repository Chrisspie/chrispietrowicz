// Service landing pages. One page per search intent, in both languages.
// slug: URL path under /pl/ or /en/. title/description: what Google shows.
// h1 and the first sentence carry the phrase people type; the rest stays short and concrete.
export const pages = {
  agency: {
    pl: {
      slug: 'jak-zalozyc-agencje-ai',
      title: 'Jak założyć agencję AI ze wspólnikiem technicznym | Krzysztof Pietrowicz',
      description: 'Znasz branżę i chcesz otworzyć agencję AI? Jako wspólnik techniczny i CTO zbuduję z Tobą firmę, w której agenci AI pomagają realizować zlecenia.',
      serviceType: 'Wspólnik techniczny i CTO dla agencji AI',
      h1: 'Jak założyć agencję AI w swojej branży?',
      lead: 'Ty wiesz, za co klienci są gotowi zapłacić i jak wygląda dobrze wykonana praca. Jako Twój wspólnik techniczny i CTO zbuduję zespół agentów AI, który pomoże nam realizować zlecenia. Zacznijmy od jednego przykładu.',
      itemsTitle: 'Załóżmy, że znasz rynek nieruchomości',
      items: [
        'Chcesz sprzedawać biurom nieruchomości pakiety ogłoszeń. Pośrednik przesyła plan mieszkania, zdjęcia i nagranie z oględzin.',
        'Pokazujesz mi, co sprawdzasz przed publikacją. Buduję pierwszego agenta AI, który zbiera fakty z materiałów i wskazuje, o co trzeba dopytać.',
        'Na planie widnieje 48 m², a w nagraniu pada 52 m². Agent pokazuje Ci oba źródła i czeka, aż potwierdzisz metraż z pośrednikiem.',
        'Kolejny agent przygotowuje z potwierdzonych danych opisy na różne portale. Ty oceniasz teksty i zatwierdzasz je przed wysyłką.',
        'Liczymy czas na uzgodnienia i poprawki oraz koszt pracy agentów. Na tej podstawie wyceniasz pakiet i pokazujesz pierwszy przykład potencjalnemu klientowi.',
        'Gdy biura zaczną zamawiać kolejne pakiety, mogę połączyć agentów z ich systemami, żeby pośrednicy od razu widzieli gotowe ogłoszenia.'
      ],
      why: [
        'Sam projektuję oprogramowanie, piszę kod i sprawdzam z Tobą, jak agenci radzą sobie z prawdziwymi zleceniami.',
        'W moim produkcie Reviews Coach AI przygotowuje odpowiedzi na opinie w Google. Właściciel firmy decyduje, które opublikować.',
        'W SolveIT zbudowałem silnik kalkulacji cen dla dystrybutorów części samochodowych. Przeliczał ceny setek tysięcy produktów w kilka sekund.'
      ],
      faq: [
        ['Co potrafi zrobić pierwszy pracownik AI?', 'To program, któremu powierzamy konkretne zadanie. Może na przykład przeczytać zapytanie klienta, sprawdzić dostępność produktów i przygotować ofertę do Twojej akceptacji. Ty ustalasz zasady, a ja buduję agenta i łączę go z narzędziami firmy.'],
        ['Jak zachowam kontrolę nad pracą agentów AI?', 'Ustalamy, jakie dane każdy agent może zobaczyć, co może zrobić sam i kiedy musi poprosić Cię o decyzję. Możemy na przykład pozwolić mu przygotować wycenę, a wysyłkę do klienta uzależnić od Twojej zgody.'],
        ['Na jakich zasadach możemy zostać wspólnikami?', 'Ty odpowiadasz za ofertę, sprzedaż i relacje z klientami. Ja jako CTO odpowiadam za technologię i sam piszę kod. Na początek proponuję wspólną próbę na jednym zadaniu. Przed decyzją o spółce ustalamy zakres odpowiedzialności, czas pracy i warunki finansowe.'],
        ['Czy mogę zacząć bez doświadczenia w IT i bez klientów?', 'Tak. Opowiedz mi o problemie, który znasz ze swojej branży, i o tym, kto za jego rozwiązanie mógłby zapłacić. Razem przygotujemy przykład, który pokażesz potencjalnym klientom. Ja zajmę się technologią.'],
        ['Ilu agentów AI potrzeba do uruchomienia agencji?', 'Na początek często wystarczy jeden. Jeśli sprawdzenie danych zajmuje najwięcej czasu, zaczniemy właśnie od tego. Po kilku zleceniach zobaczymy, czy opłaca się zbudować kolejnego agenta.'],
        ['Czy możemy wykorzystać AI w agencji, którą już prowadzę?', 'Tak. Wybierzmy zakończone zlecenie. Porównamy pracę agenta z tym, co trafiło do klienta, uwzględniając czas na poprawki i koszt przygotowania materiałów.']
      ]
    },
    en: {
      slug: 'how-to-start-an-ai-agency',
      title: 'How to start an AI agency with a technical co-founder | Chris Pietrowicz',
      description: 'Start an AI agency in an industry you know. As your technical co-founder and CTO, I’ll build the team of AI agents that helps you deliver client work.',
      serviceType: 'Technical co-founder and CTO for AI agencies',
      h1: 'How do you start an AI agency in your industry?',
      lead: 'You know what clients will pay for and what good work looks like. As your technical co-founder and CTO, I’ll build a team of AI agents to help us deliver that service. Let’s start with one client brief.',
      itemsTitle: 'Suppose you know real estate',
      items: [
        'You want to sell listing packages to estate agencies. A broker sends you a floor plan, photos and a voice note from a viewing.',
        'You show me what you check before publishing a listing. I build our first AI agent to gather the facts from those materials and flag questions for the broker.',
        'The floor plan says 48 m², but the voice note says 52 m². The agent shows you both sources and waits for you to confirm the figure with the broker.',
        'A second agent uses the confirmed details to draft listings for different property websites. You review the copy and approve it before it goes out.',
        'We track the time spent on questions and edits, plus the cost of running the agents. You can now price a package and show a potential client a finished example.',
        'Once agencies start placing repeat orders, I can connect the agents to their systems so brokers can access finished listings directly.'
      ],
      why: [
        'I design the software, write the code and work with you to test how the agents handle real client briefs.',
        'I built Reviews Coach, which uses AI to draft replies to Google reviews. The business owner decides which replies to publish.',
        'At SolveIT, I built a pricing engine for automotive parts distributors. It recalculated prices for hundreds of thousands of products in seconds.'
      ],
      faq: [
        ['What is an AI employee?', 'It’s a software agent with a specific job. For example, it can read a customer enquiry, check stock and draft a quote for your approval. You set the rules. I build the agent and connect it to your business tools.'],
        ['How do I stay in control of my AI agents?', 'We decide what data each agent can access, what it can do on its own and when it needs your approval. For example, it could prepare a quote and wait for you to approve it before sending it to the customer.'],
        ['How would we work together as co-founders?', 'You lead on the offer, sales and client relationships. As CTO, I take responsibility for the technology and write the code myself. I suggest we try working together on one task first. Before we start a company, we agree on responsibilities, time commitments and financial terms.'],
        ['Can I start without a technical background or existing clients?', 'Yes. Tell me about a problem you know from your industry and who might pay to solve it. We’ll put together a sample you can show prospective clients. I’ll handle the technology.'],
        ['How many AI agents do I need to start an agency?', 'One is often enough to start. If checking facts takes the most time, that’s where we’ll begin. After a few jobs, we can see whether building another agent is worth the cost.'],
        ['Can we use AI in an agency I already run?', 'Yes. We’ll take a completed job and compare the agent’s work with what you delivered to the client, including the time spent on edits and the cost of producing the work.']
      ]
    }
  },

  ai: {
    pl: {
      slug: 'wdrozenie-ai',
      title: 'Wdrożenie AI w firmie – od pierwszego agenta do zespołu | Krzysztof Pietrowicz',
      description: 'Wdrażam agentów AI w firmach. Łączę pocztę, dokumenty i systemy sprzedaży, żeby agent mógł przygotować ofertę, a Ty zdecydować o jej wysłaniu.',
      serviceType: 'Wdrażanie agentów AI i automatyzacja procesów w firmie',
      h1: 'Wdrożenie AI w firmie',
      lead: 'Klient przesyła listę produktów w załączniku i prosi o wycenę. Ile czasu zajmuje Ci znalezienie właściwych pozycji w katalogu? Pokaż mi kilka takich zapytań. Zbuduję agenta AI, który przygotuje ofertę do Twojej akceptacji.',
      items: [
        'Łączę agenta ze skrzynką, na którą trafiają zapytania. Agent odczytuje nazwy, ilości i numery produktów z wiadomości, arkuszy i plików PDF.',
        'Podłączam katalog i magazyn. Gdy opis pasuje do kilku wariantów produktu, agent przygotowuje pytanie do klienta.',
        'Ceny i rabaty pobieram z Twojego systemu sprzedaży. Agent układa z tych danych projekt oferty.',
        'W jednym widoku pokazuję Ci treść odpowiedzi, źródła cen i pozycje, które wymagają sprawdzenia.',
        'Zapisuję zaakceptowane oferty w systemie obsługi klientów. Kolejny agent może pilnować terminów i przypominać o kontakcie.',
        'Na wcześniejszych zapytaniach mierzymy czas obsługi, liczbę błędów i koszt przygotowania jednej oferty.'
      ],
      why: [
        'W Revolut pracowałem nad automatyzacją procesów bankowych i wykorzystaniem AI w analizie transakcji.',
        'W Reviews Coach połączyłem przygotowywanie odpowiedzi przez AI z akceptacją treści przez właściciela firmy.',
        'Wspólnie ustalamy, po czym poznamy, że wdrożenie się opłaca. Sam buduję integracje i poprawiam błędy, które znajdziemy w trakcie prób.'
      ],
      faq: [
        ['Od czego zacząć wdrażanie AI w firmie?', 'Wybierz zadanie, które powtarza się co tydzień i którego wynik potrafisz ocenić. Przygotuj kilka przykładów, w tym przynajmniej jeden, z którym nawet doświadczony pracownik miałby kłopot.'],
        ['Ile kosztuje wdrożenie AI w małej firmie?', 'Zaczynam od przeglądu w stałej cenie. Potem wyceniam budowę pierwszego agenta i połączenie go z Twoimi narzędziami. Osobno szacujemy miesięczny koszt pracy agenta przy spodziewanej liczbie zleceń.'],
        ['Do jakich danych agent będzie miał dostęp?', 'Ustalamy to przed wdrożeniem. Agent do wycen może mieć wgląd w aktualny cennik i stan magazynu. Osobno określamy, które dane może przetwarzać zewnętrzny dostawca AI.'],
        ['Co się stanie, jeśli agent źle odczyta dokument?', 'Wprowadzam reguły sprawdzające dane. Jeśli suma pozycji różni się od kwoty na fakturze, dokument trafia do weryfikacji. Wykryte błędy dodaję do testów kolejnych wersji.'],
        ['Czy możemy zacząć od jednego wdrożenia i później rozwinąć firmę razem?', 'Tak. Pierwsze wdrożenie pozwala nam sprawdzić, jak pracujemy razem. Jeśli chcesz oprzeć na tej technologii nową firmę, możemy porozmawiać o mojej roli jako wspólnika technicznego i CTO.']
      ]
    },
    en: {
      slug: 'ai-implementation',
      title: 'AI implementation for businesses – from one agent to a team | Chris Pietrowicz',
      description: 'I build AI agents for businesses and connect them to email, documents and sales systems. An agent drafts the quote and you decide when to send it.',
      serviceType: 'AI agent implementation and business process automation',
      h1: 'AI implementation for your business',
      lead: 'A customer emails a product list and asks for a quote. How long do you spend looking up the right items in your catalogue? Show me a few of those enquiries. I’ll build an AI agent that drafts a quote for your approval.',
      items: [
        'I connect the agent to your sales inbox. It reads product names, quantities and item codes from emails, spreadsheets and PDFs.',
        'I connect your catalogue and stock records. When a description matches several products, the agent drafts a question for the customer.',
        'I pull prices and discounts from your sales system. The agent uses them to draft the quote.',
        'I put the draft email, sources for each price and items that need checking on one screen.',
        'I save approved quotes in your customer records. A second agent can track deadlines and remind you to follow up.',
        'We use past enquiries to measure turnaround time, errors and the cost of preparing each quote.'
      ],
      why: [
        'At Revolut, I worked on banking automation and AI tools for analysing transactions.',
        'I built Reviews Coach so AI could draft responses to reviews and business owners could approve the wording.',
        'We agree on how to tell whether the investment pays off. I connect the tools and fix the issues we uncover during testing.'
      ],
      faq: [
        ['Where should I start with AI in my business?', 'Pick a task you do every week. Show me what a good result looks like and bring a few examples, including one an experienced employee would find tricky.'],
        ['How much does AI implementation cost for a small business?', 'I start with a fixed-price review. Then I quote the work to build the first agent and connect it to your tools. We estimate monthly running costs separately based on the number of jobs you expect.'],
        ['What data can the agent access?', 'We decide before launch. A quoting agent might need access to current prices and stock levels. We also decide which data an external AI provider may process.'],
        ['What if an agent misreads a document?', 'I build in checks. If the line items don’t add up to the invoice total, the document goes to a person for review. I add the errors we find to the tests for future releases.'],
        ['Can we start with a single project and build a company together later?', 'Yes. The first project gives us a chance to see how we work together. If you want to build a new business around the technology, we can discuss my role as technical co-founder and CTO.']
      ]
    }
  },

  apps: {
    pl: {
      slug: 'aplikacje-dla-firm',
      title: 'Aplikacje dla firm na zamówienie – panele klienta i AI | Krzysztof Pietrowicz',
      description: 'Tworzę aplikacje dla firm, od pierwszej wersji produktu po panel klienta. Łączę agentów AI z płatnościami, dokumentami i narzędziami Twojego zespołu.',
      serviceType: 'Tworzenie aplikacji biznesowych na zamówienie',
      h1: 'Aplikacje dla firm na zamówienie',
      lead: 'Wyobraź sobie firmę, która przygotowuje karty produktów dla sklepów internetowych. Klient przesyła katalog, agenci AI opracowują opisy, a Ty zatwierdzasz efekt. Buduję aplikację, w której każdy widzi, na jakim etapie jest zlecenie.',
      items: [
        'Tworzę panel, w którym klient przesyła pliki, sprawdza postępy i zgłasza poprawki.',
        'Łączę agentów AI z katalogiem dostawcy i sklepem. Jeden porządkuje parametry, drugi przygotowuje opisy produktów.',
        'Projektuję widok do sprawdzania wyników. Obok każdej karty możesz zobaczyć dane źródłowe i historię zmian.',
        'Przenoszę reguły wyceny z arkuszy do aplikacji i podłączam płatności oraz księgowość.',
        'Dopracowuję istniejące prototypy, także te zbudowane w Lovable, Bolt lub Cursorze.',
        'Uruchamiam aplikację, konfiguruję dostęp do danych, kopie zapasowe i powiadomienia o błędach.'
      ],
      why: [
        'W SolveIT zbudowałem silnik kalkulacji cen dla dystrybutorów części samochodowych. Pozwalał przeliczyć ceny setek tysięcy produktów w kilka sekund.',
        'W Reviews Coach połączyłem rozszerzenie do przeglądarki, panel użytkownika, AI i płatne subskrypcje.',
        'Sam piszę kod i pokazuję Ci działającą wersję co tydzień. Możesz ją sprawdzić na swoich przykładach.'
      ],
      faq: [
        ['Czy na początek potrzebuję całej aplikacji?', 'Czasem wystarczy prosty formularz i ekran do zatwierdzania wyników pracy agenta. Wybierzemy najmniejszy zakres, który pozwoli Ci obsłużyć pierwszego klienta od początku do końca.'],
        ['Ile kosztuje aplikacja dla firmy?', 'Po przeglądzie w stałej cenie wyceniam pierwszą wersję. Na koszt wpływają głównie liczba systemów do połączenia, rodzaje kont użytkowników i zakres pracy agentów AI. Kolejne wersje wyceniam osobno.'],
        ['Ile trwa zbudowanie pierwszej wersji?', 'Zwykle od 2 do 6 tygodni. Dokładny termin ustalamy po sprawdzeniu, z jakimi narzędziami aplikacja ma współpracować.'],
        ['Czy przejmiesz aplikację po innym wykonawcy?', 'Tak. Sprawdzę kod i sposób wdrożenia. Dostaniesz plan, co możemy wykorzystać, co wymaga poprawy i od czego warto zacząć.'],
        ['Kto będzie miał dostęp do kodu?', 'Przy realizacji projektu na zamówienie kod i dokumentacja trafiają do Twojego repozytorium. Mogę dalej rozwijać aplikację albo przekazać ją Twojemu zespołowi.']
      ]
    },
    en: {
      slug: 'custom-software-development',
      title: 'Custom software development – customer portals and AI agents | Chris Pietrowicz',
      description: 'I build custom business software, from a first working product to a customer portal. I connect AI agents to payments, documents and the tools your team uses.',
      serviceType: 'Custom business software development',
      h1: 'Custom software for your business',
      lead: 'Imagine running a service that creates product pages for online shops. Your client uploads a catalogue, AI agents prepare the listings and you approve the result. I build the application that lets everyone follow the job from start to finish.',
      items: [
        'I build a portal where clients can upload files, check progress and request changes.',
        'I connect AI agents to the supplier’s catalogue and the shop. One organises the specifications and another writes product descriptions.',
        'I design a review screen that shows each listing alongside the source data and a history of changes.',
        'I move pricing rules from spreadsheets into the application and connect payments and accounting software.',
        'I turn existing prototypes into working products, including those built in Lovable, Bolt or Cursor.',
        'I launch the application and set up access controls, backups and error alerts.'
      ],
      why: [
        'At SolveIT, I built a pricing engine for automotive parts distributors. It recalculated prices for hundreds of thousands of products in seconds.',
        'For Reviews Coach, I connected a browser extension, a user dashboard, AI and paid subscriptions.',
        'I write the code myself and show you a working version every week so you can test it with your own examples.'
      ],
      faq: [
        ['Do I need a full application to get started?', 'A simple form and a screen to approve the agent’s work may be enough. We’ll pick the smallest set of features that lets you serve your first customer from start to finish.'],
        ['How much does custom business software cost?', 'After a fixed-price review, I quote the first release. The main cost factors are the systems to connect, the types of user accounts and the tasks AI agents will handle. I price each subsequent release separately.'],
        ['How long does it take to build the first version?', 'Usually two to six weeks. We agree on a timeline once we’ve checked which tools the application needs to work with.'],
        ['Can you take over an application built by another developer?', 'Yes. I’ll review the code and deployment setup. You’ll get a plan covering what we can use, what needs fixing and where to start.'],
        ['Who gets access to the code?', 'For custom software projects, I put the code and documentation in your repository. I can keep developing the application or hand it over to your team.']
      ]
    }
  },

  fintech: {
    pl: {
      slug: 'programista-fintech',
      title: 'Programista fintech – płatności, rozliczenia i agenci AI | Krzysztof Pietrowicz',
      description: 'Buduję systemy płatności i rozliczeń oraz agentów AI do analizy rozbieżności. Mam ponad 10 lat doświadczenia w tworzeniu oprogramowania, m.in. w Revolut i PwC.',
      serviceType: 'Tworzenie oprogramowania dla fintechów',
      h1: 'Programista z doświadczeniem w fintechu',
      lead: 'Operator płatności przelał sklepowi mniej, niż wynika z zamówień. Buduję system, który porównuje transakcje, zwroty i prowizje. Agent AI zbiera dokumenty dotyczące różnicy i przygotowuje wyjaśnienie do sprawdzenia przez Twój zespół.',
      items: [
        'Łączę aplikacje z bankami, operatorami płatności i systemami księgowymi.',
        'Tworzę mechanizmy księgowania transakcji i uzgadniania sald z raportami dostawców.',
        'Buduję agentów AI, którzy wyszukują dokumenty i wskazują źródła każdej kwoty w zestawieniu.',
        'Oddzielam uprawnienia do analizy danych od uprawnień do zatwierdzania korekt i zlecania przelewów.',
        'Rejestruję przebieg operacji, żeby można było odtworzyć obliczenia i sprawdzić, kto zatwierdził zmianę.',
        'Przygotowuję pierwszą wersję produktu i pomagam uporządkować istniejące systemy przed audytem.'
      ],
      why: [
        'W Revolut pracowałem nad automatyzacją procesów bankowych, integracjami regulacyjnymi i wykorzystaniem AI w analizie transakcji.',
        'W PwC rozwijałem systemy oceny ryzyka z regułami wykrywania podejrzanych transakcji.',
        'W ITMAGINATION łączyłem aplikacje bankowe z systemami płatności kartowych i wymiany walut.'
      ],
      faq: [
        ['Czy możemy zbudować firmę oferującą rozliczenia dla sklepów?', 'Możemy zacząć od jednego operatora płatności i przykładowego raportu. Ty pokazujesz, jakie różnice trzeba wyjaśnić klientowi. Ja buduję mechanizm porównywania transakcji i agenta, który pomoże zebrać potrzebne informacje.'],
        ['Kto decyduje o korektach finansowych?', 'W takim systemie kwoty oblicza program według ustalonych reguł. Agent AI może zaproponować wyjaśnienie różnicy, a upoważniona osoba sprawdza dowody i zatwierdza ewentualną korektę.'],
        ['Jakich technologii używasz?', 'Pracuję głównie w Javie i Spring Boot, a do tworzenia interfejsów używam TypeScriptu i Reacta. Dane najczęściej przechowuję w PostgreSQL.'],
        ['Czy pracujesz zdalnie w modelu B2B?', 'Tak. Pracuję z Warszawy z zespołami w Polsce i Europie. Mogę zrealizować konkretny projekt lub dołączyć na dłużej w ramach kontraktu B2B.']
      ]
    },
    en: {
      slug: 'fintech-software-engineer',
      title: 'Fintech software engineer – payments, reconciliation and AI | Chris Pietrowicz',
      description: 'I build payment and reconciliation systems and AI agents that help investigate discrepancies. I have over a decade of software experience, including Revolut and PwC.',
      serviceType: 'Fintech software development',
      h1: 'Fintech software engineer',
      lead: 'A payment provider pays a retailer less than the order total. I build software that reconciles transactions, refunds and fees. An AI agent gathers the supporting records and drafts an explanation for your team to review.',
      items: [
        'I connect applications to banks, payment providers and accounting systems.',
        'I build transaction ledgers and reconcile balances against provider reports.',
        'I build AI agents that find supporting records and show where each figure in a report came from.',
        'I set separate permissions for analysing data, approving adjustments and initiating transfers.',
        'I record each step so your team can reproduce the calculations and see who approved a change.',
        'I build first releases and help teams prepare existing systems for audits.'
      ],
      why: [
        'At Revolut, I worked on banking automation, regulatory integrations and AI tools for analysing transactions.',
        'At PwC, I developed risk assessment systems with rules for detecting suspicious transactions.',
        'At ITMAGINATION, I connected banking applications to card payment and currency exchange systems.'
      ],
      faq: [
        ['Could we build a business that reconciles payments for retailers?', 'We can start with one payment provider and a sample report. You show me which discrepancies need explaining to a client. I build the software that matches transactions and an agent to help gather the evidence.'],
        ['Who decides whether to make a financial adjustment?', 'In this setup, software calculates amounts using agreed rules. An AI agent can suggest an explanation for a discrepancy. An authorised person checks the evidence and approves any adjustment.'],
        ['Which technologies do you use?', 'I mainly use Java and Spring Boot, with TypeScript and React for user interfaces. I usually store data in PostgreSQL.'],
        ['Do you work remotely as a contractor?', 'Yes. I’m based in Warsaw and work with teams across Europe and the UK. I can take on a specific project or join your team on a longer contract.']
      ]
    }
  }
};
