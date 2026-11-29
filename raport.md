# Projekt 1 – Landing page z AI i analityką

**Projekt:** Gru-Gru Ekspres – niespodzianka dostarczana gołębiem (usługa fikcyjna, projekt edukacyjny)
**Zespół:** [Nazwisko 1], [Nazwisko 2]
**Adres LP:** [uzupełnić po publikacji – HTTPS]
**Daty testów:** [uzupełnić]

---

## Spotkanie 1 – Projektowanie LP z AI

### 1. Ocena przykładowej strony

**Strona:** Uber „Dostawa” – https://www.uber.com/pl/pl/blog/dostawa/ (stan na 14.11.2026)
Wybór: usługa lokalnej dostawy drobnych rzeczy w obrębie miasta – najbliższa mechanice naszej oferty.

| Pytanie | Odpowiedź |
|---|---|
| 1. Dla kogo i w jakiej sytuacji? | Dla osoby, która *teraz* musi przekazać drobną rzecz w tym samym mieście: zapomniane klucze, pilne dokumenty, sweter dla znajomego, rzecz kupiona z ogłoszenia. Sytuacja: pośpiech, brak czasu na pakowanie i kuriera. |
| 2. Co użytkownik ma zyskać? | Szybkie przekazanie przedmiotu „w kilkadziesiąt minut” bez pakowania w karton i czekania na kuriera; śledzenie trasy na żywo, SMS z linkiem dla odbiorcy. |
| 3. Jaką jedną czynność ma wykonać? | Otworzyć aplikację Uber i wybrać „Dostawa” (podać adres odbioru i dane odbiorcy). Na stronie nie ma jednak wyraźnego przycisku – czynność jest opisana w krokach, a nie wywołana CTA. |
| 4. Co pomaga, a co pozostaje niejasne? | **Pomaga:** 4 ponumerowane kroki „jak to działa”, konkretne przykłady użycia, jasne limity (do 15 kg, do 500 zł, mieści się w bagażniku), lista zakazanych przedmiotów, FAQ. **Niejasne:** brak ceny, brak deklarowanego czasu dostawy, brak przycisku CTA, niespójna nazwa usługi („Dostawa” vs „Paczka”/„Uber Paczka”), Uber nie odpowiada za utratę lub uszkodzenie – informacja schowana w FAQ. |

**Inspiracja:** sekcja „jak to działa” zbudowana z kroków **i** konkretnych sytuacji użycia („zapomniane klucze”). Nasz odbiorca też musi szybko zobaczyć siebie w konkretnej sytuacji (urodziny, rocznica), zanim uwierzy w nietypową usługę – kroki odpowiadają na pytanie „jak to działa?”, a przykłady na „czy to dla mnie?”.

**Co byśmy zmienili:** brak jednoznacznego CTA i brak informacji o cenie/czasie. Osoba, która ma problem *teraz*, chce od razu wiedzieć „ile to kosztuje i czy zdąży” oraz mieć jeden przycisk do działania. U nas: wyraźne CTA powtórzone w kilku sekcjach i przynajmniej orientacyjna cena „od”.

---

### 2. Brief (wersja 1 – przed krytyką AI)

| Element | Nasza decyzja |
|---|---|
| Nazwa projektu i oferta | **Gru-Gru Ekspres** – krótka wiadomość (liścik, kartka) dostarczona bliskiej osobie w tym samym mieście przez gołębia pocztowego jako niespodzianka. |
| Odbiorca w konkretnej sytuacji | Osoba, która za kilka dni ma urodziny lub rocznicę kogoś bliskiego mieszkającego w tym samym mieście, chce zrobić coś bardziej osobistego niż wiadomość na Messengerze i przegląda Instagram w poszukiwaniu pomysłu na niespodziankę. |
| Problem lub potrzeba odbiorcy | Życzenia i wyznania giną w potoku powiadomień; chce gestu, który zostanie zapamiętany, ale nie ma pomysłu ani czasu na zorganizowanie niespodzianki. |
| Skąd odbiorca trafia na LP | Reklama na Instagramie / Facebooku (Meta). |
| Obietnica z reklamy | „Wiadomość, której nie da się przewinąć.” |
| Główna korzyść i wyróżnik | Chwila, o której odbiorca będzie opowiadał – wiadomość dostarczona fizycznie przez gołębia zamiast kolejnego powiadomienia. |
| Najważniejsza obiekcja | „Czy to nie krzywdzi ptaka?” |
| Główne CTA i rezultat | Zgłoszenie niespodzianki przez formularz (robocze CTA: „Zaplanuj niespodziankę” – do wyboru w kroku 4). Rezultat: komunikat potwierdzenia; w prawdziwej usłudze kontakt w celu ustalenia terminu. |
| Sukces formularza | Każde wysłanie formularza, które przeszło walidację i wyświetliło komunikat sukcesu (= zdarzenie `generate_lead`). Wysłanie z błędami nie jest sukcesem. |

