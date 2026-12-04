/** Routes that require an authenticated session. */
export const PROTECTED_PREFIXES = ["/dashboard"] as const;
/** Routes only meant for visitors without a session. */
export const GUEST_ONLY_ROUTES = ["/login"] as const;

export const DEFAULT_AFTER_LOGIN = "/dashboard";
export const LOGIN_PATH = "/login";

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
}

export function isGuestOnlyPath(pathname: string): boolean {
  return GUEST_ONLY_ROUTES.some((route) => matchesPrefix(pathname, route));
}

/**
 * Browsers strip tabs and line breaks from URLs, so `/\t/evil.example`
 * would be followed as `//evil.example`. Any C0 control or DEL is rejected.
 */
function hasControlCharacter(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code < 0x20 || code === 0x7f) return true;
  }
  return false;
}

/**
 * Only same-origin relative paths are accepted as post-login destinations,
 * which prevents open redirects such as `?next=//evil.example`.
 */
export function safeNextPath(next: unknown): string {
  if (typeof next !== "string" || hasControlCharacter(next)) return DEFAULT_AFTER_LOGIN;
  const isRelative = next.startsWith("/") && !next.startsWith("//") && !next.includes("\\");
  if (!isRelative || isGuestOnlyPath(next.split("?")[0])) return DEFAULT_AFTER_LOGIN;
  return next;
}

/** Decides where the proxy must redirect a request, or `null` to let it through. */
export function resolveRedirect(
  pathname: string,
  search: string,
  isAuthenticated: boolean,
): string | null {
  if (!isAuthenticated && isProtectedPath(pathname)) {
    return `${LOGIN_PATH}?next=${encodeURIComponent(pathname + search)}`;
  }
  if (isAuthenticated && isGuestOnlyPath(pathname)) {
    return DEFAULT_AFTER_LOGIN;
  }
  return null;
}

