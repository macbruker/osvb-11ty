---
title: Om klubben
description: 'Oslo Sandvolleyballklubb organiserer turneringer og treninger for nybegynnere, etablerte og proffe spillere som vil ha et morsomt og sosialt forhold til sandvolleyball.'
media: '/_assets/images/wilson.webp'
permalink: '/om-klubben/'
layout: default.njk
---

Vi har som mål å legge til rette for et voksende sandvolleyballmiljø i Oslo. Vi brenner for å organisere [turneringer](#) og [treninger](#) for både etablerte spillere og nybegynnere. Alle som vil ha et morsomt og sosialt forhold til en flott idrett!

<ul class="panellist">
{% for entry in collections.klubben | sort(false, false, "data.order") %}
  <li class="panel">
    <a href="{{ entry.url }}">{{ entry.data.title }}</a>
  </li>
{% endfor %}
</ul>

## Vi ser etter flere som vil bidra
Hvor mange OSVB-ere trenger du for å organisere et stadig bedre tilbud til en stadig større klubb? Ikke vet vi, men vi vet at vi aldri kan få for mange flinke folk! Dette er [noe av det du kan bidra med](#).

Ris, ros, spørsmål, gode og dårlige forslag kan rettes til [post@osvb.no](#). Vi kan også kontaktes på [Facebook](#).

