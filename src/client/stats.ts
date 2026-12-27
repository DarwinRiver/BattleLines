// Anonymous play counts (#296) and feedback (#297) for Darwin River. The counting lives in
// https://darwinriver.github.io/feedback/dr-feedback.js (window.DR), loaded by index.html; when it hasn't loaded
// (offline, a local build, or the player opted out), every call does nothing. Only fixed setting names and small
// numbers are sent: never a game's name, its players' names, its link or anything typed.
// What is recorded, and how to turn it off: https://darwinriver.github.io/privacy.html

type Value = number | string | boolean;
interface DR {
  track(event: string, props: Record<string, Value>): void;
  askFeedback(opts: { context: string; question: string }): boolean;
  openFeedback(opts: { context: string; question: string }): void;
}
const dr = (): DR | undefined => (window as unknown as { DR?: DR }).DR;

export function track(event: string, props: Record<string, Value> = {}): void {
  try {
    dr()?.track(event, props);
  } catch {
    // counting must never break the game
  }
}

/** Offers the feedback panel at a natural pause (#297); dr-feedback.js decides whether to show it (now and then). */
export function askFeedback(context: string, question: string): void {
  try { dr()?.askFeedback({ context, question }); } catch { /* as above */ }
}

/** Opens the feedback panel now (#297). False when the script hasn't loaded, so the page can say so. */
export function openFeedbackPanel(opts: { context: string; question: string }): boolean {
  try {
    const d = dr();
    if (!d) return false;
    d.openFeedback(opts);
    return true;
  } catch {
    return false;
  }
}
