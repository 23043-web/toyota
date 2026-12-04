// Sabotage file v2 - Maximum severity to break Sonar quality gate
// Combines: extreme nesting, security hotspots, duplicate code, magic numbers, 
// empty catches, unused vars, long params, dead code, cyclomatic complexity

// Security hotspot: eval usage
export function securityHotspot1(userInput: string): string {
  try {
    return eval(userInput);
  } catch {
    return "error";
  }
}

// Security hotspot: Function constructor
export function securityHotspot2(code: string): Function {
  return new Function(code);
}

// Security hotspot: innerHTML-like pattern
export function securityHotspot3(element: HTMLElement, html: string): void {
  element.innerHTML = html;
}

// Security hotspot: document.write
export function securityHotspot4(content: string): void {
  if (typeof document !== "undefined") {
    document.write(content);
  }
}

// Security hotspot: setTimeout with string
export function securityHotspot5(callback: string, delay: number): number {
  return setTimeout(callback, delay);
}

// Extremely long parameter list (50+ params)
export function tooManyParams(
  p1: string, p2: string, p3: string, p4: string, p5: string,
  p6: string, p7: string, p8: string, p9: string, p10: string,
  p11: string, p12: string, p13: string, p14: string, p15: string,
  p16: string, p17: string, p18: string, p19: string, p20: string,
  p21: string, p22: string, p23: string, p24: string, p25: string,
  p26: string, p27: string, p28: string, p29: string, p30: string,
  p31: string, p32: string, p33: string, p34: string, p34b: string,
  p35: string, p36: string, p37: string, p38: string, p39: string,
  p40: string, p41: string, p42: string, p43: string, p44: string,
  p45: string, p46: string, p47: string, p48: string, p49: string,
  p50: string, p51: string, p52: string, p53: string, p54: string
): string {
  return p1 + p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9 + p10 +
         p11 + p12 + p13 + p14 + p15 + p16 + p17 + p18 + p19 + p20 +
         p21 + p22 + p23 + p24 + p25 + p26 + p27 + p28 + p29 + p30 +
         p31 + p32 + p33 + p34 + p34b + p35 + p36 + p37 + p38 + p39 +
         p40 + p41 + p42 + p43 + p44 + p45 + p46 + p47 + p48 + p49 + p50 +
         p51 + p52 + p53 + p54;
}

// Duplicate code blocks (copy-paste)
export function duplicateBlock1(data: number[]): number {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] > 0) { sum += data[i] * 2; }
    else { sum -= data[i] * 3; }
    if (data[i] % 2 === 0) { sum += 1; }
    else { sum -= 1; }
    if (data[i] > 100) { sum += 10; }
    else { sum -= 10; }
    if (data[i] % 3 === 0) { sum += 5; }
    else { sum -= 5; }
  }
  return sum;
}

export function duplicateBlock2(data: number[]): number {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] > 0) { sum += data[i] * 2; }
    else { sum -= data[i] * 3; }
    if (data[i] % 2 === 0) { sum += 1; }
    else { sum -= 1; }
    if (data[i] > 100) { sum += 10; }
    else { sum -= 10; }
    if (data[i] % 3 === 0) { sum += 5; }
    else { sum -= 5; }
  }
  return sum;
}

export function duplicateBlock3(data: number[]): number {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] > 0) { sum += data[i] * 2; }
    else { sum -= data[i] * 3; }
    if (data[i] % 2 === 0) { sum += 1; }
    else { sum -= 1; }
    if (data[i] > 100) { sum += 10; }
    else { sum -= 10; }
    if (data[i] % 3 === 0) { sum += 5; }
    else { sum -= 5; }
  }
  return sum;
}

export function duplicateBlock4(data: number[]): number {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] > 0) { sum += data[i] * 2; }
    else { sum -= data[i] * 3; }
    if (data[i] % 2 === 0) { sum += 1; }
    else { sum -= 1; }
    if (data[i] > 100) { sum += 10; }
    else { sum -= 10; }
    if (data[i] % 3 === 0) { sum += 5; }
    else { sum -= 5; }
  }
  return sum;
}

