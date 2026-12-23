import { DieRegion, GuidedStop, SemiconductorLayer, CameraPose } from '../types/chip';

export const CHIP_METADATA = {
  name: 'ATmega328P',
  subtitle: '8-Bit AVR Microcontroller (Arduino Uno Architecture)',
  packageType: '32-Lead TQFP (7 × 7 mm)',
  processNode: '~350 nm Planar CMOS + Embedded Flash',
  clockSpeed: '16 MHz (up to 20 MHz)',
  voltage: '1.8 V – 5.5 V',
  disclaimer:
    'Architectural blocks and CMOS stack layers are technically grounded in the Microchip ATmega328P specification, using simplified 3D proportions and layouts for clear interactive exploration.',
};

export const DEFAULT_CAMERAS: Record<'package' | 'architecture' | 'layers', CameraPose> = {
  package: {
    position: [5.4, 4.4, 5.8],
    target: [0, 0.1, 0],
  },
  architecture: {
    position: [0.0, 4.5, 3.6],
    target: [0, 0.18, 0],
  },
  layers: {
    position: [4.6, 3.4, 4.8],
    target: [0, 1.35, 0],
  },
};

export const DIE_REGIONS: DieRegion[] = [
  {
    id: 'flash',
    name: '32 KB Flash Program Memory',
    shortName: '32KB Flash',
    category: 'Memory',
    color: '#0ea5e9',
    accentHex: '#38bdf8',
    thermalColor: '#f59e0b',
    thermalTempC: 44,
    position: [-0.62, -0.58],
    size: [1.38, 0.92],
    analogy: {
      title: 'The Recipe Book',
      explanation:
        'Just like a printed cookbook stays on your shelf even when the kitchen lights are off, Flash permanently stores your Arduino sketch even after you unplug the USB cable.',
    },
    summary:
      'Stores your Arduino sketch permanently, even after power is turned off. On a real microcontroller die, Flash is the largest, most uniform grid you see under a microscope.',
    details: [
      'Uses floating-gate MOSFET cells that trap tiny electrical charges to remember 1s and 0s without power.',
      'Divided into an Application section (your code) and a Bootloader section (lets you upload code over USB).',
      'Organized as 16K × 16-bit words so the CPU can fetch a full instruction in a single clock tick.',
    ],
    specs: [
      { label: 'Capacity', value: '32 KB (32,768 bytes)' },
      { label: 'Endurance', value: '10,000 write/erase cycles' },
      { label: 'Retention', value: '20 yrs @ 85°C' },
    ],
    representationNote:
      'Simplified 3D array block. Real Flash arrays include charge-pump circuits and row/column sense amplifiers along the edges.',
    cameraPose: {
      position: [-1.45, 2.25, 1.35],
      target: [-0.62, 0.22, -0.58],
    },
  },
  {
    id: 'avr-core',
    name: '8-Bit AVR RISC CPU Core',
    shortName: 'AVR CPU',
    category: 'Compute',
    color: '#6366f1',
    accentHex: '#818cf8',
    thermalColor: '#ef4444',
    thermalTempC: 58,
    position: [0.64, -0.58],
    size: [1.02, 0.92],
    analogy: {
      title: 'The Chef',
      explanation:
        'Reads one step at a time from the Recipe Book (Flash), does the math and decision-making, and tells every other part of the chip what to do next.',
    },
    summary:
      'The brain of the Arduino. It reads instructions from Flash, does math and logic in its ALU, and controls every other block on the chip.',
    details: [
      'Harvard Architecture: fetches program instructions and reads/writes data on separate buses at the same time.',
      'Contains 32 fast 8-bit working registers (R0–R31) wired directly to the Arithmetic Logic Unit (ALU).',
      'Single-level pipeline executes most instructions in just 1 clock cycle (~16 MIPS on an Arduino Uno).',
    ],
    specs: [
      { label: 'ISA', value: '8-bit AVR RISC (131 ops)' },
      { label: 'Registers', value: '32 × 8-bit General Purpose' },
      { label: 'Throughput', value: 'Up to 20 MIPS @ 20 MHz' },
    ],
    representationNote:
      'Conceptual logic-block representation. On real silicon, standard-cell digital logic looks like dense, irregular metal routing over thousands of tiny CMOS gates.',
    cameraPose: {
      position: [1.55, 2.15, 1.35],
      target: [0.64, 0.22, -0.58],
    },
  },
  {
    id: 'sram',
    name: '2 KB Internal SRAM',
    shortName: '2KB SRAM',
    category: 'Memory',
    color: '#14b8a6',
    accentHex: '#2dd4bf',
    thermalColor: '#eab308',
    thermalTempC: 42,
    position: [-0.84, 0.22],
    size: [0.94, 0.56],
    analogy: {
      title: 'The Kitchen Counter',
      explanation:
        'Super-fast temporary workspace where the Chef keeps active ingredients (your variables and sensor readings) while cooking. Everything gets wiped clean when power turns off.',
    },
    summary:
      'Fast temporary workspace for your variables, sensor readings, and function call stack while the program is running. Everything here clears when power is lost.',
    details: [
      'Built from 6-transistor (6T) bistable latch cells—much faster than Flash, with unlimited write endurance.',
      'Holds your global variables, local variables, and the hardware stack pointer.',
      'Because 2 KB is small, running out of SRAM is one of the most common reasons an Arduino sketch crashes.',
    ],
    specs: [
      { label: 'Capacity', value: '2,048 bytes (Volatile)' },
      { label: 'Cell Type', value: '6-Transistor Static RAM' },
      { label: 'Access Time', value: 'Single-cycle read/write' },
    ],
    representationNote:
      'Visualized as a compact uniform memory tile. Physical SRAM cells are larger per bit than Flash cells, making 2 KB visibly noticeable next to 32 KB Flash.',
    cameraPose: {
      position: [-1.75, 2.05, 1.65],
      target: [-0.84, 0.22, 0.22],
    },
  },
  {
    id: 'eeprom',
    name: '1 KB EEPROM',
    shortName: '1KB EEPROM',
    category: 'Memory',
    color: '#06b6d4',
    accentHex: '#22d3ee',
    thermalColor: '#3b82f6',
    thermalTempC: 32,
    position: [-0.84, 0.84],
    size: [0.94, 0.54],
    analogy: {
      title: 'The Sticky Note Pad',
      explanation:
        'A tiny notepad for jotting down small settings—like a Wi-Fi calibration number or game high score—one byte at a time so they survive a reboot.',
    },
    summary:
      'Long-term mini storage for saving settings (like calibration values or high scores) one byte at a time so they survive a reboot.',
    details: [
      'Unlike Flash (which erases whole pages at once), EEPROM lets your code rewrite a single byte.',
      'Rated for 10× more write cycles than Flash, making it ideal for logging configuration changes.',
    ],
    specs: [
      { label: 'Capacity', value: '1,024 bytes (Non-volatile)' },
      { label: 'Endurance', value: '100,000 write/erase cycles' },
      { label: 'Granularity', value: 'Byte-level read/write' },
    ],
    representationNote:
      'Simplified memory block positioned adjacent to SRAM and the internal data bus.',
    cameraPose: {
      position: [-1.7, 2.0, 2.15],
      target: [-0.84, 0.22, 0.84],
    },
  },
  {
    id: 'timers',
    name: 'Timers, Counters & PWM',
    shortName: 'Timers/PWM',
    category: 'Timing & Power',
    color: '#f59e0b',
    accentHex: '#fbbf24',
    thermalColor: '#fb923c',
    thermalTempC: 47,
    position: [0.1, 0.22],
    size: [0.82, 0.56],
    analogy: {
      title: 'The Stopwatches',
      explanation:
        'Hardware timers that tick away in the background—running delay(), millis(), servo pulses, and smooth LED dimming without distracting the CPU.',
    },
    summary:
      'Hardware stopwatches that count clock ticks in the background—powering delay(), millis(), servo control, and smooth LED dimming (PWM).',
    details: [
      'Includes two 8-bit timers (Timer0, Timer2) and one high-precision 16-bit timer (Timer1).',
      'Drives 6 hardware Pulse-Width Modulation (PWM) pins without tying up the CPU.',
    ],
    specs: [
      { label: 'Hardware Timers', value: '2 × 8-bit, 1 × 16-bit' },
      { label: 'PWM Channels', value: '6 independent outputs' },
      { label: 'Prescalers', value: '1, 8, 64, 256, 1024' },
    ],
    representationNote:
      'Grouped as a dedicated timing block for clarity; physically synthesized alongside surrounding digital peripheral logic.',
    cameraPose: {
      position: [0.25, 1.95, 1.85],
      target: [0.1, 0.22, 0.22],
    },
  },
  {
    id: 'adc',
    name: '10-Bit ADC & Analog Block',
    shortName: '10-bit ADC',
    category: 'Analog',
    color: '#ec4899',
    accentHex: '#f472b6',
    thermalColor: '#6366f1',
    thermalTempC: 36,
    position: [0.92, 0.22],
    size: [0.68, 0.56],
    analogy: {
      title: 'The Translator',
      explanation:
        'Measures smooth real-world voltages from knobs, light sensors, or temperature probes and translates them into clean digital numbers from 0 to 1023.',
    },
    summary:
      'Converts real-world continuous voltages (from knobs, light sensors, or temperature probes) into numbers from 0 to 1023 that the digital CPU can understand.',
    details: [
      'Uses a Successive Approximation Register (SAR) with a precision capacitor DAC array.',
      'Supports 8 analog input channels on the 32-pin TQFP package, plus an internal temperature sensor and 1.1 V bandgap reference.',
    ],
    specs: [
      { label: 'Resolution', value: '10-bit (0 – 1023)' },
      { label: 'Channels', value: '8 muxed inputs (TQFP-32)' },
      { label: 'Sample Rate', value: 'Up to ~15 kSPS full res' },
    ],
    representationNote:
      'Analog blocks on real dies feature visibly distinct matched capacitor arrays and guard rings to block digital switching noise.',
    cameraPose: {
      position: [1.85, 2.0, 1.65],
      target: [0.92, 0.22, 0.22],
    },
  },
  {
    id: 'serial-io',
    name: 'Serial Comms & GPIO Ports',
    shortName: 'I/O & Bus',
    category: 'Peripherals',
    color: '#3b82f6',
    accentHex: '#60a5fa',
    thermalColor: '#f59e0b',
    thermalTempC: 45,
    position: [0.1, 0.84],
    size: [0.82, 0.54],
    analogy: {
      title: 'The Messenger',
      explanation:
        'Connects the chip to the outside world—talking over USB Serial, SPI screens, and I2C sensors, and flipping digital pins ON (5V) or OFF (0V).',
    },
    summary:
      'The chip’s translator and messenger—handling USB/Serial text, SPI displays, I2C sensors, and turning digital pins HIGH or LOW.',
    details: [
      'Includes dedicated hardware engines for USART (Serial), SPI (fast peripheral bus), and TWI (I2C 2-wire bus).',
      'Controls 23 programmable GPIO lines split across Port B, Port C, and Port D with built-in pull-up resistors.',
    ],
    specs: [
      { label: 'Protocols', value: 'USART, SPI, TWI (I2C)' },
      { label: 'GPIO Lines', value: '23 programmable I/O' },
      { label: 'Pin Drive', value: '20 mA safe / 40 mA max' },
    ],
    representationNote:
      'In physical silicon, the I/O ESD protection diodes and large output driver transistors wrap around the entire die perimeter under the bond pads.',
    cameraPose: {
      position: [0.2, 2.0, 2.25],
      target: [0.1, 0.22, 0.84],
    },
  },
  {
    id: 'clock-power',
    name: 'Clock, Reset & Power Control',
    shortName: 'Clock & Pwr',
    category: 'Timing & Power',
    color: '#a855f7',
    accentHex: '#c084fc',
    thermalColor: '#f97316',
    thermalTempC: 53,
    position: [0.92, 0.84],
    size: [0.68, 0.54],
    analogy: {
      title: 'The Metronome',
      explanation:
        'Keeps every single transistor marching in lockstep at 16 million beats per second, and puts the chip to sleep to save battery when nothing is happening.',
    },
    summary:
      'The heartbeat and safety manager. Generates the steady clock pulse that keeps every transistor in sync and puts the chip to sleep to save battery.',
    details: [
      'Supports an external 16 MHz crystal oscillator (standard on Arduino Uno) or an internal 8 MHz RC oscillator.',
      'Includes a separate 128 kHz Watchdog Timer that resets the chip if your code ever freezes, plus Brown-Out Detection.',
    ],
    specs: [
      { label: 'Oscillators', value: 'Ext XTAL, 8MHz RC, 128kHz WDT' },
      { label: 'Active Current', value: '~0.2 mA @ 1 MHz, 1.8V' },
      { label: 'Power-Down', value: '0.1 µA (picoPower)' },
    ],
    representationNote:
      'Combines oscillator drivers, voltage reference, and power-management logic into one inspectable zone.',
    cameraPose: {
      position: [1.85, 2.0, 2.25],
      target: [0.92, 0.22, 0.84],
    },
  },
];

