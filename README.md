# Silicon Explorer v2 — Interactive 3D ATmega328P Architecture

**Silicon Explorer** is an interactive 3D semiconductor visualization web app built like *Google Earth for computer chips*, modeling the **ATmega328P** (Arduino Uno) microcontroller in a 32-Lead TQFP package.

## What's New in v2
- **Simple vs. Technical Toggle**: Beginner-friendly everyday analogies (*Recipe Book*, *Chef*, *Kitchen Counter*, *Metronome*) alongside full datasheet specs.
- **Code-to-Silicon Signal Tracer**: Click real Arduino one-liners (`digitalWrite(13, HIGH)`, `analogRead(A0)`, `EEPROM.write(0, 42)`, `analogWrite(9, 128)`) to watch glowing 3D energy pulses travel across the die and out the matching gold bond wire and pin.
- **Interactive 32-Pin Pinout & Bond Wire Map**: Hover or click any gull-wing leg to see its ATmega328P datasheet name, Arduino Uno label, and highlight its exact gold bond wire and internal silicon block.
- **Real-World Scale Comparator**: Visually compare the 7×7 mm TQFP-32 package to a U.S. penny, and the ~350 nm MOSFET gate to a red blood cell and human hair.
- **Interactive Cross-Section Slicer**: Slice vertically through the epoxy lid, copper paddle, silicon die, and bond wires in real time.
- **Subtle Post-Processing Bloom + Thermal Activity Overlay**: Soft glow on active signals and a conceptual thermal-camera view in Die Floorplan mode.

## Run Locally & Deploy
```bash
npm install
npm run dev
```
Push to GitHub to auto-deploy on Vercel.
