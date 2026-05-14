export type VulnerabilityType =
  | "REPEATED"
  | "SEQUENTIAL"
  | "BIRTH_YEAR"
  | "KEYPAD_PATTERN";

export interface PINAnalysis {
  pin: string;
  length: number;
  charsetSize: number;
  combinations: number;
  entropyBits: number;
  unrestrictedTimeSec: number;
  restrictedTimeSec: number;
  vulnerabilities: VulnerabilityType[];
  score: number; // 0 to 100
}

const KEYPAD_PATTERNS = [
  "2580",
  "0852",
  "147",
  "741",
  "369",
  "963",
  "159",
  "951",
  "357",
  "753",
  "1470", // Extended versions
  "3690",
  "258",
];

export function analyzePIN(
  pin: string, 
  triesPerSecond: number = 10000,
  lockoutTries: number = 5,
  lockoutDurationSec: number = 60
): PINAnalysis {
  const length = pin.length;

  if (length === 0) {
    return {
      pin: "",
      length: 0,
      charsetSize: 0,
      combinations: 0,
      entropyBits: 0,
      unrestrictedTimeSec: 0,
      restrictedTimeSec: 0,
      vulnerabilities: [],
      score: 0,
    };
  }

  let charsetSize = 0;
  if (/[0-9]/.test(pin)) charsetSize += 10;
  if (/[a-z]/.test(pin)) charsetSize += 26;
  if (/[A-Z]/.test(pin)) charsetSize += 26;
  if (/[^a-zA-Z0-9]/.test(pin)) charsetSize += 32;

  if (charsetSize === 0) charsetSize = 10;

  const combinations = Math.pow(charsetSize, length);
  const entropyBits = Math.log2(combinations || 1);

  // Unrestricted: dynamically calculated based on triesPerSecond
  const unrestrictedTimeSec = combinations / triesPerSecond;

  // Restricted: lockoutTries attempts per lockoutDurationSec
  // (combinations / lockoutTries) * lockoutDurationSec
  const restrictedTimeSec = (combinations / lockoutTries) * lockoutDurationSec;

  const vulnerabilities: VulnerabilityType[] = [];

  // Repeated
  if (/^(.)\1+$/.test(pin)) {
    vulnerabilities.push("REPEATED");
  }

  // Sequential
  let isSequentialAsc = true;
  let isSequentialDesc = true;
  for (let i = 1; i < length; i++) {
    const diff = pin.charCodeAt(i) - pin.charCodeAt(i - 1);
    if (diff !== 1) isSequentialAsc = false;
    if (diff !== -1) isSequentialDesc = false;
  }
  if (length > 2 && (isSequentialAsc || isSequentialDesc)) {
    vulnerabilities.push("SEQUENTIAL");
  }

  // Birth year
  if (length === 4 && /^(19|20)\d{2}$/.test(pin)) {
    const year = parseInt(pin, 10);
    if (year >= 1900 && year <= 2025) {
      vulnerabilities.push("BIRTH_YEAR");
    }
  }

  // Keypad
  for (const pattern of KEYPAD_PATTERNS) {
    if (pin.includes(pattern)) {
      vulnerabilities.push("KEYPAD_PATTERN");
      break; // Only push once
    }
  }

  // Calculate generic score
  // Let's say entropy > 40 is very secure (e.g. 10^12 combinations)
  // Max score 100
  let baseScore = Math.min(100, Math.floor(entropyBits * 2));
  
  if (vulnerabilities.length > 0) {
    // Punish heavily for extreme vulnerabilities
    baseScore = Math.min(baseScore, 10);
  } else if (length < 6) {
    // 4 digit PINs with no pattern are still weak
    baseScore = Math.min(baseScore, 35);
  } else if (charsetSize === 10 && length === 6) {
    // 6 digit PINs are decent but not perfect
    baseScore = Math.min(baseScore, 65);
  }

  return {
    pin,
    length,
    charsetSize,
    combinations,
    entropyBits,
    unrestrictedTimeSec,
    restrictedTimeSec,
    vulnerabilities,
    score: baseScore,
  };
}

export function formatTime(seconds: number): string {
  if (seconds < 1) return "Instant";
  if (seconds < 60) return `${Math.floor(seconds)} seconds`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours`;
  if (seconds < 31536000) return `${Math.floor(seconds / 86400)} days`;
  
  const years = Math.floor(seconds / 31536000);
  if (years > 1e15) return "Age of the Universe";
  if (years > 1e6) return `${(years / 1e6).toFixed(1)} million years`;
  if (years > 1000) return `${(years / 1000).toFixed(1)} thousand years`;
  
  return `${years.toLocaleString()} years`;
}