---

### 3. Krytyka briefu przez AI

**Polecenie:**
> Przeanalizuj poniższy brief LP. Wskaż niespójności, nieudowodnione obietnice i maksymalnie pięć brakujących informacji. Oddziel fakty z briefu od własnych założeń. Nie twórz jeszcze treści strony ani kodu. Brief: [brief v1]

**Odpowiedź AI (skrót):**

- *Fakty z briefu:* liścik dostarczany gołębiem w tym samym mieście jako niespodzianka; odbiorca – osoba przed urodzinami/rocznicą bliskiej osoby; ruch z reklamy Meta z obietnicą „Wiadomość, której nie da się przewinąć”; obiekcja – dobrostan ptaka; sukces = każde poprawne wysłanie formularza.
- *Założenia AI (nie z briefu):* odbiorca ma ok. 25–40 lat i korzysta z Instagrama; adresat jest w domu w chwili dostawy.
- *Niespójności:* (1) najważniejsza obiekcja („czy to nie krzywdzi ptaka?”) nie ma w briefie żadnej odpowiedzi; (2) nieokreślony mechanizm – gołębie pocztowe wracają do własnego gołębnika, nie lecą pod dowolny adres; (3) istniejąca wersja strony mówi o logistyce („bez korków”, „paczki do 200 g”), a brief o emocjach i niespodziance.
- *Nieudowodnione obietnice:* „chwila, o której będzie opowiadał” – nie da się jej wykazać, a wymyślonych opinii nie wolno używać; brak czegokolwiek o terminowości, a spóźniona niespodzianka to porażka.
- *Brakujące informacje:* (1) co dokładnie można wysłać i z jakimi limitami; (2) co dzieje się po formularzu – z jakim wyprzedzeniem i jak ustalamy godzinę; (3) cena lub cena „od”; (4) zasięg i warunki pogodowe; (5) zasady dbania o ptaki.

**Nasze decyzje:**

| Uwaga AI | Decyzja | Uzasadnienie |
|---|---|---|
| Nieokreślony mechanizm | **Przyjęta** | Opiekun dojeżdża **rowerem** z gołębiem w transporterze w pobliże adresata; Gustaw leci tylko ostatni odcinek na parapet/balkon i wraca do gołębnika. Gustawów jest wielu (cały zespół). Zgodne z naturą gołębia pocztowego, a rower pasuje do „bez spalin”. |
| Brak odpowiedzi na obiekcję | **Przyjęta** | Dodajemy dwie konkretne zasady: limit lotów dziennie i brak lotów przy złej pogodzie. |
| „Chwila, o której będzie opowiadał” nie do udowodnienia | **Przyjęta częściowo** | Zostawiamy obietnicę emocjonalną (to jest sedno oferty), ale dodajemy sprawdzalny fakt: Twój odręczny liścik dostarczony o godzinie ustalonej z Tobą. |
| Strona niespójna z briefem | **Przyjęta** | Na spotkaniu 2 przebudujemy hero, ofertę i FAQ wg briefu v2. |
| Brakujące informacje 1–5 | **Przyjęte wszystkie** | Bez nich odbiorca nie podejmie decyzji (czy zdąży, ile kosztuje, czy w jego mieście, czy ptak jest bezpieczny). |
| Założenie „adresat jest w domu” | **Przyjęte jako ryzyko** | Godzinę ustalamy po zgłoszeniu – to element procesu, nie formularza. |

### 2a. Brief (wersja 2 – po krytyce AI)

