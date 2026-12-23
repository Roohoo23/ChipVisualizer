import * as THREE from 'three';
import { PinInfo, SignalTracePreset } from '../types/chip';

/**
 * Accurate 32-Lead TQFP pinout for the Microchip ATmega328P-AU.
 * Numbered counterclockwise starting from the Pin-1 index dimple (West edge, North-to-South).
 */
const RAW_PINS: Omit<PinInfo, 'side' | 'sideIndex'>[] = [
  // Side 0: West (-X), Pins 1-8 (North to South)
  { pinNumber: 1, datasheetName: 'PD3 (INT1/OC2B)', arduinoLabel: 'D3 (PWM)', category: 'Digital', connectedRegionId: 'timers' },
  { pinNumber: 2, datasheetName: 'PD4 (XCK/T0)', arduinoLabel: 'D4', category: 'Digital', connectedRegionId: 'serial-io' },
  { pinNumber: 3, datasheetName: 'GND', arduinoLabel: 'Ground', category: 'Ground', connectedRegionId: 'clock-power' },
  { pinNumber: 4, datasheetName: 'VCC', arduinoLabel: '5V Power', category: 'Power', connectedRegionId: 'clock-power' },
  { pinNumber: 5, datasheetName: 'GND', arduinoLabel: 'Ground', category: 'Ground', connectedRegionId: 'clock-power' },
  { pinNumber: 6, datasheetName: 'VCC', arduinoLabel: '5V Power', category: 'Power', connectedRegionId: 'clock-power' },
  { pinNumber: 7, datasheetName: 'PB6 (XTAL1)', arduinoLabel: '16MHz Crystal', category: 'Clock/Reset', connectedRegionId: 'clock-power' },
  { pinNumber: 8, datasheetName: 'PB7 (XTAL2)', arduinoLabel: '16MHz Crystal', category: 'Clock/Reset', connectedRegionId: 'clock-power' },

  // Side 1: South (+Z), Pins 9-16 (West to East)
  { pinNumber: 9, datasheetName: 'PD5 (OC0B)', arduinoLabel: 'D5 (PWM)', category: 'Digital', connectedRegionId: 'timers' },
  { pinNumber: 10, datasheetName: 'PD6 (OC0A)', arduinoLabel: 'D6 (PWM)', category: 'Digital', connectedRegionId: 'timers' },
  { pinNumber: 11, datasheetName: 'PD7 (AIN1)', arduinoLabel: 'D7', category: 'Digital', connectedRegionId: 'serial-io' },
  { pinNumber: 12, datasheetName: 'PB0 (ICP1)', arduinoLabel: 'D8', category: 'Digital', connectedRegionId: 'serial-io' },
  { pinNumber: 13, datasheetName: 'PB1 (OC1A)', arduinoLabel: 'D9 (PWM)', category: 'Digital', connectedRegionId: 'timers' },
  { pinNumber: 14, datasheetName: 'PB2 (SS/OC1B)', arduinoLabel: 'D10 (PWM/SS)', category: 'Digital', connectedRegionId: 'serial-io' },
  { pinNumber: 15, datasheetName: 'PB3 (MOSI/OC2A)', arduinoLabel: 'D11 (PWM/MOSI)', category: 'Digital', connectedRegionId: 'serial-io' },
  { pinNumber: 16, datasheetName: 'PB4 (MISO)', arduinoLabel: 'D12 (MISO)', category: 'Digital', connectedRegionId: 'serial-io' },

  // Side 2: East (+X), Pins 17-24 (South to North)
  { pinNumber: 17, datasheetName: 'PB5 (SCK)', arduinoLabel: 'D13 (LED/SCK)', category: 'Digital', connectedRegionId: 'serial-io' },
  { pinNumber: 18, datasheetName: 'AVCC', arduinoLabel: 'Analog 5V', category: 'Power', connectedRegionId: 'adc' },
  { pinNumber: 19, datasheetName: 'ADC6', arduinoLabel: 'A6 (SMD Only)', category: 'Analog', connectedRegionId: 'adc' },
  { pinNumber: 20, datasheetName: 'AREF', arduinoLabel: 'Analog Ref', category: 'Analog', connectedRegionId: 'adc' },
  { pinNumber: 21, datasheetName: 'GND', arduinoLabel: 'Ground', category: 'Ground', connectedRegionId: 'clock-power' },
  { pinNumber: 22, datasheetName: 'ADC7', arduinoLabel: 'A7 (SMD Only)', category: 'Analog', connectedRegionId: 'adc' },
  { pinNumber: 23, datasheetName: 'PC0 (ADC0)', arduinoLabel: 'A0', category: 'Analog', connectedRegionId: 'adc' },
  { pinNumber: 24, datasheetName: 'PC1 (ADC1)', arduinoLabel: 'A1', category: 'Analog', connectedRegionId: 'adc' },

  // Side 3: North (-Z), Pins 25-32 (East to West)
  { pinNumber: 25, datasheetName: 'PC2 (ADC2)', arduinoLabel: 'A2', category: 'Analog', connectedRegionId: 'adc' },
  { pinNumber: 26, datasheetName: 'PC3 (ADC3)', arduinoLabel: 'A3', category: 'Analog', connectedRegionId: 'adc' },
  { pinNumber: 27, datasheetName: 'PC4 (ADC4/SDA)', arduinoLabel: 'A4 (I2C SDA)', category: 'Analog', connectedRegionId: 'serial-io' },
  { pinNumber: 28, datasheetName: 'PC5 (ADC5/SCL)', arduinoLabel: 'A5 (I2C SCL)', category: 'Analog', connectedRegionId: 'serial-io' },
  { pinNumber: 29, datasheetName: 'PC6 (RESET)', arduinoLabel: 'RESET', category: 'Clock/Reset', connectedRegionId: 'clock-power' },
  { pinNumber: 30, datasheetName: 'PD0 (RXD)', arduinoLabel: 'D0 (Serial RX)', category: 'Digital', connectedRegionId: 'serial-io' },
  { pinNumber: 31, datasheetName: 'PD1 (TXD)', arduinoLabel: 'D1 (Serial TX)', category: 'Digital', connectedRegionId: 'serial-io' },
  { pinNumber: 32, datasheetName: 'PD2 (INT0)', arduinoLabel: 'D2', category: 'Digital', connectedRegionId: 'serial-io' },
];