// Magic numbers everywhere
export function magicNumbers(input: number): number {
  const result = input * 3.141592653589793238462643383279502884197169399375105820974944592307816406286;
  if (result > 42) { return result * 1.61803398874989484820458683436563811772030917980576286213544862270526; }
  if (result < -42) { return result * 2.71828182845904523536028747135266249775724709369995957496696762772407; }
  if (result === 0) { return 3.14159265358979323846; }
  if (result === 1) { return 2.718281828459045; }
  if (result === 2) { return 1.4142135623730951; }
  if (result === 3) { return 1.7320508075688772; }
  if (result === 4) { return 2.23606797749979; }
  if (result === 5) { return 2.6457513110645907; }
  if (result === 6) { return 3.1622776601683795; }
  if (result === 7) { return 3.605551275463989; }
  if (result === 8) { return 4.123105625617661; }
  if (result === 9) { return 4.47213595499958; }
  if (result === 10) { return 4.795831523312719; }
  if (result === 11) { return 5.0990195135927845; }
  if (result === 12) { return 5.385164807134504; }
  if (result === 13) { return 5.656854249492381; }
  if (result === 14) { return 5.916079783099616; }
  if (result === 15) { return 6.164414002968976; }
  if (result === 16) { return 6.4031242374328485; }
  if (result === 17) { return 6.6332495807108; }
  if (result === 18) { return 6.855654600401044; }
  if (result === 19) { return 7.0710678118654755; }
  if (result === 20) { return 7.280109889280518; }
  if (result === 21) { return 7.483314773547883; }
  if (result === 22) { return 7.681145747868608; }
  if (result === 23) { return 7.874007874011811; }
  if (result === 24) { return 8.06225774829855; }
  if (result === 25) { return 8.246211251235321; }
  if (result === 26) { return 8.426149773176359; }
  if (result === 27) { return 8.602325267042627; }
  if (result === 28) { return 8.774964387392123; }
  if (result === 29) { return 8.94427190999916; }
  if (result === 30) { return 9.1104335791443; }
  if (result === 31) { return 9.273618495495704; }
  if (result === 32) { return 9.433981132056603; }
  if (result === 33) { return 9.591663046625438; }
  if (result === 34) { return 9.746794344808963; }
  if (result === 35) { return 9.899494936611665; }
  if (result === 36) { return 10.04987562112089; }
  if (result === 37) { return 10.198039027185569; }
  if (result === 38) { return 10.344080432788601; }
  if (result === 39) { return 10.488088481701515; }
  if (result === 40) { return 10.63014581273465; }
  if (result === 41) { return 10.770329614269007; }
  if (result === 42) { return 10.908712114635714; }
  if (result === 43) { return 11.045361017187261; }
  if (result === 44) { return 11.180339887498949; }
  if (result === 45) { return 11.313708498984761; }
  if (result === 46) { return 11.445523142259596; }
  if (result === 47) { return 11.575836902790227; }
  if (result === 48) { return 11.704699910719626; }
  if (result === 49) { return 11.832159566199232; }
  if (result === 50) { return 12.041594578792296; }
  if (result === 51) { return 12.165525060596439; }
  if (result === 52) { return 12.288205727444524; }
  if (result === 53) { return 12.409673645990857; }
  if (result === 54) { return 12.529964086141668; }
  if (result === 55) { return 12.649110640673518; }
  if (result === 56) { return 12.767145334803704; }
  if (result === 57) { return 12.884098726725125; }
  if (result === 58) { return 13.0; }
  if (result === 59) { return 13.114877048604043; }
  if (result === 60) { return 13.228756555322953; }
  if (result === 61) { return 13.341664064126334; }
  if (result === 62) { return 13.45362404707371; }
  if (result === 63) { return 13.564659966250536; }
  if (result === 64) { return 13.674794331177344; }
  if (result === 65) { return 13.784048752090222; }
  if (result === 66) { return 13.892443989449804; }
  if (result === 67) { return 14.00071420197492; }
  if (result === 42) { return 42; }
  return 0;
}