| Element | Nasza decyzja |
|---|---|
| Nazwa projektu i oferta | **Gru-Gru Ekspres** – Twój odręczny liścik lub kartka (do 20 g) dostarczona bliskiej osobie w Warszawie przez gołębia pocztowego jako niespodzianka. Opiekun dojeżdża rowerem w pobliże adresata, Gustaw przelatuje ostatni odcinek na parapet lub balkon i wraca do gołębnika. |
| Odbiorca w konkretnej sytuacji | Osoba, która za kilka dni ma urodziny lub rocznicę kogoś bliskiego mieszkającego w Warszawie, chce zrobić coś bardziej osobistego niż wiadomość na Messengerze i przegląda Instagram w poszukiwaniu pomysłu na niespodziankę. |
| Problem lub potrzeba odbiorcy | Życzenia i wyznania giną w potoku powiadomień; chce gestu, który zostanie zapamiętany, ale nie ma pomysłu ani czasu na zorganizowanie niespodzianki. |
| Skąd odbiorca trafia na LP | Reklama na Instagramie / Facebooku (Meta). |
| Obietnica z reklamy | „Wiadomość, której nie da się przewinąć.” |
| Główna korzyść i wyróżnik | Chwila, o której odbiorca będzie opowiadał – **Twój odręczny liścik, dostarczony przez gołębia o godzinie ustalonej z Tobą**, zamiast kolejnego powiadomienia. |
| Najważniejsza obiekcja | „Czy to nie krzywdzi ptaka?” → Odpowiedź: każdy Gustaw lata maks. 3 razy dziennie i tylko na krótkim odcinku; przy deszczu, mrozie, silnym wietrze i po zmroku nie latamy – przekładamy niespodziankę. |
| Główne CTA i rezultat | Zgłoszenie niespodzianki przez formularz (robocze CTA: „Zaplanuj niespodziankę” – do wyboru w kroku 6). Rezultat: komunikat potwierdzenia; w prawdziwej usłudze kontakt w celu ustalenia dokładnej godziny. |
| Sukces formularza | Każde wysłanie formularza, które przeszło walidację i wyświetliło komunikat sukcesu (= `generate_lead`). Wysłanie z błędami nie jest sukcesem. |
| Warunki (nowe) | Tylko Warszawa · rezerwacja min. 2 dni wcześniej · cena od 49 zł (fikcyjna) · godzinę ustalamy po zgłoszeniu · lot zależny od pogody. |

### 4. Dwa układy strony i wybór

**Polecenie:**
> Zaproponuj dwa układy LP dla tego samego odbiorcy i celu. Dla każdej sekcji podaj: pytanie użytkownika, odpowiedź strony i oczekiwaną akcję. Wyjaśnij różnicę między układami. Użyj tylko informacji z briefu; brakujące dowody oznacz. Nie generuj kodu.

**Wariant A – „Najpierw historia”**

| Sekcja | Pytanie użytkownika | Odpowiedź strony | Oczekiwana akcja |
|---|---|---|---|
| Hero | Co to jest? | Obietnica z reklamy + jedno zdanie o ofercie | CTA albo przewinięcie |
| Jak to działa | Jak gołąb trafi do adresata? | 3 kroki: zgłoszenie → opiekun na rowerze → Gustaw na parapecie | przewinięcie |
| Okazje | Czy to na moją okazję? | urodziny / rocznica / przeprosiny | przewinięcie |
| Oferta | Co dostaję i za ile? | od 49 zł, liścik do 20 g, Warszawa | CTA |
| Dobrostan | Czy to nie krzywdzi ptaka? | maks. 3 loty dziennie, brak lotów przy złej pogodzie | przewinięcie |
| FAQ | A jeśli…? | termin, pogoda, miasto, dane | przewinięcie |
| Formularz | Co mam zrobić? | pola + opis tego, co się stanie | wysłanie |

**Wariant B – „Fakty i obiekcja wcześnie”**

| Sekcja | Pytanie użytkownika | Odpowiedź strony | Oczekiwana akcja |
|---|---|---|---|
| Hero + pasek faktów | Co to, ile, gdzie? | Obietnica + oferta + „od 49 zł · Warszawa · min. 2 dni wcześniej” | CTA |
| Oferta + jak to działa | Co dokładnie się stanie? | 3 kroki + co zawiera usługa | CTA |
| Dobrostan | Czy to nie krzywdzi ptaka? | 2 zasady | przewinięcie |
| Pasek CTA | – | przypomnienie obietnicy | CTA |
| Formularz | Co mam zrobić? | pola + opis | wysłanie |
| FAQ (pod formularzem) | Wątpliwości po drodze | termin, pogoda, miasto | powrót do formularza |

*Różnica wg AI:* A buduje emocję zanim pokaże fakty (dobre dla osób, które dopiero szukają pomysłu); B od razu odpowiada na „ile, gdzie, kiedy” i na obiekcję, skracając drogę do formularza, kosztem „magii” na starcie.
*Brakujące dowody oznaczone przez AI:* brak opinii i zdjęć prawdziwych dostaw (usługa fikcyjna – świadomie ich nie dodajemy).

**Porównanie wg kryteriów:**

| Kryterium | A | B |
|---|---|---|
| Jasność oferty | cena i warunki dopiero w połowie strony | najwyższa – fakty widoczne w hero |
| Odpowiedź na obiekcje | osobna sekcja, ale późno | wcześnie, przy ofercie |
| Droga do formularza | najdłuższa (6 sekcji przed formularzem) | najkrótsza |

**Nasz wybór: układ mieszany A + B.** Z A bierzemy sekcję „Jak to działa” (to element, który zainspirował nas na stronie Ubera i odpowiada na pytanie o mechanizm), z B – pasek faktów w hero i dobrostan zaraz po ofercie. Usuwamy sekcję „Okazje” – najmniej dodaje do decyzji (okazję i tak wybiera się w formularzu).

