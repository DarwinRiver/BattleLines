// Anonymous play counts for Darwin River (#296). The counting lives in
// https://darwinriver.github.io/feedback/dr-feedback.js (window.DR), loaded by index.html; when it hasn't loaded
// (offline, a local build, or the player opted out), every call does nothing. Only fixed setting names and small
// numbers are sent: never a game's name, its players' names, its link or anything typed.
// What is recorded, and how to turn it off: https://darwinriver.github.io/privacy.html

type Value = number | string | boolean;

export function track(event: string, props: Record<string, Value> = {}): void {
  try {
    (window as unknown as { DR?: { track(e: string, p: Record<string, Value>): void } }).DR?.track(event, props);
  } catch {
    // counting must never break the game
  }
}