export const PINOUT_32: PinInfo[] = RAW_PINS.map((p, idx) => ({
  ...p,
  side: Math.floor(idx / 8) as 0 | 1 | 2 | 3,
  sideIndex: idx % 8,
}));

/**
 * Shared 3D geometry anchors for each pin so gull-wing leads, gold bond wires,
 * perimeter die pads, and Signal Tracer pulses align 1-to-1.
 */
export function getPinGeometry(pin: PinInfo): {
  diePad: THREE.Vector3;
  leadInner: THREE.Vector3;
  leadAnchor: [number, number, number];
  leadRotY: number;
  leadTip: THREE.Vector3;
} {
  const t = (pin.sideIndex / 7) * 2 - 1; // -1 to +1 along the side
  const dieHalf = 1.28;
  const leadInnerHalf = 2.02;
  const leadAnchorHalf = 2.35;
  const leadTipHalf = 2.82;
  const dieCoord = t * 1.02;
  const leadCoord = t * 1.62;

  if (pin.side === 0) {
    // West (-X): North (-Z) to South (+Z)
    return {
      diePad: new THREE.Vector3(-dieHalf, 0.23, dieCoord),
      leadInner: new THREE.Vector3(-leadInnerHalf, 0.08, leadCoord),
      leadAnchor: [-leadAnchorHalf, 0, leadCoord],
      leadRotY: -Math.PI / 2,
      leadTip: new THREE.Vector3(-leadTipHalf, -0.18, leadCoord),
    };
  }
  if (pin.side === 1) {
    // South (+Z): West (-X) to East (+X)
    return {
      diePad: new THREE.Vector3(dieCoord, 0.23, dieHalf),
      leadInner: new THREE.Vector3(leadCoord, 0.08, leadInnerHalf),
      leadAnchor: [leadCoord, 0, leadAnchorHalf],
      leadRotY: 0,
      leadTip: new THREE.Vector3(leadCoord, -0.18, leadTipHalf),
    };
  }
  if (pin.side === 2) {
    // East (+X): South (+Z) to North (-Z)
    return {
      diePad: new THREE.Vector3(dieHalf, 0.23, -dieCoord),
      leadInner: new THREE.Vector3(leadInnerHalf, 0.08, -leadCoord),
      leadAnchor: [leadAnchorHalf, 0, -leadCoord],
      leadRotY: Math.PI / 2,
      leadTip: new THREE.Vector3(leadTipHalf, -0.18, -leadCoord),
    };
  }
  // North (-Z): East (+X) to West (-X)
  return {
    diePad: new THREE.Vector3(-dieCoord, 0.23, -dieHalf),
    leadInner: new THREE.Vector3(-leadCoord, 0.08, -leadInnerHalf),
    leadAnchor: [-leadCoord, 0, -leadAnchorHalf],
    leadRotY: Math.PI,
    leadTip: new THREE.Vector3(-leadCoord, -0.18, -leadTipHalf),
  };
}

export const SIGNAL_TRACES: SignalTracePreset[] = [
  {
    id: 'digital-write',
    code: 'digitalWrite(13, HIGH);',
    label: 'Turn On LED (D13)',
    color: '#38bdf8',
    hops: ['flash', 'avr-core', 'serial-io', 'pin:17'],
    steps: [
      '1. Fetch instruction from 32KB Flash',
      '2. Decode & execute in AVR CPU',
      '3. Set PORTB bit 5 in I/O Ports',
      '4. Drive 5V out Pin 17 (PB5 / D13)',
    ],
  },
  {
    id: 'analog-read',
    code: 'analogRead(A0);',
    label: 'Read Sensor (A0)',
    color: '#f472b6',
    hops: ['pin:23', 'adc', 'avr-core', 'sram'],
    steps: [
      '1. Voltage enters Pin 23 (PC0 / A0)',
      '2. 10-bit ADC converts voltage to 0–1023',
      '3. AVR CPU reads the digital result',
      '4. Store variable in 2KB SRAM',
    ],
  },
  {
    id: 'eeprom-write',
    code: 'EEPROM.write(0, 42);',
    label: 'Save Setting',
    color: '#22d3ee',
    hops: ['flash', 'avr-core', 'eeprom'],
    steps: [
      '1. Fetch write routine from 32KB Flash',
      '2. AVR CPU loads address 0 & value 42',
      '3. Store byte permanently in 1KB EEPROM',
    ],
  },
  {
    id: 'analog-write',
    code: 'analogWrite(9, 128);',
    label: 'Dim LED (PWM D9)',
    color: '#fbbf24',
    hops: ['flash', 'avr-core', 'timers', 'serial-io', 'pin:13'],
    steps: [
      '1. Fetch PWM setup from 32KB Flash',
      '2. AVR CPU configures 50% duty cycle',
      '3. Timer1 generates rapid square wave',
      '4. Route PWM signal out Pin 13 (D9)',
    ],
  },
];