**Tabela wybranego układu:**

| Sekcja | Pytanie odbiorcy | Co umieścimy | Dlaczego w tym miejscu |
|---|---|---|---|
| Hero | Co to jest, czy dla mnie i ile kosztuje? | Nagłówek z obietnicą z reklamy, rozwinięcie (liścik + gołąb + niespodzianka), CTA, pasek faktów: od 49 zł · Warszawa · min. 2 dni wcześniej, ilustracja Gustawa | Osoba z reklamy musi w kilka sekund zobaczyć, że strona dotrzymuje obietnicy, i od razu poznać warunki, które mogą ją wykluczyć (miasto, termin). |
| Jak to działa | Jak gołąb trafi do adresata? | 3 kroki: zgłoszenie → opiekun dojeżdża rowerem z liścikiem i Gustawem → Gustaw przelatuje ostatni odcinek na parapet i wraca do gołębnika | Bez zrozumienia mechanizmu oferta wydaje się nierealna; to pierwsze pytanie po „co to jest”. |
| Oferta *(section_view)* | Co dokładnie dostaję i za ile? | Jedna oferta „Liścik na skrzydłach”: od 49 zł, liścik do 20 g, godzina ustalana z Tobą, CTA | Po zrozumieniu mechanizmu użytkownik ocenia wartość; to sekcja, której obejrzenie mierzymy. |
| Dobrostan Gustawów | Czy to nie krzywdzi ptaka? | Maks. 3 loty dziennie na Gustawa, krótki odcinek; przy złej pogodzie nie latamy i przekładamy termin | Najważniejsza obiekcja – odpowiadamy zaraz po ofercie, zanim zniechęci. |
| Pasek CTA | – | Krótkie przypomnienie obietnicy + CTA | Punkt decyzji po usunięciu obiekcji. |
| FAQ | A jeśli…? | Pogoda w dniu niespodzianki, z jakim wyprzedzeniem, czy poza Warszawą, co z danymi, czy to prawdziwa usługa | Drugorzędne wątpliwości – dla tych, którzy jeszcze nie są pewni. |
| Formularz | Co mam zrobić i co się stanie potem? | Opis, co nastąpi po wysłaniu (demo), pola z opisami, walidacja, komunikat sukcesu | Cel strony; wszystkie CTA prowadzą tutaj. |

### 5. Makieta (desktop + telefon)

Plik: [`makieta/makieta_v1.png`](makieta/makieta_v1.png) (źródło: `makieta/makieta_v1.svg`) – wersja początkowa, zachowana do porównania ze stroną końcową.

**Zmiany na telefonie:**
- nawigacja ukryta – w nagłówku zostaje logo i CTA 1;
- hero: nagłówek, rozwinięcie i CTA na pełną szerokość; fakty jako „chipy” pod CTA; ilustracja Gustawa **pod** tekstem i mniejsza (najpierw komunikat, potem obrazek);
- kroki, oferta i kafle dobrostanu w jednej kolumnie;
- formularz: opis nad polami, duże pola, odpowiednia klawiatura (`type="email"`, pole daty);
- baner zgód na pełną szerokość u dołu ekranu.

**Kontrola makiety:**

| Pytanie | Odpowiedź |
|---|---|
| Czy ofertę da się zrozumieć bez filmu? | Tak – strona nie ma filmu; ofertę tłumaczą hero, pasek faktów i 3 kroki. |
| Czy każde CTA prowadzi do tego samego celu? | Tak – CTA 1–4 prowadzą do formularza; link „Jak to działa?” to nawigacja, nie CTA. |
| Czy każda sekcja dodaje informację potrzebną do decyzji? | Tak; „Okazje” usunęliśmy, bo nie dodawały nowej informacji. |

### 6. Treści: nagłówek, CTA, korzyści, obiekcja, formularz

**Polecenie:**
> Przygotuj trzy warianty nagłówka i CTA na podstawie briefu. Każdy wariant ma jasno mówić, co użytkownik otrzyma. Nie dodawaj statystyk, opinii klientów, certyfikatów ani gwarancji, których nie ma w briefie. Wyjaśnij różnice między propozycjami.

**Warianty AI:**

| # | Nagłówek | Rozwinięcie | CTA | Charakter |
|---|---|---|---|---|
| 1 | Wiadomość, której nie da się przewinąć. | Twój odręczny liścik przyniesie bliskiej osobie gołąb pocztowy – prosto na parapet, o godzinie ustalonej z Tobą. Chwila, o której będzie opowiadać latami. | Zaplanuj niespodziankę | powtarza obietnicę z reklamy (spójność reklama → LP), nagłówek abstrakcyjny |
| 2 | Twój liścik przyleci na parapet bliskiej osoby. | Gołąb pocztowy dostarczy odręczną kartkę na urodziny lub rocznicę. Opiekun dojeżdża rowerem, Gustaw leci ostatni odcinek. | Zamów lot Gustawa | najbardziej dosłowny, ale traci związek ze słowami reklamy |
| 3 | Kartka urodzinowa, która przylatuje sama. | Napisz życzenia odręcznie – gołąb pocztowy dostarczy je na parapet solenizanta. Niespodzianka gwarantowana. | Zarezerwuj gołębia | zawęża ofertę do urodzin |

