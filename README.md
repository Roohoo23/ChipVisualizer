# Silicon Explorer — Interactive 3D ATmega328P Architecture

**Silicon Explorer** is an interactive 3D semiconductor visualization web app—built like *Google Earth for computer chips*. This MVP explores the **ATmega328P** 8-bit AVR microcontroller (the brain of the Arduino Uno) in a 32-Lead TQFP surface-mount package.

## Features Included in MVP
1. **Interactive 3D Microcontroller**: Orbit, zoom, and pan around a realistic TQFP-32 package with 32 gull-wing metallic leads, laser-etched epoxy markings, copper die paddle, and gold wire bonds.
2. **Animated Package Decapsulation**: Smoothly lift the epoxy mold cap to expose the internal silicon die and bond wires (button or `Spacebar`).
3. **Clickable Die Floorplan**: Inspect 8 functional blocks (**32 KB Flash**, **8-bit AVR CPU Core**, **2 KB SRAM**, **1 KB EEPROM**, **Timers/PWM**, **10-bit ADC**, **Serial I/O & GPIO**, and **Clock/Power**) with cinematic camera glides and plain-English + technical info panels.
4. **Exploded CMOS Layer Stack**: Separate, inspect, solo, hide, and restore 6 semiconductor layers from the P-Type Silicon Substrate and Planar MOSFETs up through SiO₂ Dielectric/Contacts, Metal 1, Metal 2 & Vias, and Metal 3 Power Grid & Passivation.
5. **Guided Tour + Free Explore**: Step through a 6-stop cinematic walkthrough or take full manual control (including `←` / `→` arrow key stepping).

## Tech Stack
- **React 18** + **TypeScript** + **Vite**
- **Three.js** + **React Three Fiber** + **@react-three/drei**
- **Tailwind CSS** + **Framer Motion** + **Zustand** + **Lucide Icons**

## Run Locally in VS Code
1. Make sure you have **Node.js v18+** installed.
2. Unzip `silicon-explorer.zip` and open the `silicon-explorer` folder in **VS Code**.
3. Open the VS Code terminal and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build & Deploy to Vercel
```bash
npm run build
```
Push the repository to GitHub and import it into [Vercel](https://vercel.com). `vercel.json` is already configured for zero-config deployment.

## Replacing Procedural Geometry with Blender Models Later
All 3D geometry is isolated inside `src/scene/models/`:
- `ChipPackage.tsx`
- `BondWires.tsx`
- `SiliconDie.tsx`
- `SemiconductorStack.tsx`

To upgrade any model to a custom `.glb` exported from Blender, place the `.glb` file in `public/models/` and swap the procedural meshes with `useGLTF('/models/your-model.glb')` from `@react-three/drei`.

## Engineering Note
All specifications (32 KB Flash, 2 KB SRAM, 1 KB EEPROM, 8-bit AVR RISC core, 10-bit ADC, TQFP-32 package, ~350 nm planar CMOS) are grounded in the Microchip ATmega328P specification. Spatial proportions and 3D layer heights are intentionally simplified so every structure is clearly inspectable in real time.