export const SEMICONDUCTOR_LAYERS: SemiconductorLayer[] = [
  {
    id: 'substrate',
    order: 0,
    name: 'P-Type Silicon Substrate',
    shortLabel: 'Silicon Wafer',
    material: 'Monocrystalline Silicon (Si)',
    thicknessNote: '~250–300 µm thinned die base',
    color: '#334155',
    analogy: {
      title: 'The Concrete Foundation',
      explanation:
        'An ultra-pure crystal slab that holds the entire microscopic city of transistors and wires.',
    },
    summary:
      'The ultra-pure crystal foundation that everything is built on. Doped with trace boron atoms so it acts as a controlled semiconductor base.',
    role: 'Mechanical base and electrical reference body for millions of CMOS transistors.',
    representationNote:
      'Shown scaled down in thickness—on a real chip, the bare silicon substrate makes up over 95% of the die’s physical height.',
  },
  {
    id: 'transistors',
    order: 1,
    name: 'Planar MOSFETs & Polysilicon Gates',
    shortLabel: 'Transistors',
    material: 'Doped Si Wells + SiO₂ Gate + Polysilicon',
    thicknessNote: '~350 nm gate length class',
    color: '#10b981',
    analogy: {
      title: 'Microscopic Light Switches',
      explanation:
        'Millions of tiny electronic switches that flip ON and OFF millions of times a second to create every 1 and 0.',
    },
    summary:
      'Microscopic electronic switches. Applying voltage to a polysilicon gate lets current flow between source and drain—creating every 1 and 0 in the chip.',
    role: 'Forms the logic gates (NAND/NOR), SRAM latches, and floating-gate Flash memory cells.',
    representationNote:
      'Magnified thousands of times so individual planar NMOS/PMOS gate structures are clearly visible.',
  },
  {
    id: 'dielectric',
    order: 2,
    name: 'Inter-Layer Dielectric & Contacts',
    shortLabel: 'SiO₂ + Contacts',
    material: 'Silicon Dioxide (SiO₂) + Tungsten Plugs',
    thicknessNote: '~0.5–0.8 µm insulating glass',
    color: '#38bdf8',
    analogy: {
      title: 'Glass Floor & Elevators',
      explanation:
        'Clear insulating glass keeps signals from shorting out, while tiny metal pillars act like elevators carrying signals up to the wiring floors.',
    },
    summary:
      'A clear glass-like insulator that stops signals from shorting out, pierced by tiny vertical tungsten pillars (contacts) that reach down to the transistors.',
    role: 'Electrically isolates transistors from metal wiring while routing vertical connections upward.',
    representationNote:
      'Rendered semi-transparent so you can inspect the vertical contact pillars passing through the oxide.',
  },
  {
    id: 'metal1',
    order: 3,
    name: 'Metal 1 — Local Interconnect',
    shortLabel: 'Metal 1 (M1)',
    material: 'Aluminum-Copper (AlCu)',
    thicknessNote: '~0.4–0.6 µm fine tracks',
    color: '#f59e0b',
    analogy: {
      title: 'Neighborhood Streets',
      explanation:
        'The smallest, tightest wires that connect neighboring switches together into working logic blocks.',
    },
    summary:
      'The lowest, finest wiring highway. Connects neighboring transistors into complete logic gates like adders, flip-flops, and memory bit-lines.',
    role: 'Short-distance horizontal wiring inside standard cells and memory arrays.',
    representationNote:
      'Simplified parallel track layout illustrating fine-pitch local routing.',
  },
  {
    id: 'metal2',
    order: 4,
    name: 'Metal 2 & Vias — Block Routing',
    shortLabel: 'Metal 2 (M2)',
    material: 'AlCu Tracks + Vertical Vias',
    thicknessNote: '~0.6–0.9 µm orthogonal bus',
    color: '#fb923c',
    analogy: {
      title: 'Cross-Town Overpasses',
      explanation:
        'Runs sideways across Metal 1 like highway overpasses so data buses can cross over each other without colliding.',
    },
    summary:
      'Runs perpendicular to Metal 1 like an overpass bridge. Carries 8-bit data buses and control signals between the CPU, SRAM, Flash, and peripherals.',
    role: 'Medium-range signal buses connecting major functional blocks across the die.',
    representationNote:
      'Shown running orthogonally (90°) to Metal 1 to demonstrate standard Manhattan routing.',
  },
  {
    id: 'metal3',
    order: 5,
    name: 'Metal 3 — Power Grid & Passivation',
    shortLabel: 'Metal 3 & Pads',
    material: 'Thick AlCu Rails + Silicon Nitride (Si₃N₄)',
    thicknessNote: '~1.0–1.5 µm top metal + overcoat',
    color: '#eab308',
    analogy: {
      title: 'Power Lines & Weatherproof Roof',
      explanation:
        'Thick metal rails deliver steady 5V power everywhere on the chip, sealed under a tough protective coat.',
    },
    summary:
      'Wide, low-resistance power rails (VCC & GND) and clock distribution lines, sealed under a tough protective passivation coat with openings for gold bond wires.',
    role: 'Delivers clean power across the whole die and protects the circuitry from moisture and scratches.',
    representationNote:
      'Top-level power mesh and perimeter bond pad openings simplified for clean visual hierarchy.',
  },
];

