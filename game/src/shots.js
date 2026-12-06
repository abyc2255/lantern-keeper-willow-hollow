/* shots.js — staging the game for its screenshots.
   ?shot=start  the lane at dusk, nothing done yet
   ?shot=play   key found, firefly caught, the keeper talking
   ?shot=end    lantern lit, shrine door open, the ending banner
   The shots are real renders of the game's own code: this only sets
   the state the game itself would reach by playing. */

import { useHotspot } from './story.js';
import { openDialogue } from './dialogue.js';

export function applyShot(state, params) {
  const shot = params.get('shot');
  if (!shot) return false;
  if (shot === 'start') {
    return true;
  }
  if (shot === 'play') {
    useHotspot(state, 'well');
    useHotspot(state, 'fireflies');
    state.dialogue = null;
    openDialogue(state, { speaker: '阿灯', text: '萤火虫肯进你的罐子，说明它信你。去点石灯吧，灯一亮，路就有了。' });
    return true;
  }
  if (shot === 'end') {
    useHotspot(state, 'well');
    useHotspot(state, 'fireflies');
    useHotspot(state, 'lantern');
    useHotspot(state, 'door');
    state.dialogue = null;
    return true;
  }
  return false;
}
