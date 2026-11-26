/* Public URLs only; never credentials. The client appends /v1/waitlist.
 * The launch list is isolated from the existing iPhone list.
 * An empty base makes its form unavailable; nothing is saved locally.
 */
window.CLARITY_CONFIG = Object.freeze({
  waitlistApiBase: "https://clarity-api.tjagent.cc",
  launchWaitlistApiBase: "https://clarity-api.tjagent.cc/launch"
});