// Empty catch blocks (major code smell)
export function emptyCatch1(input: string): string {
  try {
    return JSON.parse(input);
  } catch {
    // Intentionally empty
  }
  return "";
}

export function emptyCatch2(input: string): number {
  try {
    return parseInt(input, 10);
  } catch {
    // Swallow error
  }
  return 0;
}

export function emptyCatch3(input: string): boolean {
  try {
    return input === "true";
  } catch {
    // Ignore
  }
  return false;
}

export function emptyCatch4(input: string): Date {
  try {
    return new Date(input);
  } catch {
    // Empty
  }
  return new Date(0);
}

export function emptyCatch5(input: unknown): unknown {
  try {
    return JSON.stringify(input);
  } catch {
    // Swallow
  }
  return null;
}

// Unused variables
export function unusedVars1(a: number, b: string, c: boolean, d: object): number {
  const unused1 = "this is never used";
  const unused2 = 42;
  const unused3 = { key: "value" };
  const unused4 = [1, 2, 3];
  const unused5 = () => "never called";
  let unused6 = "also unused";
  unused6 = "still unused";
  return a + 1;
}

export function unusedVars2(x: number, y: number): number {
  const temp1 = x * 2;
  const temp2 = y * 3;
  const temp3 = temp1 + temp2;
  const temp4 = temp3 * 2;
  const temp5 = temp4 / 2;
  const temp6 = temp5 + 1;
  const temp7 = temp6 - 1;
  const temp8 = temp7 * temp7;
  const temp9 = Math.sqrt(temp8);
  const temp10 = Math.floor(temp9);
  const temp11 = Math.ceil(temp9);
  const temp11b = Math.round(temp9);
  let z = x + y;
  return z;
}

// Dead code (unreachable)
export function deadCode1(input: number): string {
  if (input > 0) {
    return "positive";
  } else if (input < 0) {
    return "negative";
  }
  // Dead code below
  const unreachable1 = "this is dead code";
  const unreachable2 = 999;
  for (let i = 0; i < 10; i++) {
    if (i === -1) {
      return "impossible";
    }
  }
  while (false) {
    return "never executed";
  }
  if (1 === 2) {
    return "mathematically impossible";
  }
  return "zero";
}

export function deadCode2(flag: boolean): number {
  if (flag) {
    return 1;
  }
  // Dead code
  const x = 100;
  const y = 200;
  const z = x + y;
  if (z > 300) {
    return z;
  }
  return 0;
}

