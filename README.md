# UK Transit Open Data (2026)

Machine-readable reference datasets and TypeScript helpers maintained by [**UKTimetable**](https://uktimetable.com) for UK public transport developers and commuters.

## What's Inside

| File | Description | Live Reference |
| --- | --- | --- |
| `data/uk-fares-2026.json` | 2026 contactless/Oyster daily caps (TfL London Zones 1–6 & Nov 2026 `£1.85` bus fare), Manchester Metrolink / Bee Network, and West Midlands Metro | [London Fares](https://uktimetable.com/london/fares-and-tickets) · [Manchester Fares](https://uktimetable.com/manchester/fares-and-tickets) · [Birmingham Fares](https://uktimetable.com/birmingham/fares-and-tickets) |
| `data/delay-repay-operators.json` | Official Delay Repay scheme thresholds (`DR15`, `DR30`, `DR60`), claim windows, and claim portal URLs across UK rail operators | [UK Delay Repay Directory](https://uktimetable.com/delay-repay) |
| `data/tfl-canonical-station-aliases.json` | Canonical slug alias map resolving TfL Unified API duplicate NaPTAN/HUB StopPoints (`euston-ubeus`, `victoria-ubvic`, `stratford-1`, etc.) | [London Stations](https://uktimetable.com/london/stations) |
| `src/normalizeStationSlug.ts` | Zero-dependency TypeScript helper for station slug deduplication, bus-pole filtering (`490...`), and Greater London bounding-box checks | [Victoria Line Example](https://uktimetable.com/london/line/victoria) |

---

## Why TfL Station Deduplication Matters

When querying Transport for London's Unified API (`/StopPoint`), major interchanges frequently return multiple overlapping records (for example, `940GZZLUEUS` for Euston Underground vs `910GEUSTON` / `HUBEUS` for National Rail, generating URLs like `euston-ubeus` or `london-euston`, while retaining legitimate distinct terminal names such as `heathrow-terminal-4` and `heathrow-terminals-2-3`).

```ts
import {
  normalizeTflStationSlug,
  isTflBusPoleStop,
} from "./src/normalizeStationSlug";

normalizeTflStationSlug("euston-ubeus"); // -> "euston"
normalizeTflStationSlug("victoria-ubvic"); // -> "victoria"
normalizeTflStationSlug("heathrow-terminal-4"); // -> "heathrow-terminal-4"

isTflBusPoleStop({ id: "490008660N", modes: ["bus"] }); // -> true
```

## 2026 UK Daily Fare Caps Summary (`data/uk-fares-2026.json`)

* **London Zones 1–2:** `£8.90` daily cap (`£10.50` Z1–3, `£12.80` Z1–4, `£16.30` Z1–6)
* **London Bus & Tram:** `£1.85` Hopper single, `£5.55` daily cap
* **Night Tube lines:** Central, Jubilee, Northern, Piccadilly, Victoria
* **Greater Manchester Metrolink:** `£4.30` Zones 1–2 daily cap, `£7.10` All Zones cap
* **West Midlands Metro:** `£3.60` Zone 1 day, `£5.90` Off-Peak All Zones, `£7.60` All Zones 1-Day

## Attribution & Data Sources

* Powered by Transport for London (TfL) Open Data, TfGM / Bee Network, and Transport for West Midlands public fare publications.
* UKTimetable is an independent web timetable platform and is not officially affiliated with TfL, TfGM, TfWM, or National Rail.

## License

[MIT](./LICENSE) © 2026 [UKTimetable](https://uktimetable.com)
