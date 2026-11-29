# Gru-Gru Ekspres – landing page (Projekt 1)

Fikcyjna usługa: odręczny liścik-niespodzianka dostarczany w Warszawie przez gołębia pocztowego. Maskotka: gołąb **Gustaw** (jeden z wielu).
Główny cel: **zgłoszenie niespodzianki przez formularz demonstracyjny** (bez backendu). Brief, makieta i decyzje: `raport.md`.

## Pliki

```
strona/
  index.html        – struktura i treść (HTML)
  css/style.css     – wygląd i animacje (z obsługą prefers-reduced-motion)
  js/main.js        – zachowanie: walidacja, sygnały dataLayer, animacje
  assets/favicon.svg
makieta/            – makieta v1 (SVG + PNG)
archiwum/           – poprzednie wersje strony (v0 sprzed briefu, v1 po spotkaniu 1)
```

Podgląd lokalny: `cd strona && python3 -m http.server 8000` → http://localhost:8000 (albo Live Server w VS Code).

Publikacja: Vercel (plan Hobby) z prywatnego repozytorium GitHub – każdy push do `main` wdraża stronę. Ustawienia projektu: Root Directory puste (katalog główny repozytorium), Framework Preset „Other”, bez polecenia build; `vercel.json` kieruje adresy do katalogu `strona/`. Adres produkcyjny: https://gru-gru-express.vercel.app/

Podgląd sygnałów: dodaj `?debug=1` do adresu albo wpisz `window.dataLayer` w konsoli.

## Do uzupełnienia

1. `GTM-XXXXXXX` → ID kontenera (2 miejsca w `index.html`). Dopóki jest `XXXX`, GTM się nie ładuje.
2. Cookiebot – na spotkaniu 3 wg instrukcji (szablon w GTM lub skrypt `uc.js` w `<head>` przed GTM). Przycisk „Ustawienia zgód” w stopce wywołuje `Cookiebot.renew()`.
3. Nazwiska autorów w stopce.

## Stałe identyfikatory

| Element | Identyfikator |
|---|---|
| Sekcja oferty | `id="oferta"`, `data-track-section="oferta"` |
| Formularz | `id="lead-form"` |
| CTA w nagłówku | `id="cta-naglowek"`, `data-cta-location="naglowek"` |
| CTA w hero | `id="cta-hero"`, `data-cta-location="hero"` |
| CTA przy ofercie | `id="cta-oferta"`, `data-cta-location="oferta"` |
| CTA w pasku | `id="cta-pasek"`, `data-cta-location="pasek_cta"` |

Tekst i wygląd przycisków mogą się zmieniać – identyfikatory zostają.

## Sygnały dataLayer

| Sygnał | Kiedy | Parametry |
|---|---|---|
| `cta_click` | raz na każde kliknięcie CTA | `cta_location`, `cta_id` |
| `section_view` | sekcja oferty widoczna ≥ 50% (lub zajmuje ≥ 50% ekranu) przez ≥ 1 s; 1× na wyświetlenie | `section_id` |
| `form_start` | pierwsza zmiana wartości pola; 1× na wyświetlenie | `form_id` |
| `form_error` *(pomocniczy)* | wysłanie z błędami | `form_id`, `error_fields` (nazwy pól, nie wartości) |
| `lead_success` | poprawny demonstracyjny sukces; najwyżej 1× na wyświetlenie | `form_id` |

Do dataLayer nie trafiają wartości pól. Formularz nie wysyła żądania do serwera i nie zmienia adresu URL. Kotwice przewijają stronę bez zmiany `#hash`.

`page_view` wysyła tag Google (GA4) w GTM. W GA4 `lead_success` → zdarzenie `generate_lead` (tag zdarzenia GA4 w GTM, wyzwalacz Custom Event `lead_success`).

## Plan konfiguracji GTM (spotkanie 3–4)

- **Zgody:** Cookiebot (wyzwalacz Consent Initialization). Zdarzenia Cookiebot w dataLayer: `cookie_consent_statistics`, `cookie_consent_marketing` (sprawdźcie w instrukcji spotkania 3).
- **Zmienne DLV:** `cta_location`, `cta_id`, `section_id`, `form_id`.
- **Reguły (Custom Event):** `cta_click`, `section_view`, `form_start`, `lead_success`.
- **Tagi:** Google tag (GA4, `page_view`); GA4 Event: `cta_click`, `section_view`, `form_start`, `generate_lead` (z `lead_success`); Clarity (zgoda statystyczna); Meta Pixel `PageView` + `Lead` (zgoda marketingowa).
- **GA4:** `generate_lead` jako zdarzenie kluczowe; wymiary niestandardowe `cta_location`, `section_id`, `form_id`; lejek `page_view → form_start → generate_lead`.
- **Clarity:** formularz ma `data-clarity-mask="true"`; maskowanie także w ustawieniach projektu.
- **Remarketing (Meta):** odwiedzający LP z wykluczeniem osób ze zdarzeniem `Lead`.
- Nie instalujcie GA4 jednocześnie przez GTM i osobny skrypt na stronie.

## Testy

Automatyczny test lokalny (jsdom) – wyniki w `raport.md`, sekcja spotkania 2. Testy z drugą parą i na opublikowanym adresie – do wykonania ręcznie.
