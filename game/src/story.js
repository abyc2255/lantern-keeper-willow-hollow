/* story.js — the state of Willow Hollow and the little puzzle chain.
   One job: know what the player has done, decide what a click means,
   and remember it so the keeper's lines change. */

export const ITEM_JAR = 'jar';
export const ITEM_KEY = 'key';

export function newGameState() {
  return {
    // What the player carries. The jar is there from the start;
    // the brass key is fished out of the well.
    inventory: [ITEM_JAR],
    hasKey: false,
    jarGlowing: false,
    lanternLit: false,
    doorOpen: false,
    won: false,
    // Dialogue box state.
    dialogue: null, // { speaker, text } or null
    // Small flourishes the scene reads.
    fireflyCaught: 0,
    catPetted: 0,
    wellPeeked: 0,
    moves: 0,
  };
}

export function hasItem(state, item) {
  return state.inventory.includes(item);
}

export function addItem(state, item) {
  if (!hasItem(state, item)) state.inventory.push(item);
}

/* The keeper remembers what you did: his lines follow the story. */
export function keeperLine(state) {
  if (state.won) return '灯亮了，门开了。柳洼的夜，今晚有了归处。谢谢你，赶路人。';
  if (state.doorOpen) return '进去吧，里面暖和。神龛里的灯芯，我守了三十年。';
  if (state.lanternLit) return '石灯亮了！你看，小路都看得清了。只剩神龛的门了——铜钥匙，还在你手里吧？';
  if (state.jarGlowing) return '萤火虫肯进你的罐子，说明它信你。去点石灯吧，灯一亮，路就有了。';
  if (state.hasKey) return '钥匙找到了？好。萤火虫在柳树边上飞，捉一只放进罐子，石灯就能亮。';
  return '天黑了，神龛的门锁着，石灯也没点。你帮我看看井边，再看看柳树下的萤火虫？';
}

export function catLine(state) {
  if (state.lanternLit) return '黑猫在灯光里眯起眼睛，尾巴轻轻敲着篱笆。';
  const lines = [
    '黑猫蹲在篱笆上，尾巴一甩一甩，盯着井边的木桶。',
    '“喵。”它往井的方向看了一眼，又看回你。',
    '黑猫打了个哈欠，耳朵朝柳树那边转了转。',
  ];
  return lines[state.catPetted % lines.length];
}

/**
 * Resolve a click on a hotspot. Returns an outcome the main loop turns
 * into dialogue, sound and scene changes:
 *   { say, sound, event } — event is one of
 *   'got-key' | 'caught-firefly' | 'lit-lantern' | 'opened-door' | null.
 */
export function useHotspot(state, id) {
  state.moves += 1;
  switch (id) {
    case 'well': {
      if (!state.hasKey) {
        state.hasKey = true;
        addItem(state, ITEM_KEY);
        return {
          say: { speaker: '你', text: '摇上木桶——桶底沉着一把铜钥匙，还带着井水的凉气。' },
          sound: 'pickup',
          event: 'got-key',
        };
      }
      state.wellPeeked += 1;
      return {
        say: { speaker: '你', text: state.wellPeeked > 1 ? '井水黑黑的，只映着月亮。钥匙已经拿走了。' : '井里只剩水声了。' },
        sound: 'click',
        event: null,
      };
    }
    case 'fireflies': {
      if (!state.jarGlowing) {
        state.jarGlowing = true;
        state.fireflyCaught = 1;
        return {
          say: { speaker: '你', text: '一只萤火虫飞进玻璃罐，罐子亮起一小团绿莹莹的光。' },
          sound: 'pickup',
          event: 'caught-firefly',
        };
      }
      return {
        say: { speaker: '你', text: '萤火虫在罐里安静地发着光，像揣着一颗小星星。' },
        sound: 'click',
        event: null,
      };
    }
    case 'lantern': {
      if (state.lanternLit) {
        return {
          say: { speaker: '你', text: '石灯亮着，暖黄的光铺满了小路。' },
          sound: 'click',
          event: null,
        };
      }
      if (!state.jarGlowing) {
        return {
          say: { speaker: '你', text: '石灯里没有光。得找一点活的光来——柳树边的萤火虫，也许肯帮忙。' },
          sound: 'hint',
          event: null,
        };
      }
      state.lanternLit = true;
      return {
        say: { speaker: '你', text: '把罐子凑近灯芯——呼，石灯亮了，整条小路都暖了起来。' },
        sound: 'lantern',
        event: 'lit-lantern',
      };
    }
    case 'door': {
      if (state.doorOpen) {
        return {
          say: { speaker: '阿灯', text: '门开着呢，进去歇歇脚。' },
          sound: 'click',
          event: null,
        };
      }
      if (!state.hasKey) {
        return {
          say: { speaker: '你', text: '神龛的门锁着，铜锁冰凉。钥匙会在哪儿呢？' },
          sound: 'hint',
          event: null,
        };
      }
      state.doorOpen = true;
      state.won = true;
      return {
        say: { speaker: '阿灯', text: '开了！开了！三十年了，神龛的灯今晚终于能亮了。' },
        sound: 'unlock',
        event: 'opened-door',
      };
    }
    case 'keeper': {
      return {
        say: { speaker: '阿灯', text: keeperLine(state) },
        sound: 'click',
        event: null,
      };
    }
    case 'cat': {
      state.catPetted += 1;
      return {
        say: { speaker: '黑猫', text: catLine(state) },
        sound: 'mew',
        event: null,
      };
    }
    default:
      return { say: null, sound: 'click', event: null };
  }
}

/** The one-line objective the top of the screen shows. */
export function objectiveLine(state) {
  if (state.won) return '神龛的门开了——柳洼的夜亮起来了。';
  if (state.lanternLit) return '石灯已点亮。用铜钥匙打开神龛的门。';
  if (state.jarGlowing) return '罐里有了萤火虫。去点亮石灯。';
  if (state.hasKey) return '找到了铜钥匙。去柳树边捉一只萤火虫。';
  return '天黑了：帮守灯人阿灯点亮柳洼——先看看井边和柳树。';
}
