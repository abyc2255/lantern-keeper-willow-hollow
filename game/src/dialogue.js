/* dialogue.js — the dialogue box that sits over the scene.
   One job: hold the open line, open a new one, close it. Rendering
   lives in scene.js; this is the state the rest of the game reads. */

export function openDialogue(state, line) {
  state.dialogue = line;
}

export function closeDialogue(state) {
  state.dialogue = null;
}

export function dialogueOpen(state) {
  return state.dialogue !== null;
}

/** The dialogue box rect on the 1280x720 scene, or null when closed. */
export function dialogueRect(state) {
  if (!state.dialogue) return null;
  return { x: 140, y: 500, w: 1000, h: 118 };
}
