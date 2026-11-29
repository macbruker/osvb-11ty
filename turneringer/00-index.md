---
title: Turneringsinfo
permalink: '/turneringer/'
eleventyExcludeFromCollections: true
---

Det du trenger å vite om våre nasjonale, regionale og andre sosiale turneringer.

## Nasjonale og regionale turneringer
For å spille NorgesTour (NT), RegionalTour (RT) og NM må du ha lisens. Logg inn med din egen profil på [Min Idrett](https://www.minidrett.no/lisens?sports=158) og velg riktig sandvolleyballisens. NVBF sine sider har oversikt over [nasjonale og regionale turneringer](https://volleyball.no/norgestour/).


## Sosiale turneringer
Treninger og andre sosiale turneringer krever ikke lisens, men anbefales på grunn av forsikringsdekning. Du må være medlem i Oslo Sandvolleyballklubb i alle sosiale turneringer bortsett fra Challenger. 

Finn en turnering i [kalenderen vår](/kalender) og meld deg på!

### Turneringsformatene

{% for tournament in collections.turneringer %}
<details class="panel">
  <summary>{{ tournament.data.title }}</summary>
  <div>
    {{ tournament.templateContent | safe }}
  </div>
</details>
{% endfor %}

{# 
{% for tournament in collections.turneringer %}
  <article class="panel">
    <a href="{{ tournament.url }}">{{ tournament.data.title }}</a>
  </article>
{% endfor %}
#}

## Påmelding og priser
Påmeldingen åpner vanligvis noen dager før turneringen, og det er førstemann til mølla. 

| Turnering         | Pris                      |
| :-----------------| :------------------------ |
| Challenger        | **kr. 200,-** per lag     |
| King of the Court | **kr. 200,-** per lag     |
| King & Queen      | **kr. 100,-** per spiller |
| Klubbturnering.   | **kr. 200,-** per lag     |
| Mixturnering      | **kr. 200,-** per lag     |
| Serie A           | **kr. 100,-** per spiller |

Betales gjøres ved påmelding. Husk fullt navn!

## Venteliste
Dersom turneringen er full, kan du melde deg på venteliste ved å sende en melding til oppsatt turneringsleder. Unntaket er Serie A hvor ventelista legges ut på [Facebook-siden til Serie A](https://www.facebook.com/share/g/15Z96DNM5w/). 

På turneringer med lagvis påmelding, må du inkludere navn på makker når du melder seg på venteliste.

## Avmelding og refusjon
Påmeldning er bindende, og refusjon utbetales kun unntaksvis. 

**Gi beskjed dersom dere blir forhindret fra å delta!** Vi har ofte folk på venteliste som gjerne vil ha den ledige plassen. 

Det skaper trøbbel i kampoppsettene dersom noen ikke møter opp, og det blir mindre spilletid til de som stiller. 

Alle avmeldinger skal sendes så tidlig som mulig til oppsatt turneringsleder eller til Vilde på 95 19 42 28. 
