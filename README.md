<div align="center">

# Dhaka Metro Simulator

**ঢাকা মেট্রোরেল** · MRT Line 6 · 16 stations · 20.1 km

[**▶ Play in your browser**](https://dhaka-metro-by-shoaib.nutmegsnapdragon4.chatgpt.site) &nbsp; · &nbsp; [Controls](#controls) &nbsp; · &nbsp; [Run locally](#run-locally)

[![A green and silver metro train at Uttara North, with Uttara University across the water](uttara-north.jpg)](https://dhaka-metro-by-shoaib.nutmegsnapdragon4.chatgpt.site)

*Uttara North · উত্তরা উত্তর*

</div>

Drive from **Uttara North to Motijheel** in a pixel-art version of Dhaka. Watch the lakeside skyline give way to Mirpur’s apartment blocks, pass the university district, then turn around for the ride home.

## Your first trip

- **Take the controls.** Tap **Power** to leave the station. Each tap adds one notch. The train brakes automatically as you approach the platform. Open and close the doors before departing again.
- **Enjoy the view.** Select **Auto** to let the train handle driving and boarding. Open the sun menu to try a rainy commute, a sunset ride, or a night run at up to 8× speed.
- **Start anywhere.** Open **Route** to jump to a station. Look for Uttara University across the first three stops and Bengali and English signs at every platform.

## Controls

| Key | Action |
| --- | --- |
| <kbd>W</kbd> / <kbd>S</kbd> | Raise or lower the power setting. Zero coasts, negative settings brake. |
| <kbd>D</kbd> | Open or close the doors at a platform |
| <kbd>Space</kbd> | Apply the emergency brake |
| <kbd>H</kbd> | Sound the horn |
| <kbd>A</kbd> | Toggle automatic driving |
| <kbd>R</kbd> | Choose a starting station |
| <kbd>P</kbd> / <kbd>M</kbd> | Pause or resume / toggle sound |

On a touchscreen, use the dashboard buttons. Open **?** to restart or reverse direction at an intermediate station.

## Run locally

Download the repository ZIP, extract it, and open `index.html` in a modern browser. The simulator runs offline without a build step or external packages.

| File | What it does |
| --- | --- |
| [index.html](index.html) | Dashboard, route display, and responsive layout |
| [game.js](game.js) | Train movement, station stops, controls, and audio |
| [art.js](art.js) | Canvas rendering, train artwork, scenery, and weather |
| [details.js](details.js) | Platform architecture, bilingual signs, and Uttara University |

---

Made by [**Shoaib**](https://github.com/mrshoaibxbd). This independent simulation follows the MRT Line 6 station order. Scenery, distances, and train behavior are stylized for gameplay.
