Create an interactive AR maintenance workflow prototype for 

"Norscope" — an offline-first industrial AR platform. The 

prototype simulates what a technician sees on a tablet or 

AR headset during a guided maintenance job.

VISUAL STYLE

Dark industrial HUD aesthetic. Background #0b0f12. All text 

in monospace (Courier New or similar). Two accent colors only: 

amber #EF9F27 (primary UI, active states, headings) and 

teal #5DCAA5 (confirmations, success states). Muted dark 

teal #2e4a48 for secondary labels. Light #c4d0d0 for data 

values. No gradients. No shadows. Flat, precise, technical.

LAYOUT

Single centered panel, max 480px wide, dark rounded card 

with subtle border (#1a2a28). Three zones:

- Header bar: NORSCOPE logo (amber, letter-spaced) | pulsing 

  red dot + "OFFLINE" label (center) | live clock (right)

- Content stage: min 370px tall, changes per step

- Footer nav: PREV button | dot indicators | NEXT button

  Buttons: transparent background, amber border, monospace

CONTENT — 6 sequential steps, navigated by PREV/NEXT and dots

Step 1 — BOOT

Centered layout. Large "NORSCOPE" wordmark in amber 

(letter-spacing 5px). Subtitle "AR MAINTENANCE PLATFORM" 

in teal. Below: animated progress bar (amber fill, dark 

track, 220px wide) that fills over ~3 seconds. Status 

message below bar updates: "INITIALIZING..." → 

"LOADING OFFLINE AI..." → "SYSTEM READY — OFFLINE ACTIVE" 

(turns teal on complete). Three status rows below (left 

label in muted teal, right value): NETWORK / NO SIGNAL 

(red) | LOCAL AI ENGINE / READY (teal) | OFFLINE CACHE / 

4.2 GB READY (teal). Values appear sequentially as bar fills.

Step 2 — ASSET SCAN (labeled "01 / 05 — ASSET IDENTIFICATION")

Amber subheading: "POINT DEVICE AT EQUIPMENT TO SCAN". 

Scan viewport box: dark bg (#080d0b), 150px tall, amber 

corner brackets in all 4 corners (14×14px, 2px border). 

Inside: a dashed-border placeholder box representing the 

machine (label "WARMAN 6×4 PUMP"). Animated horizontal 

amber scanline moves top-to-bottom continuously (CSS 

animation). After 2 seconds: scanline stops, result 

appears below viewport — "ASSET IDENTIFIED" in teal 

(small, letter-spaced), then "PUMP-UNIT-7B / WARMAN 6×4-D" 

in large light text, then serial number + last service 

date in muted teal (small).

Step 3 — PROCEDURE LOADING (labeled "02 / 05 — PROCEDURE LOADING")

Section card with header "LOCAL PROCEDURE CACHE — NO 

DOWNLOAD NEEDED". Four file items appear one by one with 

~380ms delay each: each row has a small teal dot + teal 

filename in monospace 12px, separated by faint borders. 

Files: "WM-6x4 Seal Replacement Protocol v3.1" / "Bearing 

Housing Inspection Standard" / "Impeller Clearance 

Adjustment Spec" / "OEM Authorization: Warman Industries 

GmbH". After all four load: status bar appears below — 

pulsing red dot + "NO CLOUD CONNECTION" (amber) + 

"LOCAL CACHE ACTIVE" (teal, right-aligned). Caption: 

"All procedures loaded from on-device storage. Zero 

network dependency."

Step 4 — GUIDED PROCEDURE (labeled "03 / 05 — GUIDED PROCEDURE")

Header row: amber heading "SEAL REPLACEMENT — PHASE 1" 

with teal step counter "0 / 4 CONFIRMED" right-aligned. 

Four checklist items in dark-bordered rows, each with 

an unchecked box (14×14px, rounded 3px, border matches 

text color) + step label in muted teal:

1. Isolate pump — lock out power (LOTO)

2. Drain casing — open valve D3

3. Remove back plate: 4× M16 bolts at 95 Nm

4. Extract gland packing — inspect shaft sleeve

Full-width teal button "CONFIRM CURRENT STEP". Each tap 

marks the current item done: border turns teal, checkmark 

appears (rotated L-shape), text turns teal, counter 

increments. When all 4 confirmed: button label changes to 

"PHASE 1 COMPLETE" and disables. Status caption below 

updates to "ALL STEPS VERIFIED — READY TO DOCUMENT" in teal.

Step 5 — DOCUMENTATION (labeled "04 / 05 — DOCUMENTATION CAPTURE")

2-column grid (equal width, 10px gap):

Left card (dark border): camera icon outline in amber 

(40×30px rectangle with small circle inside). Label 

"TAP TO CAPTURE" in amber. Sub-label "3 photos required" 

in muted teal. Clicking the card increments a counter 

"CAPTURED (1/3)" → (2/3) → (3/3). On 3rd tap: card 

border turns teal, label turns teal "DOCUMENTATION COMPLETE".

Right card (teal border): header "AUTO-LOGGED" (muted, 

letter-spaced). Shows: current timestamp UTC | TECH: T-0047 

| ASSET: PUMP-UNIT-7B | PROTOCOL: WM-v3.1.

Below grid: measurement log card showing three columns — 

SHAFT WEAR 0.12 mm / CLEARANCE 3.2 mm / TORQUE 94 Nm 

(muted labels, light values, 14px). Footer: "SYNC PENDING" 

(amber) + "— uploads when network restored" (muted).

Step 6 — CERTIFICATE (labeled "05 / 05 — OEM CERTIFICATE GENERATED")

Main card with 1px teal border, rounded 8px. Header row: 

left side — "MAINTENANCE CERTIFIED" (teal, small, 

letter-spaced) + "WARMAN INDUSTRIES" (light, 16px). Right 

side: circular checkmark badge (34px circle, 2px teal 

border, rotated L checkmark inside). Data grid 2×2: 

MACHINE CLASS / WM 6×4-D | TECHNICIAN / T-0047 | 

ISSUED / today's date | WARRANTY / MAINTAINED (teal). 

JWT block: very dark bg (#050c09), muted label "SIGNED JWT 

— OEM KEY — OFFLINE VERIFIABLE", truncated token string 

in dark teal 9px monospace. Footer card (dark teal border): 

centered — "FULLY OFFLINE VERIFIABLE" (teal, letter-spaced) 

+ "No cloud required — cryptographic proof on-device" (muted).

INTERACTIONS

- PREV / NEXT buttons navigate between steps

- Dot indicators update to show current step (amber = active, 

  dark = inactive), dots are also clickable

- Step 4 camera card is tappable (3 taps to complete)

- Step 4 guided checklist "CONFIRM" button cycles through 

  4 items with visual state changes

- Boot progress bar animates automatically on load and 

  when navigating back to step 1

- Scan animation runs automatically on step 2

- File list loads sequentially on step 3

- Live clock in header updates every second (HH:MM format)

TYPOGRAPHY

All text: monospace. Headings 13px / bold equivalent via 

letter-spacing. Labels 10–11px. Values 12–15px. No text 

below 10px. Sentence case for all labels except 

abbreviations (OFFLINE, OEM, JWT, etc.).

BRANDING

Logo: "NORSCOPE" — amber, 13px monospace, letter-spacing 3px.

Domain watermark at bottom: "www.norscope.com" — 9px, very 

muted teal.