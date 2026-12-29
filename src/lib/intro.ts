export const INTRO_KEY = "spyder_intro_seen";
export const REPLAY_EVENT = "spyder:replay-intro";

/** Runs before first paint: decides whether the intro should be visible. */
export const INTRO_SCRIPT = `try{document.documentElement.dataset.intro=sessionStorage.getItem("${INTRO_KEY}")?"seen":"play"}catch(e){}`;
