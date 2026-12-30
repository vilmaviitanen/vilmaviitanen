# Ylläpito-ohje: vilmaviitanen.fi

Tämä on nyrkkeilijä Vilma Viitasen nettisivu (Road to Los Angeles 2028). Sivu on tavallinen staattinen HTML-sivu. Cloudflare (Workers-projekti `vilmaviitanen`) julkaisee sen automaattisesti noin minuutissa aina, kun tähän repoon tallennetaan muutos (main-haara). Build-vaihetta ei ole. Asetukset ovat tiedostossa `wrangler.jsonc`: älä muuta sitä.

Osoitteet: pääosoite on vilmaviitanen.fi (myös www). Osoitteet vilmaviitanen.com ja www.vilmaviitanen.com ohjautuvat sinne Cloudflaren ohjaussäännöllä.

Sivua päivittävät Vilma, Lauri Anttila (sponsorivastaava) ja Matias Koistinen (fysiikkavalmentaja) Clauden kautta. He eivät ole koodareita: tee muutos, näytä lyhyesti mitä muuttui ja tallenna (commit + push main-haaraan), kun he sanovat ok.

## Tiedostot

| Tiedosto | Mitä siinä on |
| --- | --- |
| `index.html` | Suomenkielinen etusivu |
| `en/index.html` | Englanninkielinen etusivu |
| `uutiset.html`, `en/news.html` | Kaikki uutiset -sivut |
| `data/uutiset.json` | **Kaikki uutiset.** Etusivu näyttää kolme uusinta automaattisesti. |
| `data/kumppanit.json` | **Kumppanit** Mukana matkassa -osioon |
| `assets/img/` | Kuvat (`uutiset/`, `tiimi/`, `kumppanit/`) |
| `assets/css/site.css` | Ulkoasu: värit, fontit ja asettelu |
| `assets/js/site.js` | Lukee uutiset ja kumppanit JSON-tiedostoista. Älä muuta, ellei ole pakko. |

## Tärkeimmät säännöt

1. **Aina molemmat kielet.** Jokainen tekstimuutos tehdään sekä suomeksi että englanniksi. Uutisissa kentät `otsikko`/`teksti` (suomi) ja `otsikko_en`/`teksti_en` (englanti). Etusivun tekstit muutetaan sekä `index.html`- että `en/index.html`-tiedostoon.
2. **Sävy:** asiallinen, positiivinen ja lyhyt. Uutinen on 1–3 lausetta. Ei huutomerkkejä eikä emojeja. Suomessa ei pilkkua ennen sanaa "ja".
3. **Ei arkaluontoista tietoa.** Sivulle ei koskaan tule painoja, painonpudotusta, ruokavaliota, terveystietoja, sponsorisopimusten summia eikä sopimusehtoja.
4. **Kuvat:** pienennä ennen tallennusta (pisin sivu enintään 1600 px, JPG). Nimeä muotoon `VVVV-KK-lyhyt-kuvaus.jpg`, esim. `2027-02-meksiko.jpg`.
5. **Älä muuta ulkoasua tai rakennetta**, ellei sitä erikseen pyydetä.
6. Tarkista ennen tallennusta, että JSON on kelvollista (pilkut, lainausmerkit).

## Uutisen lisääminen

Lisää uusi kohde `data/uutiset.json`-listaan. Järjestyksellä ei ole väliä, sivu järjestää päivämäärän mukaan.

```json
{
  "pvm": "2027-01-28",
  "tyyppi": "leiri",
  "otsikko": "Leiri Espanjassa takana",
  "teksti": "Viikko sparria ja kovaa treeniä. Kunto on hyvä ennen helmikuun kisoja.",
  "otsikko_en": "Training camp in Spain completed",
  "teksti_en": "A week of sparring and hard training. In good shape ahead of the February competitions.",
  "kuva": "/assets/img/uutiset/2027-01-espanja.jpg",
  "kuvan_kohta": "50% 30%"
}
```

- `pvm`: `VVVV-KK-PP`, tai pelkkä `VVVV-KK`, jos päivää ei tiedetä (näkyy esim. "Elokuu 2026").
- `tyyppi`: `ottelu`, `leiri` tai `uutinen`.
- `kuva` ja `kuvan_kohta` ovat vapaaehtoisia. `kuvan_kohta` kertoo, mikä kohta kuvasta näkyy rajauksessa (vaaka% pysty%). Kasvot ylhäällä: esim. `50% 25%`.
- `linkki` (vapaaehtoinen): koko kortti vie tähän osoitteeseen, esim. lehtijuttuun.

## Ottelutulos tai saavutus

Uutisen lisäksi päivitä tarvittaessa etusivulta (molemmat kielet):
- **Saavutukset** (`id="saavutukset"`), jos tulos on merkittävä (mitali, mestaruus).
- **Tarina** (`id="tarina"`), jos tulos on uran käännekohta.
- **Tilastot** heti heron alla (esim. Suomen mestaruuksien määrä).
- **Kalenteri** (`id="kalenteri"`), jos päivämäärät muuttuvat tai uusi kisa vahvistuu.

## Kumppanin lisääminen

1. Tallenna logo kansioon `assets/img/kumppanit/` (PNG läpinäkyvällä taustalla tai SVG).
2. Lisää `data/kumppanit.json`-listaan:

```json
{ "nimi": "Yritys Oy", "logo": "/assets/img/kumppanit/yritys.png", "url": "https://yritys.fi", "taso": "kumppani" }
```

`taso`: `paakumppani`, `kumppani`, `tukija` tai `lahipiiri`. Pääkumppani näytetään ensimmäisenä ja isompana.

## Muuta

- **Instagram-seuraajat:** luku on etusivulla Seuraa matkaa -osiossa (`2 127` / `2,127`).
- **Mediassa-linkit:** tiimi-osion alla. Uusi lehtijuttu lisätään sinne molemmille kielille.
- **Taustavideo heroon:** korvaa `index.html`:n ja `en/index.html`:n `hero-media`-lohkon `<img>` tällä:
  `<video src="/assets/video/hero.mp4" poster="/assets/img/hero.jpg" autoplay muted loop playsinline></video>`
  Video: 10–20 s, äänetön, MP4, alle 8 MB.
- **Yhteystiedot** ovat Yhteistyö-osiossa (`id="yhteistyo"`).