export const GUIDED_STOPS: GuidedStop[] = [
  {
    id: 'intro-package',
    title: '1. The ATmega328P Package',
    subtitle: '32-Lead TQFP Surface-Mount IC',
    description:
      'This 7×7 mm chip powers millions of Arduino Unos. Hover any of its 32 metallic legs to see its real pinout, or use the Cross-Section slider to slice straight through it.',
    mode: 'package',
    lidOpen: false,
    explodeAmount: 0,
    selectedRegionId: null,
    cameraPose: {
      position: [5.4, 4.4, 5.8],
      target: [0, 0.1, 0],
    },
  },
  {
    id: 'decapsulate',
    title: '2. Decapsulation — Lifting the Lid',
    subtitle: 'Inside the Epoxy Mold Compound',
    description:
      'Watch the protective epoxy cap lift away to reveal the copper leadframe, the central silicon die, and 32 ultra-thin gold bond wires stitching the chip to its external pins.',
    mode: 'package',
    lidOpen: true,
    explodeAmount: 0,
    selectedRegionId: null,
    cameraPose: {
      position: [4.2, 3.8, 4.4],
      target: [0, 0.45, 0],
    },
  },
  {
    id: 'die-floorplan',
    title: '3. Silicon Die Architecture',
    subtitle: '8 Functional Blocks on One Chip',
    description:
      'A microcontroller packs its CPU, Flash, SRAM, EEPROM, and I/O onto one tiny slice of silicon. Try running a Signal Trace or toggling Thermal View in the dock below.',
    mode: 'architecture',
    lidOpen: true,
    explodeAmount: 0,
    selectedRegionId: null,
    cameraPose: {
      position: [0.0, 4.5, 3.4],
      target: [0, 0.18, 0],
    },
  },
  {
    id: 'cpu-deepdive',
    title: '4. Inside the 8-Bit AVR CPU Core',
    subtitle: 'The Chef — Harvard Architecture & 32 Registers',
    description:
      'The AVR core fetches instructions from 32 KB Flash while reading data from 2 KB SRAM—executing up to 16 million instructions every second. Switch between Simple & Technical mode in the panel.',
    mode: 'architecture',
    lidOpen: true,
    explodeAmount: 0,
    selectedRegionId: 'avr-core',
    cameraPose: {
      position: [1.65, 2.1, 1.45],
      target: [0.64, 0.22, -0.58],
    },
  },
  {
    id: 'flash-deepdive',
    title: '5. 32 KB Non-Volatile Flash Array',
    subtitle: 'The Recipe Book — Where Your Sketch Lives',
    description:
      'The largest block on the die is a dense grid of floating-gate transistors. Even when you unplug your Arduino, trapped electrons keep your compiled program intact for decades.',
    mode: 'architecture',
    lidOpen: true,
    explodeAmount: 0,
    selectedRegionId: 'flash',
    cameraPose: {
      position: [-1.5, 2.2, 1.4],
      target: [-0.62, 0.22, -0.58],
    },
  },
  {
    id: 'layer-stack',
    title: '6. Exploded CMOS Layer Stack',
    subtitle: 'From Silicon Wafer to Top Metal Wiring',
    description:
      'Zooming even deeper: a chip is a microscopic skyscraper. Transistors sit at the bottom on pure silicon, wired together by three stacked metal highway layers separated by insulating glass.',
    mode: 'layers',
    lidOpen: true,
    explodeAmount: 0.82,
    selectedRegionId: null,
    cameraPose: {
      position: [4.6, 3.3, 4.8],
      target: [0, 1.35, 0],
    },
  },
];
