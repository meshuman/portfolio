---
title: "From forecast to action: what working on Satark showed me about decision support"
shortAnswer: "A weather forecast tells you what the sky will do. A decision support system tells you what that means for roads, farms and people, and who should act. Turning thresholds and exposure data into impact forecasts is the difference."
metaTitle: "From forecast to action: lessons from Satark"
description: "Notes from working as GIS Developer at RIMES on Satark, Nepal's central decision support system for disaster risk reduction and management."
category: geospatial
published: 2026-12-19
readingTime: 5
relatedService: geospatial
image: /images/insights/forecast-to-action.webp
imageAlt: "Terraced farmland and a village in a green Himalayan valley under a blue sky."
imageCredit: https://www.pexels.com/photo/terraced-fields-and-villages-in-the-valley-17743415/
---

While at RIMES, I worked as GIS Developer on Satark, the central decision support system for disaster risk reduction and management in Nepal. It sits on the BIPAD Portal and brings together products from the Department of Hydrology and Meteorology, regional climate centres and international forecast centres, plus vulnerability and exposure data.

What I took from it is useful for anyone building spatial tools for decisions.

## A forecast is not a decision

"Heavy rain expected" does not tell a district officer what to do. What they need to know is what the rain is likely to *do*: which roads may be cut, which farms may be affected, which settlements are exposed. Satark uses hazard triggers and thresholds to produce impact forecasts, so the question changes from "what will the weather be?" to "what should we prepare for?"

## Exposure and vulnerability are half the answer

The hazard is the same for two villages, but the impact is not. One has a steep slope and a single road, the other has neither. Mapping who and what is exposed is what turns weather data into something a planner can act on. That is the part GIS does best.

## Different users need different views

The same platform serves different sectors. Satark includes an agro-advisory system for agriculture and a road transport resilience gateway for the road network. Each takes the same forecast and answers a different question for different people. Designing those views with the users, not for them, makes the difference between a tool that is opened once and one that is opened every morning.

## Keep the logic open to experts

Thresholds are judgements. They should be written down, reviewed by experts and updated as evidence improves. A system that hides its rules cannot be corrected.

## What I carry into other work

The same pattern shows up in my work on food security monitoring and on reconstruction tracking: collect the right data, connect it to a decision, and show it to the people who must act. The place on the map changes. The method does not.

If you are planning a spatial decision tool, see my [geospatial work](/geospatial) or [talk to me](/contact).