**Wybór:** wariant 1 – osoba z reklamy od razu widzi te same słowa, które ją zainteresowały; to, czego brakuje w abstrakcyjnym nagłówku, mówi rozwinięcie i pasek faktów.

**Zdanie AI, które obiecywało zbyt wiele:** „Chwila, o której będzie opowiadać latami.” – nie da się tego wykazać (a nie wolno nam podpierać się wymyślonymi opiniami); to dokładnie ten problem, który wskazała krytyka briefu.
**Nasza wersja:** „Ty piszesz, Gustaw doręcza.” – konkretny podział ról zamiast przepowiadania przyszłości.
*Dodatkowo:* w wariancie 3 AI dodało „Niespodzianka gwarantowana.”, choć polecenie zabraniało gwarancji spoza briefu – przykład, że wynik trzeba sprawdzać z poleceniem.

**Treści głównych elementów (wersja 1):**

- **Nagłówek (H1):** Wiadomość, której nie da się przewinąć.
- **Rozwinięcie:** Twój odręczny liścik przyniesie bliskiej osobie gołąb pocztowy – prosto na parapet, o godzinie ustalonej z Tobą. Ty piszesz, Gustaw doręcza.
- **Pasek faktów:** od 49 zł · Warszawa · zamów min. 2 dni wcześniej
- **CTA (wszystkie miejsca):** Zaplanuj niespodziankę
- **Trzy korzyści:**
  1. **Twoje pismo, nie kolejne powiadomienie** – odręczny liścik zamiast wiadomości, która zniknie pod następnymi.
  2. **Godzina ustalona z Tobą** – po zgłoszeniu ustalamy porę dostawy, żeby niespodzianka trafiła w dobry moment.
  3. **Organizacja po naszej stronie** – opiekun odbiera od Ciebie liścik i dowozi go rowerem razem z Gustawem.
- **Odpowiedź na główną obiekcję („Czy to nie krzywdzi ptaka?”):**
  Każdy Gustaw lata najwyżej 3 razy dziennie i tylko na ostatnim, krótkim odcinku – resztę drogi jedzie z opiekunem na rowerze, w przewiewnym transporterze. Przy deszczu, mrozie, silnym wietrze i po zmroku nie latamy: wtedy ustalamy z Tobą nowy termin.
- **Opis formularza:**
  *Nagłówek:* Zaplanuj niespodziankę
  *Tekst:* Podaj termin i okazję – w prawdziwej usłudze odezwalibyśmy się, żeby ustalić godzinę dostawy i odbiór liściku. To demonstracja: dane nie opuszczają Twojej przeglądarki. Do testów używaj danych fikcyjnych, np. test@example.com.
  *Pola:* Imię* · E-mail* · Data niespodzianki* (najwcześniej za 2 dni) · Dzielnica Warszawy, do której leci Gustaw* · Okazja* (urodziny / rocznica / przeprosiny / bez okazji / inna) · Uwagi (opcjonalnie, maks. 300 znaków – bez danych adresata) · ☐ Rozumiem, że to formularz demonstracyjny*
  *Przycisk:* Zaplanuj niespodziankę
  *Komunikat sukcesu:* Gustaw zapisał termin! W prawdziwej usłudze odezwalibyśmy się, żeby ustalić szczegóły. (Demonstracja – nic nie zostało wysłane.)

### 7. Test z drugą parą

[do wykonania na zajęciach – pokazać górną część makiety, pytanie: „Co to za oferta, dla kogo i co mam zrobić?”]

### 8. Plan pomiaru i lejek

**Populacja:** wszystkie poniższe dane dotyczą wyłącznie osób, które wyraziły zgodę na analitykę. Osoby bez zgody nie są widoczne w GA4 – liczby nie opisują wszystkich odwiedzających.

