# Shibuya at Christmas

**A walkable Shibuya on a December night, in your browser. Nothing to install, no sign-up.**

### ▶ [Walk in: shibuya.at-christmas.workers.dev](https://shibuya.at-christmas.workers.dev/)

[![Walking over the scramble crossing at night](docs/crossing.gif)](https://shibuya.at-christmas.workers.dev/)

The clock on the big screen shows real Tokyo time. When it strikes midnight on New Year's Eve, the fireworks start.

| | |
|---|---|
| ![A wet street corner with a crowd and a train](docs/corner.jpg) | ![An alley full of lanterns](docs/alley.jpg) |
| ![The Christmas tree on the plaza](docs/tree.jpg) | ![Inside the ramen shop](docs/ramen.jpg) |
| ![The crossing in the snow](docs/snow.jpg) | ![The crossing in the rain](docs/rain.jpg) |

## What you can do

- Cross with the crowd when the light turns green
- Step into 97 shops: eat ramen, read manga, have your fortune told, sit down for a coffee
- Ride a taxi or a bus, take the lift up Rokka Tower, fly over the crossing by helicopter
- Play the machines in the arcade
- Change the weather to snow or rain, hang a wish on the tree, set off the fireworks
- Put your own message on the big screens

**Keys:** W A S D to walk, Shift to run, mouse to look, E to use things, Q for things to do. On a phone, drag to look around and use *Things to do* to get about.

## How it is made

- **Blender** for the city: buildings, shops, signs, trees and street furniture, with the light on every surface calculated in Cycles and baked in.
- **three.js** with a renderer of its own for **WebGPU**. Browsers without WebGPU get a WebGL version of the same city.
- **Wet streets** are a real second view of the city from below, blurred by how rough each bit of ground is.
- **The crowd** finds its own way: people wait at red lights, get on and off buses, walk into shops and sit down.
- **The wind** that carries rain and snow also moves the trees, together with their fairy lights.
- **No automatic drop in quality** on slower computers, so a good graphics card helps.

This repository holds this page, not the source code.

## Credits

It is an original district inspired by Shibuya. Every shop, brand, building name and advert is invented. People, cars and materials by others are listed with their licences in the [credits](https://shibuya.at-christmas.workers.dev/credits.txt). The songs are not covered by any licence here and may not be reused.

If you enjoyed the walk, a ⭐ helps others find it.