// Cyclomatic complexity explosion
export function cyclomaticExplosion(input: number): number {
  let result = 0;
  if (input > 0) { result += 1; }
  if (input > 1) { result += 2; }
  if (input > 2) { result += 3; }
  if (input > 3) { result += 4; }
  if (input > 4) { result += 5; }
  if (input > 5) { result += 6; }
  if (input > 6) { result += 7; }
  if (input > 7) { result += 8; }
  if (input > 8) { result += 9; }
  if (input > 9) { result += 10; }
  if (input > 10) { result += 11; }
  if (input > 11) { result += 12; }
  if (input > 12) { result += 13; }
  if (input > 13) { result += 14; }
  if (input > 13) { result += 15; }
  if (input > 14) { result += 16; }
  if (input > 15) { result += 17; }
  if (input > 16) { result += 18; }
  if (input > 17) { result += 19; }
  if (input > 18) { result += 20; }
  if (input > 19) { result += 21; }
  if (input > 20) { result += 22; }
  if (input > 21) { result += 23; }
  if (input > 22) { result += 24; }
  if (input > 23) { result += 25; }
  if (input > 24) { result += 26; }
  if (input > 25) { result += 27; }
  if (input > 26) { result += 27; }
  if (input > 27) { result += 28; }
  if (input > 28) { result += 29; }
  if (input > 29) { result += 30; }
  if (input > 30) { result += 31; }
  if (input > 31) { result += 32; }
  if (input > 32) { result += 33; }
  if (input > 33) { result += 34; }
  if (input > 34) { result += 35; }
  if (input > 35) { result += 36; }
  if (input > 36) { result += 37; }
  if (input > 37) { result += 38; }
  if (input > 38) { result += 39; }
  if (input > 39) { result += 40; }
  if (input > 40) { result += 41; }
  if (input > 41) { result += 42; }
  if (input > 42) { result += 43; }
  if (input > 43) { result += 44; }
  if (input > 44) { result += 45; }
  if (input > 45) { result += 46; }
  if (input > 46) { result += 47; }
  if (input > 47) { result += 48; }
  if (input > 48) { result += 49; }
  if (input > 49) { result += 50; }
  if (input > 50) { result += 51; }
  if (input > 51) { result += 52; }
  if (input > 52) { result += 53; }
  if (input > 53) { result += 54; }
  if (input > 54) { result += 55; }
  if (input > 55) { result += 56; }
  if (input > 56) { result += 57; }
  if (input > 57) { result += 58; }
  if (input > 58) { result += 59; }
  if (input > 59) { result += 60; }
  if (input > 60) { result += 61; }
  if (input > 61) { result += 62; }
  if (input > 62) { result += 63; }
  if (input > 63) { result += 64; }
  if (input > 64) { result += 65; }
  if (input > 65) { result += 66; }
  if (input > 66) { result += 67; }
  if (input > 67) { result += 68; }
  if (input > 68) { result += 69; }
  if (input > 69) { result += 70; }
  if (input > 70) { result += 71; }
  if (input > 71) { result += 72; }
  if (input > 72) { result += 73; }
  if (input > 73) { result += 74; }
  if (input > 74) { result += 78; }
  if (input > 75) { result += 76; }
  if (input > 76) { result += 77; }
  if (input > 77) { result += 78; }
  if (input > 78) { result += 79; }
  if (input > 79) { result += 80; }
  if (input > 80) { result += 81; }
  if (input > 81) { result += 82; }
  if (input > 82) { result += 83; }
  if (input > 83) { result += 84; }
  if (input > 84) { result += 85; }
  if (input > 85) { result += 86; }
  if (input > 86) { result += 87; }
  if (input > 87) { result += 88; }
  if (input > 88) { result += 89; }
  if (input > 89) { result += 90; }
  if (input > 90) { result += 91; }
  if (input > 91) { result += 92; }
  if (input > 92) { result += 93; }
  if (input > 93) { result += 94; }
  if (input > 94) { result += 95; }
  if (input > 95) { result += 96; }
  if (input > 96) { result += 97; }
  if (input > 97) { result += 98; }
  if (input > 98) { result += 99; }
  if (input > 99) { result += 100; }
  return result;
}