| Pytanie | Obserwowane zachowanie | Zdarzenie GA4 | Potrzebny parametr |
|---|---|---|---|
| Czy LP został wyświetlony | Załadowanie strony przy zgodzie na analitykę | `page_view` | adres strony (`page_location`) |
| Z którego miejsca użytkownik przechodzi do formularza | Kliknięcie CTA | `cta_click` | `cta_location` (+ `cta_id`) |
| Czy sekcja oferty znalazła się w obszarze widocznym | Min. 50% sekcji widoczne (lub sekcja zajmuje min. 50% ekranu, gdy jest wyższa niż ekran) nieprzerwanie przez min. 1 s; raz na odsłonę | `section_view` | `section_id` |
| Czy użytkownik zaczął formularz | Pierwsza zmiana wartości pola (nie sam fokus) | `form_start` | `form_id` |
| Czy poprawnie zakończył demonstrację | Sukces po walidacji | `generate_lead` | `form_id` |
| **Własne:** Na jakie okazje użytkownicy planują niespodzianki? | Wybór okazji w poprawnie wysłanym formularzu | `generate_lead` | **`lead_occasion`** (urodziny / rocznica / przeprosiny / bez_okazji / inna) |

*Status (spotkanie 2):* **wstrzymane** – instrukcja spotkania 2 zabrania dodawania wartości pól do `lead_success`; pytamy prowadzącego, czy wartość z listy wyboru (bez danych osobowych) jest dopuszczalna jako rozszerzenie.

*Uzasadnienie własnego pytania:* odpowiedź pozwoli dopasować reklamę Meta do okazji (np. osobna kreacja urodzinowa). Parametr pochodzi z listy wyboru – nie zawiera danych osobowych ani tekstu wpisanego przez użytkownika. Implementacja to rozszerzenie.

**Bazowy lejek:**

```
page_view  ──▶  form_start  ──▶  generate_lead
(wyświetlenie)  (zaczął wypełniać)  (poprawnie wysłał)
```

**Dlaczego `cta_click` nie jest obowiązkowym krokiem:** formularz jest na tej samej stronie – można do niego po prostu przewinąć, bez klikania żadnego CTA. Gdyby `cta_click` był krokiem lejka, osoby, które przewinęły i wypełniły formularz, „wypadłyby” z lejka, choć zrealizowały cel. `cta_click` analizujemy osobno: które miejsce CTA działa najlepiej.

**Czy `section_view` dowodzi, że ktoś przeczytał ofertę?** Nie. Dowodzi tylko, że sekcja była w obszarze widocznym przez ustalony czas (próg 1 s odfiltrowuje szybkie przewinięcie). Nie wiemy, czy użytkownik patrzył na ekran, czytał, czy zrozumiał treść. To miara *ekspozycji*, nie uwagi ani zrozumienia.

**Jaką wiedzę może dać Clarity:** jakościową – nagrania sesji (gdzie użytkownik się zatrzymuje, wraca, waha), mapy kliknięć (np. klikanie w elementy, które nie są linkami), głębokość przewijania, „rage clicks” i „dead clicks”. Pozwala zobaczyć *jak* ludzie korzystają ze strony, ale nie *dlaczego* – i również tylko dla osób ze zgodą na analitykę. Treść formularza jest maskowana.

### Podsumowanie spotkania 1

- [x] Brief z jednoznacznym celem i warunkiem sukcesu (sekcja 2a)
- [x] Wybrany układ z uzasadnieniem oraz makieta (sekcje 4–5)
- [x] Teksty głównych elementów strony (sekcja 6)
- [x] Tabela pomiaru i bazowy lejek (sekcja 8)
- [x] Pierwszy wpis w dzienniku decyzji dotyczących AI
- [ ] Wynik testu z drugą parą i jedna poprawka (sekcja 7 – na zajęciach)

**Przygotowanie do spotkania 2:**
- Materiały graficzne i źródła: ilustracje własne (SVG w kodzie, przygotowane z pomocą AI), emoji systemowe – zapisane w stopce strony.
- Hosting: Vercel (plan Hobby), wdrożenie z prywatnego repozytorium GitHub; `vercel.json` kieruje adresy do `strona/`
- Role na start: budująca – [osoba], sprawdzająca – [osoba]
- Makieta v1 zachowana jako wersja początkowa (`makieta/makieta_v1.*`).
- Pierwsza wersja strony (`archiwum/strona_v0_przed_briefem/`) powstała przed briefem; wersja przebudowana wg briefu v2 i makiety v1 jest w `archiwum/strona_v1_po_spotkaniu1/`.

---

## Spotkanie 2 – Budowa i testowanie LP

### 1. Pliki i wymagania dla AI

Struktura: `strona/index.html` (HTML – struktura i treść), `strona/css/style.css` (CSS – wygląd), `strona/js/main.js` (JS – zachowanie), `strona/assets/`. Zostawiamy podkatalogi `css/` i `js/` zamiast `style.css`/`script.js` w katalogu głównym – rozdział ról plików jest taki sam, a to częsta konwencja.

**Wymagania przekazane AI:** język polski; widok mobilny (punkty testowe 390 px i 1366 px); jeden cel – formularz; formularz demonstracyjny bez wysyłki; bez frameworków; osobne pliki HTML/CSS/JS; zachowanie identyfikatorów elementów; bez nowych obietnic, opinii i statystyk.

