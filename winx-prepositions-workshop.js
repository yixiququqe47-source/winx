/* =========================================================================
   ✨ WINX CLUB — MAGIC PREPOSITIONS WORKSHOP (A1) ✨
   Miro Web SDK v2 builder script.

   HOW TO RUN
   ----------
   Open your Miro board, open the code/console window (where `miro.board`
   is available) and paste this whole file, then run it.
   Everything it creates is a normal, fully MOVABLE board item — nothing is
   locked, so learners can drag every card, fairy and word around freely.

   It is safe to re-run: it just adds another fresh copy of the workshop.
   ========================================================================= */

(async () => {
  if (typeof miro === 'undefined' || !miro.board) {
    console.error('❌ `miro.board` is not available here. Paste this into the Miro Web SDK console on an open board.');
    return;
  }

  /* ----------------------------------------------------------------------
     🎨  WINX PALETTE & FONTS
  ---------------------------------------------------------------------- */
  const C = {
    bg:       '#2B0A4A', // deep magic-purple stage
    bg2:      '#3D0E6B',
    magenta:  '#E81F76',
    hotpink:  '#FF4FA3',
    pink:     '#FF8FC2',
    lilac:    '#C77DFF',
    purple:   '#7B2FF7',
    cyan:     '#21D4FD',
    sky:      '#3AC6FF',
    teal:     '#1FC8C8',
    gold:     '#FFD23F',
    sun:      '#FFB300',
    white:    '#FFFFFF',
    soft:     '#F3D9FF',
  };
  const F = {
    title: 'fredoka_one',   // chunky, cartoon Winx-logo feel
    head:  'titan_one',
    word:  'fredoka_one',
    body:  'open_sans',
    hand:  'caveat',
  };

  const made = []; // collect everything so we can zoom to it at the end

  /* ----------------------------------------------------------------------
     🧱  TINY HELPERS
  ---------------------------------------------------------------------- */
  const shape = async (o) => {
    const it = await miro.board.createShape({
      content: o.text ? `<p>${o.text}</p>` : '',
      shape: o.shape || 'round_rectangle',
      x: o.x, y: o.y, width: o.w, height: o.h,
      style: {
        fillColor: o.fill ?? '#ffffff',
        fillOpacity: o.fillOpacity ?? 1,
        color: o.color ?? C.white,
        fontFamily: o.font ?? F.body,
        fontSize: o.fontSize ?? 24,
        textAlign: o.align ?? 'center',
        textAlignVertical: o.valign ?? 'middle',
        borderColor: o.border ?? C.white,
        borderWidth: o.borderW ?? 0,
        borderOpacity: o.borderO ?? 1,
        borderStyle: o.borderStyle ?? 'normal',
      },
    });
    made.push(it);
    return it;
  };

  const text = async (o) => {
    const style = {
      color: o.color ?? C.white,
      fontFamily: o.font ?? F.body,
      fontSize: o.fontSize ?? 24,
      textAlign: o.align ?? 'center',
    };
    if (o.fill) style.fillColor = o.fill;
    const it = await miro.board.createText({
      content: o.text, x: o.x, y: o.y, width: o.w, style,
    });
    made.push(it);
    return it;
  };

  const sticky = async (o) => {
    const it = await miro.board.createStickyNote({
      content: o.text,
      x: o.x, y: o.y, width: o.w ?? 220,
      shape: o.shape ?? 'square',
      style: {
        fillColor: o.fill ?? 'light_pink',
        textAlign: 'center',
        textAlignVertical: 'middle',
      },
    });
    made.push(it);
    return it;
  };

  /* ======================================================================
     0)  STAGE BACKDROP + SPARKLES  (movable, just a big card behind)
  ====================================================================== */
  const W = 3000;          // stage width
  await shape({ x: 0, y: 380, w: W, h: 4400, shape: 'round_rectangle',
               fill: C.bg, border: C.lilac, borderW: 6 });

  // scattered sparkles for the Winx "magic dust" vibe
  const sparkles = ['✨','⭐','💫','🌟','✦'];
  for (let i = 0; i < 26; i++) {
    await text({
      text: sparkles[i % sparkles.length],
      x: -1380 + Math.round(Math.random() * 2760),
      y: -1450 + Math.round(Math.random() * 4150),
      w: 60, fontSize: 18 + Math.round(Math.random() * 26), color: C.gold,
    });
  }

  /* ======================================================================
     1)  TITLE BANNER
  ====================================================================== */
  await shape({ x: 0, y: -1560, w: 2300, h: 230, shape: 'round_rectangle',
               fill: C.magenta, border: C.gold, borderW: 6 });
  await text({ text: '✨ WINX CLUB ✨', x: 0, y: -1620, w: 2000,
               font: F.title, fontSize: 84, color: C.gold });
  await text({ text: 'Magic Prepositions Workshop · A1', x: 0, y: -1520, w: 2000,
               font: F.head, fontSize: 38, color: C.white });

  // "How to play" ribbon
  await shape({ x: 0, y: -1350, w: 2000, h: 130, shape: 'round_rectangle',
               fill: C.purple, border: C.lilac, borderW: 3 });
  await text({
    text: '🪄 <b>How to play:</b> drag the glowing word-cards & the fairies. Drop a preposition into every ____ slot. Move a fairy IN / ON / UNDER the Magic Box!',
    x: 0, y: -1350, w: 1900, font: F.body, fontSize: 26, color: C.white });

  /* ======================================================================
     2)  MAGIC VOCABULARY — 8 preposition reference cards (2 rows × 4)
  ====================================================================== */
  await text({ text: '📖  Magic Vocabulary', x: 0, y: -1175, w: 1400,
               font: F.head, fontSize: 44, color: C.gold });

  const vocab = [
    { p: 'IN',          ex: 'Bloom is <b>in</b> the castle',        e: '🏰', c: C.cyan    },
    { p: 'ON',          ex: 'The crown is <b>on</b> the table',     e: '👑', c: C.sun     },
    { p: 'UNDER',       ex: 'Kiko is <b>under</b> the bed',         e: '🐰', c: C.teal    },
    { p: 'NEXT TO',     ex: 'Stella is <b>next to</b> Bloom',       e: '👭', c: C.hotpink },
    { p: 'BEHIND',      ex: 'Flora is <b>behind</b> the tree',      e: '🌳', c: C.lilac   },
    { p: 'IN FRONT OF', ex: 'Musa is <b>in front of</b> the stage', e: '🎤', c: C.magenta },
    { p: 'BETWEEN',     ex: 'Tecna is <b>between</b> the girls',    e: '🧍', c: C.purple  },
    { p: 'ABOVE',       ex: 'Stars are <b>above</b> Alfea',         e: '🌟', c: C.sky     },
  ];
  const vW = 540, vH = 200, vGapX = 40, vGapY = 40;
  const vStartX = -((4 * vW + 3 * vGapX) / 2) + vW / 2;
  for (let i = 0; i < vocab.length; i++) {
    const col = i % 4, row = Math.floor(i / 4);
    const x = vStartX + col * (vW + vGapX);
    const y = -1030 + row * (vH + vGapY);
    const v = vocab[i];
    await shape({ x, y, w: vW, h: vH, fill: v.c, border: C.white, borderW: 3 });
    await text({ text: `${v.e}  <b>${v.p}</b>`, x, y: y - 38, w: vW - 40,
                 font: F.word, fontSize: 40, color: C.white });
    await text({ text: v.ex, x, y: y + 42, w: vW - 60,
                 font: F.body, fontSize: 24, color: C.white });
  }

  /* ======================================================================
     3)  THE WINX FAIRIES — 6 draggable character tokens
  ====================================================================== */
  await text({ text: '🧚‍♀️  Drag your favourite fairy!', x: 0, y: -510, w: 1600,
               font: F.head, fontSize: 44, color: C.gold });

  const fairies = [
    { n: 'BLOOM',  e: '🔥🧚‍♀️', c: C.sky     },
    { n: 'STELLA', e: '☀️🧚‍♀️', c: C.sun     },
    { n: 'FLORA',  e: '🌸🧚‍♀️', c: C.pink    },
    { n: 'MUSA',   e: '🎵🧚‍♀️', c: C.magenta },
    { n: 'TECNA',  e: '💻🧚‍♀️', c: C.purple  },
    { n: 'AISHA',  e: '🌊🧚‍♀️', c: C.teal    },
  ];
  const fW = 320, fH = 300, fGap = 60;
  const fStartX = -((6 * fW + 5 * fGap) / 2) + fW / 2;
  for (let i = 0; i < fairies.length; i++) {
    const x = fStartX + i * (fW + fGap);
    const y = -330;
    const f = fairies[i];
    await shape({ x, y, w: fW, h: fH, shape: 'round_rectangle',
                  fill: f.c, border: C.white, borderW: 4 });
    await text({ text: f.e, x, y: y - 50, w: fW - 30, fontSize: 86, color: C.white });
    await text({ text: `<b>${f.n}</b>`, x, y: y + 95, w: fW - 30,
                 font: F.word, fontSize: 34, color: C.white });
  }

  /* ======================================================================
     4)  MANIPULATION PLAYGROUND — move the fairy around the Magic Box
  ====================================================================== */
  await text({ text: '🎮  Move me around the Magic Box!', x: -700, y: -90, w: 1500,
               font: F.head, fontSize: 40, color: C.gold });

  // The Magic Box (a big movable box)
  const boxX = -700, boxY = 360, boxS = 460;
  await shape({ x: boxX, y: boxY, w: boxS, h: boxS, shape: 'can',
                fill: C.purple, border: C.gold, borderW: 5,
                text: '📦', fontSize: 120 });
  await text({ text: '<b>THE MAGIC BOX</b>', x: boxX, y: boxY + 5, w: boxS,
               font: F.word, fontSize: 30, color: C.white });

  // spatial hint labels around the box
  const ring = [
    { t: 'ABOVE ⬆️',        dx: 0,    dy: -330 },
    { t: 'ON',              dx: 0,    dy: -250 },
    { t: 'IN',              dx: 0,    dy: 0    },
    { t: 'UNDER ⬇️',        dx: 0,    dy: 330  },
    { t: 'NEXT TO ➡️',      dx: 360,  dy: 0    },
    { t: '⬅️ NEXT TO',      dx: -360, dy: 0    },
    { t: 'BEHIND',          dx: 250,  dy: -200 },
    { t: 'IN FRONT OF',     dx: -250, dy: 220  },
  ];
  for (const r of ring) {
    await shape({ x: boxX + r.dx, y: boxY + r.dy, w: 230, h: 70,
                  shape: 'round_rectangle', fill: C.hotpink, border: C.white,
                  borderW: 2, text: `<b>${r.t}</b>`, font: F.body, fontSize: 22 });
  }
  // the movable fairy token used to demonstrate
  await shape({ x: boxX - 360, y: boxY - 330, w: 200, h: 200, shape: 'circle',
                fill: C.cyan, border: C.gold, borderW: 4,
                text: '🧚‍♀️<br>move me!', font: F.body, fontSize: 22 });

  /* ======================================================================
     5)  WORD BANK + DROP-SLOT SENTENCES (drag a word into each ____)
  ====================================================================== */
  await text({ text: '🪄  Word Bank — drag a word into each gap', x: 760, y: -90,
               w: 1500, font: F.head, fontSize: 38, color: C.gold });

  // word bank chips
  const bank = ['in', 'on', 'under', 'next to', 'behind', 'between'];
  const bColors = [C.cyan, C.sun, C.teal, C.hotpink, C.lilac, C.magenta];
  const bW = 230, bH = 90, bGap = 30;
  const bStartX = 760 - ((3 * bW + 2 * bGap) / 2) + bW / 2;
  for (let i = 0; i < bank.length; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    await shape({
      x: bStartX + col * (bW + bGap),
      y: 30 + row * (bH + bGap),
      w: bW, h: bH, shape: 'round_rectangle',
      fill: bColors[i], border: C.white, borderW: 3,
      text: `<b>${bank[i]}</b>`, font: F.word, fontSize: 30,
    });
  }

  // sentence cards with a dashed drop-slot
  const sentences = [
    { a: 'Bloom is',  z: 'the castle. 🏰' },
    { a: 'Kiko is',   z: 'the bed. 🐰' },
    { a: 'Stella is', z: 'Flora and Musa. 👭' },
    { a: 'The crown is', z: 'the table. 👑' },
  ];
  const sX = 760, sW = 920, sH = 110, sGap = 26;
  for (let i = 0; i < sentences.length; i++) {
    const y = 290 + i * (sH + sGap);
    await shape({ x: sX, y, w: sW, h: sH, shape: 'round_rectangle',
                  fill: C.bg2, border: C.lilac, borderW: 2 });
    await text({ text: sentences[i].a, x: sX - sW / 2 + 200, y: y - 4, w: 360,
                 font: F.body, fontSize: 28, color: C.white, align: 'right' });
    // the empty drop slot (dashed) — learners drop a word chip on top of it
    await shape({ x: sX - 20, y, w: 190, h: 70, shape: 'round_rectangle',
                  fill: C.white, fillOpacity: 0.12, border: C.gold, borderW: 3,
                  borderStyle: 'dashed', text: '____', font: F.word,
                  fontSize: 26, color: C.gold });
    await text({ text: sentences[i].z, x: sX + sW / 2 - 200, y: y - 4, w: 360,
                 font: F.body, fontSize: 28, color: C.white, align: 'left' });
  }

  /* ======================================================================
     6)  SPEAKING / EXTENSION TASK  (sticky notes - movable prompts)
  ====================================================================== */
  await text({ text: '💬  Speaking Magic — ask your partner', x: 0, y: 1080, w: 1800,
               font: F.head, fontSize: 42, color: C.gold });

  const prompts = [
    "Where is Bloom?\n🏰 …in the castle.",
    "Where is Kiko?\n🐰 …under the bed.",
    "Where is Stella?\n☀️ …next to Bloom.",
    "Draw your own\nWinx scene & ask:\nWhere is …? 🎨",
  ];
  const stColors = ['light_pink', 'light_yellow', 'violet', 'light_blue'];
  const pGap = 470;
  const pStartX = -((prompts.length - 1) * pGap) / 2;
  for (let i = 0; i < prompts.length; i++) {
    await sticky({ text: prompts[i], x: pStartX + i * pGap, y: 1320,
                   w: 360, fill: stColors[i] });
  }

  await text({ text: '🦋 Believix! You did it! 🦋', x: 0, y: 1560, w: 1600,
               font: F.title, fontSize: 48, color: C.gold });

  /* ----------------------------------------------------------------------
     ✨  ZOOM TO THE FRESH WORKSHOP
  ---------------------------------------------------------------------- */
  try { await miro.board.viewport.zoomTo(made); } catch (e) {}
  console.log(`✨ Done! Created ${made.length} movable Winx items.`);
})();
