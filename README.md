# Pellet Flame Card

[![Latest release](https://img.shields.io/github/v/release/paskyecijano/pellet-flame-card)](https://github.com/paskyecijano/pellet-flame-card/releases)
[![HACS: custom](https://img.shields.io/badge/HACS-Custom-orange)](https://hacs.xyz)
[![Validate](https://img.shields.io/github/actions/workflow/status/paskyecijano/pellet-flame-card/validate.yml?branch=main&label=validate)](https://github.com/paskyecijano/pellet-flame-card/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](https://github.com/paskyecijano/pellet-flame-card/blob/main/LICENSE)
[![Community forum](https://img.shields.io/badge/community-forum-brightgreen)](https://community.home-assistant.io/t/pellet-flame-card-an-animated-card-for-connected-pellet-stoves/1041683)

An animated Home Assistant card for pellet stoves that are **already connected** to Home Assistant. See at a glance what the stove is doing, and turn it on, set the temperature, the power and the fan.

[Español](README.es.md)

![The card with the fire burning](images/demo.gif)

![The full card on a wide screen](images/preview.png)

> **Beta.** Used every day on one real stove, with the [HottoH integration](https://github.com/benlbrm/ha-hottoh-component). Other brands are prepared from the code of their integrations, but not tested on a real stove yet. [Tell us how it goes with yours](https://github.com/paskyecijano/pellet-flame-card/issues/new/choose).

## What it does

- The fire, the air and the wall follow the real state: lighting, heating, low flame, shutting down, off, alarm.
- Turn on and off with two taps, so that it never happens by accident.
- Drag the dial or use − and + for the temperature. Tap a bar for the power or the fan.
- Alarm with its code or reason, if your stove reports it.
- Smoke temperature, pellets, usage or any other sensor, and a chart of the last 24 hours.
- A small version for your main dashboard.
- Everything is set up in the visual editor, which finds the entities of your stove by itself.
- English, Spanish, French, Italian and German.

![Small version: heating, lighting and off](images/compact.png)

Five stoves to choose from, in any colour:

![The five stoves: rounded, modern, column, classic and traditional](images/models.png)

## What you need

A pellet stove with a `climate` entity in Home Assistant. That is the only required thing: whatever your stove does not have is left out of the card.

If your stove has no connection of its own, this is not your card. [Pellet Stove Card](https://github.com/airox2001/pellet-stove-card) works with a smart plug instead.

## Install

### With HACS

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=paskyecijano&repository=pellet-flame-card&category=plugin)

Or by hand:

1. In Settings → **Marketplace**, tap **Add from link** and paste `https://github.com/paskyecijano/pellet-flame-card`.
2. Look for **Pellet Flame Card**, install it and reload the page.

With an older Home Assistant, where HACS is installed apart: HACS → three dots → **Custom repositories**, paste the same address and choose the type **Dashboard**.

### Without HACS

1. Copy `pellet-flame-card.js` to `/config/www/`.
2. In Settings → Dashboards → three dots → **Resources**, add `/local/pellet-flame-card.js` as a JavaScript module.

Then edit a dashboard, add a card and look for **Pellet Flame Card**.

## Which stoves

| Integration | State |
| --- | --- |
| HottoH | Tested on a real stove |
| Maestro MCZ, Open Firenet (Rika), Ravelli, Palazzetti, Agua IOT (Micronova), Duepi EVO, Edilkamin | States prepared, not tested on a real stove |
| Any other with a `climate` entity | Should work. If a state is not understood, see [below](#states-that-the-card-does-not-know) |

An integration without a `climate` entity does not work directly. You can make one with [Generic thermostat](https://www.home-assistant.io/integrations/generic_thermostat/) or a template.

## Options

All of them are in the visual editor. In YAML:

```yaml
type: custom:pellet-flame-card
entity: climate.stove
status_entity: sensor.stove_status
power_entity: number.stove_power
fan_entity: select.stove_fan
model: rustic
body_color: [74, 92, 78]
```

| Option | Default | What it is |
| --- | --- | --- |
| `entity` | required | The `climate` entity of the stove |
| `name` | from the entity | Title |
| `compact` | `false` | Small version |
| `tap_action` | more info | What the small version does when tapped |
| `status_entity` | | Sensor with the detailed state |
| `alarm_entity` | | Alarm, `binary_sensor` or `sensor` |
| `level_entity` | | Sensor with the power the stove is burning at now |
| `level_max` | guessed | Highest value of that sensor |
| `power_entity` | | Power setting: `number`, `select`, helpers, or the `climate` if its fan modes are the power |
| `fan_entity` | fan modes of the climate | Fan setting: `select`, `number`, `fan` or helpers |
| `fan_speed_entity` | | Sensor (%) with the real fan output. It only moves the air |
| `confirm` | `true` | Ask for a second tap before turning on or off |
| `show_controls` | `true` | Show power and fan |
| `temperature_entity`, `temperature_name` | from the climate | Temperature of the stove, and its label |
| `room_entity`, `room_name` | | Another thermometer in the room, and its label |
| `min_temp`, `max_temp` | from the climate | Ends of the dial |
| `smoke_entity`, `extractor_entity`, `pellet_entity`, `usage_entity` | | Data under the controls |
| `extra_entities` | | List with any other sensors |
| `show_chart` | `true` | Chart of the last 24 hours |
| `model` | `rounded` | `rounded`, `modern`, `column`, `classic` or `rustic` |
| `body_color` | cream | Colour of the stove, `[red, green, blue]` |
| `animations` | `true` | Moving fire and air |
| `language` | from Home Assistant | `en`, `es`, `fr`, `it` or `de` |
| `status_map` | | Meaning of the states of your stove |
| `texts` | | Your own words for any text |

### States that the card does not know

Tell it what each one means with `status_map`:

```yaml
status_map:
  "Phase 4": heat
  "Final burn": stop
```

The meanings are `off`, `start`, `clean`, `load`, `ignite`, `stab`, `heat`, `low`, `idle`, `stop`, `alarm` and `offline`. Please [send us those states](https://github.com/paskyecijano/pellet-flame-card/issues/new/choose) too, so that they work for everyone.

### Change any text

```yaml
texts:
  smoke: Flue
  heat: ["Burning", "{d} to go."]
```

- **States**, with a title and an optional line below: the same names as in `status_map`. `{d}` is the degrees left.
- **Labels**: `now`, `stove`, `room`, `target`, `power`, `powerMax`, `fan`, `auto`, `autoOn`, `burning` (`{p}` is the power), `notBurning`, `smoke`, `extractor`, `pellet`, `usage`, `chart`, `chartHint`, `noData`.
- **Messages**: `ask_on`, `ask_off`, `reached`, `lowPellet`, `missing`, `onoff`, `less`, `more`.

## Safety

The card only shows and sends what your integration allows. It does not replace the safety systems of the stove, nor looking at it when there is an alarm.

## Help

Translations, states of other stoves and ideas are welcome in [Issues](https://github.com/paskyecijano/pellet-flame-card/issues). The card is a single JavaScript file with nothing to build.

Not related to any stove brand. [MIT License](LICENSE).