### 2. Decyzje podczas budowy

| Decyzja | Wybór | Uzasadnienie |
|---|---|---|
| Pola formularza (instrukcja: 2–3) | **e-mail, data niespodzianki, okazja** | Odpowiada przykładowi z instrukcji (e-mail, termin, temat). Usunięte: imię (zbędne dane osobowe), dzielnica (warunek „tylko Warszawa” jest w pasku faktów i FAQ), uwagi, checkbox „rozumiem, że to demo” (charakter demo jest opisany w trzech miejscach strony). |
| `lead_occasion` w sygnale sukcesu | **wstrzymane** | Instrukcja: „Nie dodawajcie wartości pól do tego obiektu”. `lead_success` zawiera tylko `form_id`; o rozszerzenie zapytamy prowadzącego. |
| Narzędzie zgód (CMP) | **Cookiebot** | Zgodnie z instrukcją spotkania 3. Własny baner zgód z wersji v1 usunięty; Cookiebot podłączymy na spotkaniu 3, przycisk „Ustawienia zgód” wywołuje `Cookiebot.renew()`. |
| Sukces raz na wyświetlenie | **formularz zostaje widoczny, ale zablokowany** | Instrukcja wymaga zablokowanego przycisku; usunęliśmy przycisk „Zaplanuj kolejną niespodziankę” z wersji v1. |
| Identyfikatory | `lead-form`, `cta-naglowek`, `cta-hero`, `cta-oferta`, `cta-pasek`, `oferta` | Stałe identyfikatory zamiast tekstu przycisków – tekst można zmieniać bez psucia pomiaru. |

### 3. Gdzie jest walidacja, a gdzie sygnał sukcesu (`js/main.js`)

1. `form.addEventListener('submit', …)` – najpierw `e.preventDefault()`: brak żądania do serwera i brak danych w adresie URL.
2. `validateAll()` – sprawdza pola wg obiektu `rules` (e-mail, data min. +2 dni, okazja). Przy błędach: komunikaty przy polach i w podsumowaniu, pomocniczy `form_error`, **`return`** – sukces się nie wykonuje.
3. Przy poprawnych danych przycisk jest blokowany od razu (`submitBtn.disabled = true`) – podwójne kliknięcie nie uruchomi drugiego wysłania.
4. Jawnie opisana symulacja wysyłania (`setTimeout`). W prawdziwej usłudze w tym miejscu czekalibyśmy na potwierdzenie z serwera.
5. `showSuccess()` – **jedyne miejsce**, w którym wysyłany jest `lead_success`; flaga `leadSent` gwarantuje najwyżej jeden sukces na wyświetlenie strony; pola (`fieldset`) i przycisk zostają zablokowane, pojawia się komunikat „Demonstracja zakończona — dane nie zostały wysłane”.

`form_start` – osobny nasłuch `input`/`change`, flaga `started`; `cta_click` – nasłuch kliknięć w linki z `data-cta-location`.

**Przykład poprawnego sygnału z `window.dataLayer`:**

```js
{ event: 'lead_success', form_id: 'lead-form' }
```

Kolejność sygnałów w teście automatycznym: `cta_click → cta_click → form_error → form_start → form_error → lead_success`.

### 4. Test automatyczny (przed testem z drugą parą)

Wykonany lokalnie w jsdom (symulacja przeglądarki), data: 14.11.2026. Wynik: **28/28 PASS**.

| Sprawdzenie | Wynik |
|---|---|
| `lang="pl"`, title, description; `id="oferta"`, `id="lead-form"` | ✅ |
| `cta-hero` i `cta-oferta` prowadzą do `#formularz`, `cta_location` = hero / oferta; 1 `cta_click` na kliknięcie | ✅ |
| 3 pola, każde z etykietą i oznaczeniem „wymagane” | ✅ |
| Pusty formularz: 3 komunikaty, brak `lead_success`, brak `form_start` | ✅ |
| Błędny e-mail (`test@`) i data jutro: komunikaty, brak `lead_success` | ✅ |
| Poprawny: dokładny komunikat sukcesu, **dokładnie 1** `lead_success` mimo 4 prób wysłania | ✅ |
| Brak żądań sieciowych (fetch/XHR/beacon), adres URL bez zmian, brak wartości pól w dataLayer | ✅ |

Ograniczenia: jsdom nie liczy układu strony – widok telefonu/komputera sprawdzony zrzutami (390 px, 1366 px), klawiatura do sprawdzenia ręcznie.

**Zrzuty (wersja lokalna, 14.11.2026):** `dowody/s2_telefon_390_lokalnie.png`, `dowody/s2_komputer_1366_lokalnie.png` – po publikacji dodać zrzuty z adresu HTTPS.

### 5. Test z drugą parą