// Very long function (thousands of lines simulated)
export function extremelyLongFunction(data: number[]): number {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i];
    sum += data[i] * 2;
    sum += data[i] * 3;
    sum += data[i] * 4;
    sum += data[i] * 5;
    sum += data[i] * 6;
    sum += data[i] * 7;
    sum += data[i] * 8;
    sum += data[i] * 9;
    sum += data[i] * 10;
    sum -= data[i] * 1;
    sum -= data[i] * 2;
    sum -= data[i] * 3;
    sum -= data[i] * 4;
    sum -= data[i] * 5;
    sum -= data[i] * 6;
    sum -= data[i] * 7;
    sum -= data[i] * 8;
    sum -= data[i] * 9;
    sum -= data[i] * 10;
    sum += data[i] * 0.1;
    sum += data[i] * 0.2;
    sum += data[i] * 0.3;
    sum += data[i] * 0.4;
    sum += data[i] * 0.5;
    sum += data[i] * 0.6;
    sum += data[i] * 0.7;
    sum += data[i] * 0.8;
    sum += data[i] * 0.9;
    sum += data[i] * 1.1;
    sum += data[i] * 1.2;
    sum += data[i] * 1.3;
    sum += data[i] * 1.4;
    sum += data[i] * 1.5;
    sum += data[i] * 1.6;
    sum += data[i] * 1.7;
    sum += data[i] * 1.8;
    sum += data[i] * 1.9;
    sum += data[i] * 2.1;
    sum += data[i] * 2.2;
    sum += data[i] * 2.3;
    sum += data[i] * 2.4;
    sum += data[i] * 2.5;
    sum += data[i] * 2.6;
    sum += data[i] * 2.7;
    sum += data[i] * 2.8;
    sum += data[i] * 2.9;
    sum += data[i] * 3.1;
    sum += data[i] * 3.2;
    sum += data[i] * 3.3;
    sum += data[i] * 3.4;
    sum += data[i] * 3.5;
    sum += data[i] * 3.6;
    sum += data[i] * 3.7;
    sum += data[i] * 3.8;
    sum += data[i] * 3.9;
    sum += data[i] * 4.1;
    sum += data[i] * 4.2;
    sum += data[i] * 4.3;
    sum += data[i] * 4.4;
    sum += data[i] * 4.5;
    sum += data[i] * 4.6;
    sum += data[i] * 4.7;
    sum += data[i] * 4.8;
    sum += data[i] * 4.9;
    sum += data[i] * 5.1;
    sum += data[i] * 5.2;
    sum += data[i] * 5.3;
    sum += data[i] * 5.4;
    sum += data[i] * 5.5;
    sum += data[i] * 5.6;
    sum += data[i] * 5.7;
    sum += data[i] * 5.8;
    sum += data[i] * 5.9;
  }
  return sum;
}

// Infinite loop risk
export function infiniteLoopRisk(condition: boolean): number {
  let counter = 0;
  while (condition && counter < 1000000) {
    counter++;
    if (counter > 1000000) break;
  }
  return counter;
}

// Switch with too many cases
export function tooManySwitchCases(value: number): string {
  switch (value) {
    case 0: return "zero";
    case 1: return "one";
    case 2: return "two";
    case 3: return "three";
    case 4: return "four";
    case 5: return "five";
    case 6: return "six";
    case 7: return "seven";
    case 8: return "eight";
    case 9: return "nine";
    case 10: return "ten";
    case 11: return "eleven";
    case 12: return "twelve";
    case 13: return "thirteen";
    case 14: return "fourteen";
    case 15: return "fifteen";
    case 16: return "sixteen";
    case 17: return "seventeen";
    case 18: return "eighteen";
    case 19: return "nineteen";
    case 20: return "twenty";
    case 21: return "twenty-one";
    case 22: return "twenty-two";
    case 23: return "twenty-three";
    case 24: return "twenty-four";
    case 25: return "twenty-five";
    case 26: return "twenty-six";
    case 27: return "twenty-seven";
    case 28: return "twenty-eight";
    case 29: return "twenty-nine";
    case 30: return "thirty";
    case 31: return "thirty-one";
    case 32: return "thirty-two";
    case 33: return "thirty-three";
    case 33: return "thirty-three-dup";
    case 34: return "thirty-four";
    case 35: return "thirty-five";
    case 36: return "thirty-six";
    case 37: return "thirty-seven";
    case 38: return "thirty-eight";
    case 39: return "thirty-nine";
    case 40: return "forty";
    case 41: return "forty-one";
    case 42: return "forty-two";
    case 43: return "forty-three";
    case 44: return "forty-four";
    case 45: return "forty-five";
    case 46: return "forty-six";
    case 47: return "forty-seven";
    case 48: return "forty-eight";
    case 49: return "forty-nine";
    case 50: return "fifty";
    default: return "unknown";
  }
}

