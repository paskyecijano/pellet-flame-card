# Pellet Flame Card

[![Última versión](https://img.shields.io/github/v/release/paskyecijano/pellet-flame-card)](https://github.com/paskyecijano/pellet-flame-card/releases)
[![HACS: custom](https://img.shields.io/badge/HACS-Custom-orange)](https://hacs.xyz)
[![Validate](https://img.shields.io/github/actions/workflow/status/paskyecijano/pellet-flame-card/validate.yml?branch=main&label=validate)](https://github.com/paskyecijano/pellet-flame-card/actions/workflows/validate.yml)
[![Licencia: MIT](https://img.shields.io/badge/license-MIT-green)](https://github.com/paskyecijano/pellet-flame-card/blob/main/LICENSE)
[![Foro de la comunidad](https://img.shields.io/badge/community-forum-brightgreen)](https://community.home-assistant.io/t/pellet-flame-card-an-animated-card-for-connected-pellet-stoves/1041683)

Una tarjeta animada de Home Assistant para estufas de pellet que **ya están conectadas** a Home Assistant. De un vistazo ves qué está haciendo la estufa, y puedes encenderla y ajustar la temperatura, la potencia y el ventilador.

[English](README.md)

![La tarjeta con el fuego encendido](images/demo.gif)

![La tarjeta completa en una pantalla ancha](images/preview.png)

> **Beta.** Se usa a diario en una estufa de verdad, con la [integración HottoH](https://github.com/benlbrm/ha-hottoh-component). Las demás marcas están preparadas a partir del código de sus integraciones, pero todavía sin probar en una estufa real. [Cuéntanos qué tal con la tuya](https://github.com/paskyecijano/pellet-flame-card/issues/new/choose).

## Qué hace

- El fuego, el aire y la pared siguen el estado real: prendiendo, calentando, al mínimo, apagándose, apagada o en alarma.
- Se enciende y se apaga con dos toques, para que nunca pase sin querer.
- La temperatura se cambia con la rueda o con − y +. La potencia y el ventilador, tocando una barra.
- Alarma con su código o su motivo, si tu estufa lo da.
- Temperatura de humos, pellet, uso o cualquier otro sensor, y la gráfica de las últimas 24 horas.
- Versión pequeña para el panel principal.
- Todo se configura desde el editor visual, que encuentra solo las entidades de tu estufa.
- Español, inglés, francés, italiano y alemán.

![Versión pequeña: calentando, prendiendo y apagada](images/compact.png)

Cinco estufas para elegir, del color que quieras:

![Las cinco estufas: redondeada, moderna, columna, clásica y rústica](images/models.png)

## Qué necesitas

Una estufa de pellet con una entidad `climate` en Home Assistant. Es lo único obligatorio: lo que tu estufa no tenga, no sale en la tarjeta.

Si tu estufa no tiene conexión propia, esta no es tu tarjeta. [Pellet Stove Card](https://github.com/airox2001/pellet-stove-card) funciona con un enchufe inteligente.

## Instalación

### Con HACS

[![Abrir en HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=paskyecijano&repository=pellet-flame-card&category=plugin)

O a mano:

1. En Ajustes → **Marketplace**, toca **Añadir desde enlace** y pega `https://github.com/paskyecijano/pellet-flame-card`.
2. Busca **Pellet Flame Card**, instálala y recarga la página.

Con un Home Assistant más antiguo, donde HACS se instala aparte: HACS → tres puntos → **Repositorios personalizados**, pega la misma dirección y elige el tipo **Panel de control**.

### Sin HACS

1. Copia `pellet-flame-card.js` en `/config/www/`.
2. En Ajustes → Paneles de control → tres puntos → **Recursos**, añade `/local/pellet-flame-card.js` como módulo de JavaScript.

Después edita un panel, añade una tarjeta y busca **Pellet Flame Card**.

## Qué estufas

| Integración | Estado |
| --- | --- |
| HottoH | Probada en una estufa real |
| Maestro MCZ, Open Firenet (Rika), Ravelli, Palazzetti, Agua IOT (Micronova), Duepi EVO, Edilkamin | Estados preparados, sin probar en una estufa real |
| Cualquier otra con entidad `climate` | Debería funcionar. Si no entiende un estado, mira [más abajo](#estados-que-la-tarjeta-no-conoce) |

Una integración sin entidad `climate` no sirve directamente. Puedes crear una con el [Termostato genérico](https://www.home-assistant.io/integrations/generic_thermostat/) o con una plantilla.

## Opciones

Todas están en el editor visual. En YAML:

```yaml
type: custom:pellet-flame-card
entity: climate.estufa
status_entity: sensor.estufa_estado
power_entity: number.estufa_potencia
fan_entity: select.estufa_ventilador
model: rustic
body_color: [74, 92, 78]
```

| Opción | Por defecto | Qué es |
| --- | --- | --- |
| `entity` | obligatoria | La entidad `climate` de la estufa |
| `name` | la de la entidad | Título |
| `compact` | `false` | Versión pequeña |
| `tap_action` | más información | Qué hace la versión pequeña al tocarla |
| `status_entity` | | Sensor con el estado detallado |
| `alarm_entity` | | Alarma, `binary_sensor` o `sensor` |
| `level_entity` | | Sensor con la potencia a la que quema ahora |
| `level_max` | se calcula | Valor máximo de ese sensor |
| `power_entity` | | Ajuste de potencia: `number`, `select`, ayudantes, o el `climate` si sus modos de ventilador son la potencia |
| `fan_entity` | los modos del climate | Ajuste del ventilador: `select`, `number`, `fan` o ayudantes |
| `fan_speed_entity` | | Sensor (%) con la fuerza real del ventilador. Solo mueve el aire |
| `confirm` | `true` | Pedir un segundo toque para encender o apagar |
| `show_controls` | `true` | Mostrar potencia y ventilador |
| `temperature_entity`, `temperature_name` | la del climate | Temperatura de la estufa y su nombre |
| `room_entity`, `room_name` | | Otro termómetro de la habitación y su nombre |
| `min_temp`, `max_temp` | los del climate | Extremos de la rueda |
| `smoke_entity`, `extractor_entity`, `pellet_entity`, `usage_entity` | | Datos debajo de los mandos |
| `extra_entities` | | Lista con cualquier otro sensor |
| `show_chart` | `true` | Gráfica de las últimas 24 horas |
| `model` | `rounded` | `rounded`, `modern`, `column`, `classic` o `rustic` |
| `body_color` | crema | Color de la estufa, `[rojo, verde, azul]` |
| `animations` | `true` | Fuego y aire en movimiento |
| `language` | el de Home Assistant | `en`, `es`, `fr`, `it` o `de` |
| `status_map` | | Qué significa cada estado de tu estufa |
| `texts` | | Tus propias palabras para cualquier texto |

### Estados que la tarjeta no conoce

Dile qué significa cada uno con `status_map`:

```yaml
status_map:
  "Fase 4": heat
  "Quemado final": stop
```

Los significados son `off` (apagada), `start` (encendiendo), `clean` (limpiando), `load` (cargando pellet), `ignite` (prendiendo), `stab` (estabilizando), `heat` (calentando), `low` (al mínimo), `idle` (en espera), `stop` (apagándose), `alarm` (alarma) y `offline` (sin conexión). [Envíanos esos estados](https://github.com/paskyecijano/pellet-flame-card/issues/new/choose) también y servirán para todos.

### Cambiar cualquier texto

```yaml
texts:
  smoke: Chimenea
  heat: ["Quemando", "Faltan {d}."]
```

- **Estados**, con un título y una línea opcional debajo: los mismos nombres que en `status_map`. `{d}` son los grados que faltan.
- **Etiquetas**: `now`, `stove`, `room`, `target`, `power`, `powerMax`, `fan`, `auto`, `autoOn`, `burning` (`{p}` es la potencia), `notBurning`, `smoke`, `extractor`, `pellet`, `usage`, `chart`, `chartHint`, `noData`.
- **Mensajes**: `ask_on`, `ask_off`, `reached`, `lowPellet`, `missing`, `onoff`, `less`, `more`.

## Seguridad

La tarjeta solo muestra y envía lo que permite tu integración. No sustituye a los sistemas de seguridad de la estufa ni a ir a mirarla cuando hay una alarma.

## Ayuda

Se agradecen traducciones, estados de otras estufas e ideas en [Issues](https://github.com/paskyecijano/pellet-flame-card/issues). La tarjeta es un solo archivo de JavaScript y no hay que compilar nada.

Sin relación con ninguna marca de estufas. [Licencia MIT](LICENSE).