Zadanie dla testera (bez wyjaśniania): „Sprawdź, czy oferta jest dla Ciebie, i zgłoś demonstracyjne zainteresowanie, używając danych fikcyjnych”.

| Test | Oczekiwany wynik | Wynik i uwaga |
|---|---|---|
| Zrozumienie oferty | Tester potrafi nazwać ofertę i główną akcję | … |
| CTA w hero i przy ofercie | Oba prowadzą do formularza, lokalizacje są rozróżnialne | … |
| Pusty lub błędny formularz | Informacja o błędzie; brak `lead_success` | … |
| Poprawny formularz | Komunikat demonstracyjnego sukcesu; jeden `lead_success` | … |
| Podwójne kliknięcie | Najwyżej jeden sukces | … |
| Telefon | Brak poziomego przewijania, czytelny tekst, dostępne CTA | … |
| Klawiatura | Widoczny fokus, dostępne pola i przycisk wysłania | … |

**Obserwacje (bez interpretacji):**
1. …
2. …

**Hipoteza (do jednej obserwacji):** …

### 6. Ograniczona poprawka

**Problem (z testu):** …
**Polecenie dla AI:** „[problem]. Popraw tylko [element]. Zachowaj treści, identyfikatory i sygnały dataLayer. Wyjaśnij zmianę oraz podaj kroki testu. Poniżej aktualny kod: […]”
**Zmiana:** …
**Weryfikacja:** problem rozwiązany? formularz i sygnały nadal działają?
Wersja sprzed poprawki: `archiwum/…` lub commit w Git.

### 7. Publikacja

**Adres HTTPS:** https://gru-gru-express.vercel.app/ · **Hosting:** Vercel (Hobby, z prywatnego repozytorium GitHub) · sprawdzone w drugiej przeglądarce: [ ]

### Podsumowanie spotkania 2

- [ ] Publiczny adres LP i kopia plików
- [ ] Zrzut widoku telefonu i komputera
- [x] Wyniki testów, w tym brak sukcesu po błędzie i brak podwójnego sukcesu (automatyczne; z drugą parą – do uzupełnienia)
- [ ] Drugi wpis do dziennika AI: problem, polecenie, zmiana i weryfikacja (po teście z drugą parą)
- [x] Przykład poprawnego sygnału `lead_success` z dataLayer

**Przygotowanie do spotkania 3:** usługa GA4 ze strumieniem web (`G-…`), kontener GTM Web (`GTM-…`), konto Cookiebot z domeną LP, sprawdzenie dostępów do Meta.

---

## Dziennik decyzji dotyczących AI

| # | Obszar | Polecenie | Propozycja AI | Nasza ocena i decyzja | Jak sprawdzimy efekt |
|---|---|---|---|---|---|
| 1 | Treść / brief | Krytyka briefu (polecenie w sekcji 3) | 3 niespójności, 2 nieudowodnione obietnice, 5 brakujących informacji; m.in. gołębie pocztowe wracają do gołębnika, więc obietnica dostawy „pod adres” wymaga wyjaśnienia | Przyjęliśmy większość; mechanizm zmieniony na „opiekun na rowerze + Gustaw leci ostatni odcinek”; obietnicę emocjonalną zostawiliśmy, ale z konkretnym faktem obok | Test z drugą parą: czy po górnej części strony rozumieją, jak gołąb trafia do adresata i czy jest bezpieczny |
| 2 | Struktura | Dwa układy LP (polecenie w sekcji 4) | Wariant A „najpierw historia” i B „fakty i obiekcja wcześnie” | Własny układ A+B: kroki z A, pasek faktów i wczesny dobrostan z B; usunięta sekcja „Okazje” | Kontrola makiety (sekcja 5) + test z drugą parą |
| 3 | Treść | Trzy warianty nagłówka i CTA (polecenie w sekcji 6) | 3 warianty; jedno zdanie obiecywało zbyt wiele, jedno łamało zakaz gwarancji | Wariant 1; „Chwila, o której będzie opowiadać latami” → „Ty piszesz, Gustaw doręcza.” | Pytanie do drugiej pary: „Co to za oferta, dla kogo i co mam zrobić?” |
| 4 | Pomiar | Implementacja sygnałów dataLayer wg tabeli spotkania 2 | AI zauważyło konflikt: nasze rozszerzenie `lead_occasion` (spotkanie 1) vs zakaz dodawania wartości pól do `lead_success` | Sygnał dokładnie wg specyfikacji `{event, form_id}`; rozszerzenie wstrzymane do decyzji prowadzącego | Test automatyczny: `lead_success` = `{"event":"lead_success","form_id":"lead-form"}`, brak wartości pól w dataLayer |
| 5 | Budowa / UX | [ograniczona poprawka po teście z drugą parą] | … | … | … |