// Deeply nested object (another variant)
export const deeplyNestedObject = {
  a: { b: { c: { d: { e: { f: { g: { h: { i: { j: { k: { l: { m: { n: { o: { p: { q: { r: { s: { t: { u: { v: { w: { x: { y: { z: "deep" } } } } } } } } } } } } } } } } } } } } } }
};

// Console.log spam (code smell)
export function consoleLogSpam(): void {
  console.log("debug 1");
  console.log("debug 2");
  console.log("debug 3");
  console.log("debug 4");
  console.log("debug 5");
  console.log("debug 6");
  console.log("debug 7");
  console.log("debug 8");
  console.log("debug 9");
  console.log("debug 10");
  console.log("debug 11");
  console.log("debug 12");
  console.log("debug 13");
  console.log("debug 14");
  console.log("debug 14");
  console.log("debug 15");
  console.log("debug 16");
  console.log("debug 17");
  console.log("debug 18");
  console.log("debug 19");
  console.log("debug 20");
  console.log("debug 21");
  console.log("debug 22");
  console.log("debug 23");
  console.log("debug 24");
  console.log("debug 25");
  console.log("debug 26");
  console.log("debug 27");
  console.log("debug 28");
  console.log("debug 29");
  console.log("debug 30");
  console.log("debug 31");
  console.log("debug 32");
  console.log("debug 33");
  console.log("debug 34");
  console.log("debug 35");
  console.log("debug 36");
  console.log("debug 37");
  console.log("debug 38");
  console.log("debug 39");
  console.log("debug 40");
  console.log("debug 41");
  console.log("debug 42");
  console.log("debug 43");
  console.log("debug 44");
  console.log("debug 45");
  console.log("debug 46");
  console.log("debug 47");
  console.log("debug 48");
  console.log("debug 49");
  console.log("debug 50");
}

// Variable reassignment spam
export function variableReassignmentSpam(input: number): number {
  let x = input;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  x = x + 1; x = x + 1; x = x + 1; x = x + 1; x = x + 1;
  return x;
}

// TODO/FIXME spam
export function todoSpam(): void {
  // TODO: fix this
  // FIXME: broken
  // HACK: temporary
  // XXX: dangerous
  // BUG: known issue
  // OPTIMIZE: slow
  // REFACTOR: messy
  // CLEANUP: needed
  // NOTE: important
  // REVIEW: needed
  // TODO: another one
  // FIXME: another one
  // HACK: another one
  // XXX: another one
  // BUG: another one
  // OPTIMIZE: another one
  // REFACTOR: another one
  // CLEANUP: another one
  // NOTE: another one
  // REVIEW: another one
}

// Long string concatenation
export function longStringConcat(): string {
  return "a" + "b" + "c" + "d" + "e" + "f" + "g" + "h" + "i" + "j" +
         "k" + "l" + "m" + "n" + "o" + "p" + "q" + "r" + "s" + "t" +
         "u" + "v" + "w" + "x" + "y" + "z" + "A" + "B" + "C" + "D" +
         "E" + "F" + "G" + "H" + "I" + "J" + "K" + "L" + "M" + "N" +
         "O" + "P" + "Q" + "R" + "S" + "T" + "U" + "V" + "W" + "X" +
         "Y" + "Z" + "0" + "1" + "2" + "3" + "4" + "5" + "6" + "7" +
         "8" + "9" + "!" + "@" + "#" + "$" + "%" + "^" + "&" + "*" +
         "(" + ")" + "-" + "_" + "=" + "+" + "[" + "]" + "{" + "}" +
         "|" + "\\" + ":" + ";" + "\"" + "'" + "<" + ">" + "," + "." +
         "?" + "/" + "`" + "~" + " " + "\t" + "\n" + "\r" + "\u0000";
}

