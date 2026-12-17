# API Batching module

Bronbestanden van de **API Batching module**, een aanvullende module bij de
[API Design Rules](https://gitdocumentatie.logius.nl/publicatie/api/adr/) van het
Kennisplatform API's. De module beschrijft een gestandaardiseerde manier om met één
request meerdere resources op te vragen bij een REST API.

**Status:** vastgesteld door de stuurgroep van het Kennisplatform API's op 4 september 2026.
De stuurgroep acht de module stabiel; de module heeft (nog) geen normatieve status.

| Versie | Link |
| --- | --- |
| Werkversie | <https://geonovum.github.io/kp-apis-ADR-batching/> |
| Laatst gepubliceerde versie | <https://docs.geostandaarden.nl/api/api-strategie-mod-batching/> |
| Consultatieversie 11 maart 2026 | <https://docs.geostandaarden.nl/api/cv-st-API-Strategie-mod-batching-20260311/> |

Deze module is ontwikkeld in [Geonovum/KP-APIs](https://github.com/Geonovum/KP-APIs/tree/master/API-strategie-modules/batching);
de geschiedenis tot december 2026 is daar te vinden.

## Meedoen

Opmerkingen en voorstellen zijn welkom via de
[issues](https://github.com/Geonovum/kp-apis-ADR-batching/issues) van deze repository.

## Publiceren

1. Zet `publishDate` in [`js/config.js`](js/config.js) op de publicatiedatum.
2. Controleer in **Actions** of `Main Workflow` de melding “Publicatiegereed: ja” geeft.
3. Maak een **pre-release** om te publiceren naar <https://test.docs.geostandaarden.nl/>.
4. Maak een **release**. Er komt dan automatisch een pull request in
   [Geonovum/docs.geostandaarden.nl](https://github.com/Geonovum/docs.geostandaarden.nl/pulls).

Zie het [NL-ReSpec-template](https://github.com/Geonovum/NL-ReSpec-template) voor de volledige
instructies. De workflows in `.github/workflows/` worden centraal beheerd vanuit
[NL-ReSpec-workflows](https://github.com/Geonovum/NL-ReSpec-workflows).