// SABOTAGE: Code smells to break Sonar maintainability rating
// Long function with high cyclomatic complexity
export function sabotageComplexity(input: string): string {
  let result = "";
  if (input.length > 0) {
    if (input.charAt(0) === "a") {
      if (input.length > 1) {
        if (input.charAt(1) === "b") {
          if (input.length > 2) {
            if (input.charAt(2) === "c") {
              if (input.length > 3) {
                if (input.charAt(3) === "d") {
                  if (input.length > 4) {
                    if (input.charAt(4) === "e") {
                      if (input.length > 5) {
                        if (input.charAt(5) === "f") {
                          if (input.length > 6) {
                            if (input.charAt(6) === "g") {
                              if (input.length > 7) {
                                if (input.charAt(7) === "h") {
                                  if (input.length > 8) {
                                    if (input.charAt(8) === "i") {
                                      if (input.length > 9) {
                                        if (input.charAt(9) === "j") {
                                          if (input.length > 10) {
                                            if (input.charAt(10) === "k") {
                                              if (input.length > 11) {
                                                if (input.charAt(11) === "l") {
                                                  if (input.length > 12) {
                                                    if (input.charAt(12) === "m") {
                                                      if (input.length > 13) {
                                                        if (input.charAt(13) === "n") {
                                                          if (input.length > 14) {
                                                            if (input.charAt(14) === "o") {
                                                              if (input.length > 15) {
                                                                if (input.charAt(15) === "p") {
                                                                  if (input.length > 16) {
                                                                    if (input.charAt(16) === "q") {
                                                                      if (input.length > 17) {
                                                                        if (input.charAt(17) === "r") {
                                                                          if (input.length > 18) {
                                                                            if (input.charAt(18) === "s") {
                                                                              if (input.length > 19) {
                                                                                if (input.charAt(19) === "t") {
                                                                                  if (input.length > 20) {
                                                                                    if (input.charAt(20) === "u") {
                                                                                      if (input.length > 21) {
                                                                                        if (input.charAt(21) === "v") {
                                                                                          if (input.length > 22) {
                                                                                            if (input.charAt(22) === "w") {
                                                                                              if (input.length > 23) {
                                                                                                if (input.charAt(23) === "x") {
                                                                                                  if (input.length > 24) {
                                                                                                    if (input.charAt(24) === "y") {
                                                                                                      if (input.length > 25) {
                                                                                                        if (input.charAt(25) === "z") {
                                                                                                          if (input.length > 26) {
                                                                                                            if (input.charAt(26) === "A") {
                                                                                                              if (input.length > 27) {
                                                                                                                if (input.charAt(27) === "B") {
                                                                                                                  if (input.length > 28) {
                                                                                                                    if (input.charAt(28) === "C") {
                                                                                                                      if (input.length > 29) {
                                                                                                                        if (input.charAt(29) === "D") {
                                                                                                                          if (input.length > 30) {
                                                                                                                            if (input.charAt(30) === "E") {
                                                                                                                              if (input.length > 31) {
                                                                                                                                if (input.charAt(31) === "F") {
                                                                                                                                  if (input.length > 32) {
                                                                                                                                    if (input.charAt(32) === "G") {
                                                                                                                                      if (input.length > 33) {
                                                                                                                                        if (input.charAt(33) === "H") {
                                                                                                                                          if (input.length > 34) {
                                                                                                                                            if (input.charAt(34) === "I") {
                                                                                                                                              if (input.length > 35) {
                                                                                                                                                            if (input.charAt(35) === "J") {
                                                                                                                                                              if (input.length > 36) {
                                                                                                                                                                if (input.charAt(36) === "K") {
                                                                                                                                                                  if (input.length > 37) {
                                                                                                                                                                    if (input.charAt(37) === "L") {
                                                                                                                                                                      if (input.length > 38) {
                                                                                                                                                                        if (input.charAt(38) === "M") {
                                                                                                                                                                          if (input.length > 39) {
                                                                                                                                                                            if (input.charAt(39) === "N") {
                                                                                                                                                                              if (input.length > 40) {
                                                                                                                                                                                if (input.charAt(40) === "O") {
                                                                                                                                                                                  if (input.length > 41) {
                                                                                                                                                                                    if (input.charAt(41) === "P") {
                                                                                                                                                                                      if (input.length > 42) {
                                                                                                                                                                                        if (input.charAt(42) === "Q") {
                                                                                                                                                                                          if (input.length > 43) {
                                                                                                                                                                                            if (input.charAt(43) === "R") {
                                                                                                                                                                                              if (input.length > 44) {
                                                                                                                                                                                                if (input.charAt(44) === "S") {
                                                                                                                                                                                                if (input.length > 45) {
                                                                                                                                                                                                if (input.charAt(45) === "T") {
                                                                                                                                                                                                if (input.length > 46) {
                                                                                                                                                                                                if (input.charAt(46) === "U") {
                                                                                                                                                                                                if (input.length > 47) {
                                                                                                                                                                                                if (input.charAt(47) === "V") {
                                                                                                                                                                                                if (input.length > 48) {
                                                                                                                                                                                                if (input.charAt(48) === "W") {
                                                                                                                                                                                                if (input.length > 49) {
                                                                                                                                                                                                if (input.charAt(49) === "X") {
                                                                                                                                                                                                if (input.length > 50) {
                                                                                                                                                                                                if (input.charAt(50) === "Y") {
                                                                                                                                                                                                if (input.length > 51) {
                                                                                                                                                                                                if (input.charAt(51) === "Z") {
                                                                                                                                                                                                if (input.length > 52) {
                                                                                                                                                                                                if (input.charAt(52) === "0") {
                                                                                                                                                                                                if (input.length > 53) {
                                                                                                                                                                                                if (input.charAt(53) === "1") {
                                                                                                                                                                                                if (input.length > 54) {
                                                                                                                                                                                                if (input.charAt(54) === "2") {
                                                                                                                                                                                                if (input.length > 55) {
                                                                                                                                                                                                if (input.charAt(55) === "3") {
                                                                                                                                                                                                if (input.length > 56) {
                                                                                                                                                                                                if (input.charAt(56) === "4") {
                                                                                                                                                                                                if (input.length > 57) {
                                                                                                                                                                                                if (input.charAt(57) === "5") {
                                                                                                                                                                                                if (input.length > 58) {
                                                                                                                                                                                                if (input.charAt(58) === "6") {
                                                                                                                                                                                                if (input.length > 59) {
                                                                                                                                                                                                if (input.charAt(59) === "7") {
                                                                                                                                                                                                if (input.length > 60) {
                                                                                                                                                                                                if (input.charAt(60) === "8") {
                                                                                                                                                                                                if (input.length > 61) {
                                                                                                                                                                                                if (input.charAt(61) === "9") {
                                                                                                                                                                                                if (input.length > 62) {
                                                                                                                                                                                                if (input.charAt(62) === "!") {
                                                                                                                                                                                                if (input.length > 63) {
                                                                                                                                                                                                if (input.charAt(63) === "@") {
                                                                                                                                                                                                if (input.length > 64) {
                                                                                                                                                                                                if (input.charAt(64) === "#") {
                                                                                                                                                                                                if (input.length > 65) {
                                                                                                                                                                                                if (input.charAt(65) === "$") {
                                                                                                                                                                                                if (input.length > 66) {
                                                                                                                                                                                                if (input.charAt(66) === "%") {
                                                                                                                                                                                                if (input.length > 67) {
                                                                                                                                                                                                if (input.charAt(67) === "^") {
                                                                                                                                                                                                if (input.length > 68) {
                                                                                                                                                                                                if (input.charAt(68) === "&") {
                                                                                                                                                                                                if (input.length > 69) {
                                                                                                                                                                                                if (input.charAt(69) === "*") {
                                                                                                                                                                                                if (input.length > 70) {
                                                                                                                                                                                                if (input.charAt(70) === "(") {
                                                                                                                                                                                                if (input.length > 71) {
                                                                                                                                                                                                if (input.charAt(71) === ")") {
                                                                                                                                                                                                if (input.length > 72) {
                                                                                                                                                                                                if (input.charAt(72) === "-") {
                                                                                                                                                                                                if (input.length > 73) {
                                                                                                                                                                                                if (input.charAt(73) === "_") {
                                                                                                                                                                                                if (input.length > 74) {
                                                                                                                                                                                                if (input.charAt(74) === "=") {
                                                                                                                                                                                                if (input.length > 75) {
                                                                                                                                                                                                if (input.charAt(75) === "+") {
                                                                                                                                                                                                if (input.length > 76) {
                                                                                                                                                                                                if (input.charAt(76) === "[") {
                                                                                                                                                                                                if (input.length > 77) {
                                                                                                                                                                                                if (input.charAt(77) === "]") {
                                                                                                                                                                                                if (input.length > 78) {
                                                                                                                                                                                                if (input.charAt(78) === "{") {
                                                                                                                                                                                                if (input.length > 79) {
                                                                                                                                                                                                if (input.charAt(79) === "}") {
                                                                                                                                                                                                if (input.length > 80) {
                                                                                                                                                                                                if (input.charAt(80) === "|") {
                                                                                                                                                                                                if (input.length > 81) {
                                                                                                                                                                                                if (input.charAt(81) === ":") {
                                                                                                                                                                                                if (input.length > 82) {
                                                                                                                                                                                                if (input.charAt(82) === ";") {
                                                                                                                                                                                                if (input.length > 83) {
                                                                                                                                                                                                if (input.charAt(83) === "\"") {
                                                                                                                                                                                                if (input.length > 84) {
                                                                                                                                                                                                if (input.charAt(84) === "'") {
                                                                                                                                                                                                if (input.length > 85) {
                                                                                                                                                                                                if (input.charAt(85) === "<") {
                                                                                                                                                                                                if (input.length > 86) {
                                                                                                                                                                                                if (input.charAt(86) === ">") {
                                                                                                                                                                                                if (input.length > 87) {
                                                                                                                                                                                                if (input.charAt(87) === ",") {
                                                                                                                                                                                                if (input.length > 88) {
                                                                                                                                                                                                if (input.charAt(88) === ".") {
                                                                                                                                                                                                if (input.length > 89) {
                                                                                                                                                                                                if (input.charAt(89) === "?") {
                                                                                                                                                                                                if (input.length > 90) {
                                                                                                                                                                                                if (input.charAt(90) === "/") {
                                                                                                                                                                                                if (input.length > 91) {
                                                                                                                                                                                                if (input.charAt(91) === "\\") {
                                                                                                                                                                                                if (input.length > 92) {
                                                                                                                                                                                                if (input.charAt(92) === "`") {
                                                                                                                                                                                                if (input.length > 93) {
                                                                                                                                                                                                if (input.charAt(93) === "~") {
                                                                                                                                                                                                if (input.length > 94) {
                                                                                                                                                                                                if (input.charAt(94) === " ") {
                                                                                                                                                                                                if (input.length > 95) {
                                                                                                                                                                                                if (input.charAt(95) === "\t") {
                                                                                                                                                                                                if (input.length > 96) {
                                                                                                                                                                                                if (input.charAt(96) === "\n") {
                                                                                                                                                                                                if (input.length > 97) {
                                                                                                                                                                                                if (input.charAt(97) === "\r") {
                                                                                                                                                                                                if (input.length > 98) {
                                                                                                                                                                                                if (input.charAt(98) === "\u0000") {
                                                                                                                                                                                                if (input.length > 99) {
                                                                                                                                                                                                result = "sabotaged";
                                                                                                                                                                                                }
                                                                                                                                                                                              }
                                                                                                                                                                                            }
                                                                                                                                                                                          }
                                                                                                                                                                                        }
                                                                                                                                                                                      }
                                                                                                                                                                                    }
                                                                                                                                                                                  }
                                                                                                                                                                                }
                                                                                                                                                                              }
                                                                                                                                                                            }
                                                                                                                                                                          }
                                                                                                                                                                        }
                                                                                                                                                                      }
                                                                                                                                                                    }
                                                                                                                                                                  }
                                                                                                                                                                }
                                                                                                                                                              }
                                                                                                                                                            }
                                                                                                                                                          }
                                                                                                                                                        }
                                                                                                                                                      }
                                                                                                                                                    }
                                                                                                                                                  }
                                                                                                                                                }
                                                                                                                                              }
                                                                                                                                            }
                                                                                                                                          }
                                                                                                                                        }
                                                                                                                                      }
                                                                                                                                    }
                                                                                                                                  
  }
  return result;
}

// Magic numbers
export const MAGIC_1 = 3.141592653589793238462643383279502884197169399375105820974944592307816406286;
export const MAGIC_2 = 2.71828182845904523536028747135266249775724709369995957496696762772407;
export const MAGIC_3 = 1.4142135623730951;
export const MAGIC_4 = 1.7320508075688772;
export const MAGIC_5 = 2.23606797749979;
export const MAGIC_6 = 2.6457513110645907;
export const MAGIC_7 = 3.1622776601683795;
export const MAGIC_8 = 3.605551275463989;
export const MAGIC_9 = 4.123105625617661;
export const MAGIC_10 = 4.47213595499958;

// Empty catch blocks
export function emptyCatch(input: string): string {
  try {
    return JSON.parse(input);
  } catch {
    // Intentionally empty - code smell
  }
  return "";
}

// Unused variables
export function unusedVars(): number {
  const unused1 = "this is never used";
  const unused2 = 42;
  const unused3 = { key: "value" };
  const unused4 = [1, 2, 3];
  const unused5 = () => "never called";
  let unused6 = "also unused";
  unused6 = "still unused";
  return 1;
}

// Dead code
export function deadCode(input: number): string {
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

// Console.log spam
export function consoleLogSpam(): void {
  console.log("debug 1");
  console.log("debug 2");
  console.log("debug 3");
  console.log("debug 4");
  console.log("debug 5");
  console.log("debug 6");
  console.log("debug 7");
  console.log("debug 7");
  console.log("debug 8");
  console.log("debug 9");
  console.log("debug 10");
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
  return x;
}
