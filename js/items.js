/* Pixel items shared by the home page and the workshop. */
(function () {
  'use strict';
  /* ---------- pixel items ----------
     Each item is a 12 x 12 grid; a letter is one pixel of that colour and '.' is empty.
     <i data-item="name"></i> anywhere on the page becomes that drawing. */
  var INK = { G: '#f5dc9a', g: '#cfa677', P: '#e7a8c6', p: '#9b729c', A: '#a9d8db', a: '#648da1', L: '#c9bfdc', l: '#9a829d',
              M: '#a9d4bd', m: '#587c77', W: '#fff0dc', D: '#75658a', B: '#e8c6a0', b: '#b58e6c' };
  var ITEMS = {
    web:     ['............', '.llllllllll.', '.lPlGlMllll.', '.llllllllll.', '.lWWWWWWWWl.', '.lWLLLLWAAl.', '.lWWWWWWAAl.', '.lWLLLWWAAl.', '.lWWWWWWWWl.', '.lWLLLLLLWl.', '.llllllllll.', '............'],
    ai:      ['.....pp.....', '.....pp.....', '..PPPPPPPP..', '..PWWPPWWP..', '..PWDPPWDP..', '..PPPPPPPP..', '.pPPDDDDPPp.', '..PPPPPPPP..', '....pppp....', '..PPPPPPPP..', '..PWPPPPGP..', '..PPPPPPPP..'],
    net:     ['....AAAA....', '....AWWA....', '....AAAA....', '.....aa.....', '.....aa.....', '.aaaaaaaaaa.', '.aa......aa.', '.aa......aa.', 'AAAA....AAAA', 'AWWA....AWWA', 'AAAA....AAAA', '............'],
    sec:     ['............', '.gggggggggg.', '.gGGGGGGGGg.', '.gGGGWWGGGg.', '.gGGGWWGGGg.', '.gGWWWWWWGg.', '.gGGGWWGGGg.', '.gGGGWWGGGg.', '..gGGGGGGg..', '...gGGGGg...', '....gGGg....', '.....gg.....'],
    sys:     ['...m.mm.m...', '...m.mm.m...', '..mmmmmmmm..', 'mmmMMMMMMmmm', '..mMWWWWMm..', 'mmmMWDDWMmmm', 'mmmMWDDWMmmm', '..mMWWWWMm..', 'mmmMMMMMMmmm', '..mmmmmmmm..', '...m.mm.m...', '...m.mm.m...'],
    bug:     ['..D......D..', '...D....D...', '....pPPp....', '.D.pPPPPp.D.', '..DpPDPPpD..', '...pPPDPp...', 'DDDpPDPPpDDD', '...pPPDPp...', '..DpPPPPpD..', '.D..pPPp..D.', '.....pp.....', '............'],
    star:    ['.....GG.....', '.....GG.....', '....GGGG....', 'GGGGGGGGGGGG', '.GGGWGGGGGG.', '..GGWGGGGG..', '...GGGGGG...', '...GGGGGG...', '..GGGggGGG..', '..GGg..gGG..', '.GGg....gGG.', '.gg......gg.'],
    trophy:  ['..GGGGGGGG..', 'gGGWGGGGGGGg', 'g.GWGGGGGG.g', 'g.GWGGGGGG.g', '.gGGGGGGGGg.', '...GGGGGG...', '....GGGG....', '.....GG.....', '.....GG.....', '...gggggg...', '..pppppppp..', '............'],
    journal: ['............', '.lLLLLLLLLl.', '.lLWWWWWWLl.', '.lLWllllWLl.', '.lLWWWWWWLl.', '.lLWlllWWLl.', '.lLWWWWWWLl.', '.lLLLLLLLLl.', '.lLLLPPLLLl.', '.lLLLPPLLLl.', '.llllllllll.', '............'],
    mail:    ['............', '............', 'pppppppppppp', 'pPWWWWWWWWPp', 'pWPWWWWWWPWp', 'pWWPWWWWPWWp', 'pWWWPPPPWWWp', 'pWWWWWWWWWWp', 'pWWWWWWWWWWp', 'pppppppppppp', '............', '............'],
    code:    ['............', '.llllllllll.', '.lWWWWWWWWl.', '.lWWPWWAWWl.', '.lWPWWWWAWl.', '.lPWWWWWWAl.', '.lWPWWWWAWl.', '.lWWPWWAWWl.', '.lWWWWWWWWl.', '.llllllllll.', '...llllll...', '............'],
    flag:    ['.D..........', '.DPPPPPPP...', '.DPPPPPPPPP.', '.DPPWWPPPP..', '.DPPPPPPP...', '.DPPPPPPPPP.', '.D..........', '.D..........', '.D..........', '.D..........', 'DDD.........', '............'],
    cart:    ['............', 'aa..........', '.a..........', '.aAAAAAAAAA.', '.aAWAWAWAWA.', '.aAAAAAAAAA.', '.aAWAWAWAA..', '.aAAAAAAA...', '.aaaaaaaaa..', '............', '..DD...DD...', '..DD...DD...'],
    doc:     ['..mmmmmmm...', '..mWWWWWmm..', '..mWWWWWWm..', '..mWMMMMWm..', '..mWWWWWWm..', '..mWMMWWWm..', '..mWWWWWWm..', '..mWGGWGGm..', '..mWGGWGGm..', '..mWWGWWGm..', '..mmmmmmmm..', '............'],
    crate:   ['............', '.bbbbbbbbbb.', '.bBBBBBBBBb.', '.bBbBBBBbBb.', '.bBBbBBbBBb.', '.bBBBbbBBBb.', '.bBBBbbBBBb.', '.bBBbBBbBBb.', '.bBbBBBBbBb.', '.bBBBBBBBBb.', '.bbbbbbbbbb.', '............'],
    chat:    ['............', '.gggggggggg.', '.gGGGGGGGGg.', '.gGWWGWWWGg.', '.gGGGGGGGGg.', '.gGWWWWGWGg.', '.gGGGGGGGGg.', '.gggggggggg.', '...gGg......', '...gg.......', '...g........', '............'],
    disk:    ['............', '.llllllllll.', '.lLWWWWWDLl.', '.lLWWWWWDLl.', '.lLWWWWWWLl.', '.lLLLLLLLLl.', '.lLLLLLLLLl.', '.lLPPPPPPLl.', '.lLPWWWWPLl.', '.lLPWWWWPLl.', '.llllllllll.', '............'],
    route:   ['............', 'AA..........', 'AA..........', '.a..........', '.a...AA.....', '.aaaaAA.....', '......a.....', '......a..PP.', '......aaaPP.', '............', '............', '............'],
    book:    ['............', '.aaaaa.aaaaa', '.aWWWWaWWWWa', '.aWllWaWllWa', '.aWWWWaWWWWa', '.aWllWaWllWa', '.aWWWWaWWWWa', '.aWllWaWWWWa', '.aWWWWaWWWWa', '.aaaaaaaaaaa', '......a.....', '............'],
    key:     ['............', '...ggggg....', '..gGGGGGg...', '..gG...Gg...', '..gG...Gg...', '..gGGGGGg...', '...ggGgg....', '....gG......', '....gGGg....', '....gG......', '....gGGg....', '....ggg.....'],
    mic:     ['....pppp....', '...pPPPPp...', '...pPWPPp...', '...pPPPPp...', '...pppppp...', '...pPPPPp...', '.D.pPPPPp.D.', '.D..pppp..D.', '..D......D..', '...DDDDDD...', '.....DD.....', '...DDDDDD...'],
    lock:    ['............', '....llll....', '...l....l...', '...l....l...', '...l....l...', '.pppppppppp.', '.pPPPPPPPPp.', '.pPPPDDPPPp.', '.pPPPDDPPPp.', '.pPPPPPPPPp.', '.pppppppppp.', '............'],
    heart:   ['............', '.pppp..pppp.', 'pPPPPppPPPPp', 'pPWWPPPPPPPp', 'pPWPPPPPPPPp', 'pPPPPPPPPPPp', '.pPPPPPPPPp.', '..pPPPPPPp..', '...pPPPPp...', '....pPPp....', '.....pp.....', '............'],
    lemon:   ['.......mm...', '......mMMm..', '......mmm...', '...ggggg....', '..gGGGGGgg..', '.gGWWGGGGGg.', '.gGWGGGGGGg.', '.gGGGGGGGGgg', '.gGGGGGGGGg.', '..gGGGGGGg..', '...gggggg...', '............'],
    bulb:    ['....gggg....', '...gGGGGg...', '..gGWGGGGg..', '..gGWGGGGg..', '..gGGGGGGg..', '..gGGGGGGg..', '...gGGGGg...', '....gGGg....', '....llll....', '....LLLL....', '....llll....', '.....ll.....'],
    map:     ['............', '.bbbb..bbbb.', '.bBBBbbBBBb.', '.bBMMBBBPBb.', '.bBMMMBPBPb.', '.bBBMBBBPBb.', '.bBBBpBBBBb.', '.bBBpBpBBBb.', '.bBBBBBpBBb.', '.bBBBbbBBBb.', '.bbbb..bbbb.', '............'],
    rocket:  ['.....pp.....', '....pPPp....', '....pPPp....', '...lWWWWl...', '...lWAAWl...', '...lWAAWl...', '...lWWWWl...', '..plWWWWlp..', '.pPlWWWWlPp.', '.pp.llll.pp.', '....GggG....', '.....GG.....'],
    medal:   ['.PPP....AAA.', '.PPP....AAA.', '..PPP..AAA..', '..PPP..AAA..', '...PPPAAA...', '....gggg....', '...gGGGGg...', '..gGWGGGGg..', '..gGGGGGGg..', '..gGGGGGGg..', '...gGGGGg...', '....gggg....'],
    ticket:  ['............', '............', 'pppppppppppp', 'pPPPPPPlPPPp', 'pPWWWWPPPPPp', '.PPPPPPlPPP.', '.PWWWPPPPPP.', 'pPPPPPPlPPPp', 'pPPPPPPPPPPp', 'pppppppppppp', '............', '............'],
    gavel:   ['............', '..bb........', '.bBBb.......', 'bBBBBb......', '.bBBBBb.....', '..bBBBBb....', '...bBBbbb...', '....bb.bbb..', '........bbb.', '.........bbb', '.ggggggg..b.', '.ggggggg....'],
    globe:   ['....aaaa....', '..aaAAMMaa..', '.aAAMMMMMAa.', '.aAMMMMMAAa.', 'aAAMMMMAAAAa', 'aAAAMMAAAMAa', 'aAAAAMMAAMMa', 'aAAAAMMMAAMa', '.aAAAMMMAAa.', '.aAAAMMAAAa.', '..aaAMAAaa..', '....aaaa....'],
    flask:   ['....llll....', '.....ll.....', '....l..l....', '....l..l....', '....lWWl....', '...lWWWWl...', '...lWWWWl...', '..lAAAAAAl..', '..lAWAAAAl..', '.lAAAAWAAAl.', '.lAAAAAAAAl.', '.llllllllll.'],
    building:['.....pp.....', '...pppppp...', '.pppppppppp.', '.lLLLLLLLLl.', '.lLWLWWLWLl.', '.lLWLWWLWLl.', '.lLWLWWLWLl.', '.lLWLWWLWLl.', '.lLWLWWLWLl.', '.llllllllll.', 'llllllllllll', '............'],
    scales:  ['.....gg.....', '.gggggggggg.', '..g..gg..g..', '.g.g.gg.g.g.', '.g.g.gg.g.g.', 'gGGGGggGGGGg', '.ggg.gg.ggg.', '.....gg.....', '.....gg.....', '.....gg.....', '...gggggg...', '..gggggggg..'],
    ribbon:  ['....aaaa....', '..aaAAAAaa..', '..aAAAAAAa..', '.aAAWWWWAAa.', '.aAAWWWWAAa.', '.aAAWWWWAAa.', '..aAAAAAAa..', '..aaAAAAaa..', '...PaaaaP...', '...PPP.PPP..', '..PPP..PPP..', '..P.P..P.P..'],
    crown:   ['............', '.....PP.....', 'g....gg....g', 'gg..gGGg..gg', 'gGggGGGGggGg', 'gGGGGGGGGGGg', 'gGWGGGGGGGGg', 'gGPGGAAGGPGg', 'gGGGGGGGGGGg', 'gggggggggggg', '............', '............'],
    umbrella:['.....DD.....', '...aaaaaa...', '..aAAPPAAa..', '.aAAPPPPAAa.', 'aAAAPPPPAAAa', 'aAAAPPPPAAAa', 'a..a.DD.a..a', '.....DD.....', '.....DD.....', '.....DD..D..', '.....DD..D..', '......DDD...'],
    coin:    ['....gggg....', '..ggGGGGgg..', '.gGGGGGGGGg.', '.gGWGggGGGg.', 'gGWGgGGgGGGg', 'gGGGgGGGGGGg', 'gGGGgGGGGGGg', 'gGGGgGGgGGGg', '.gGGGggGGGg.', '.gGGGGGGGGg.', '..ggGGGGgg..', '....gggg....'],
    sprout:  ['............', '.mmm........', 'mMMMm...mmm.', 'mMMMMm.mMMMm', '.mMMMmmMMMMm', '..mmMmmMMmm.', '....mmmm....', '.....mm.....', '.....mm.....', '..bbbbbbbb..', '..bBBBBBBb..', '...bbbbbb...'],
    note:    ['............', '....pppppppp', '....pPPPPPPp', '....pppppppp', '....p......p', '....p......p', '....p......p', '.pppp...pppp', 'pPPPp..pPPPp', 'pPWPp..pPWPp', '.ppp....ppp.', '............'],
    cross:   ['............', '....pppp....', '....pPPp....', '....pPPp....', '.ppppPPpppp.', '.pPPPPPPPPp.', '.pPPPPPPPPp.', '.ppppPPpppp.', '....pPPp....', '....pPPp....', '....pppp....', '............'],
    calendar:['..D......D..', '.pDppppppDp.', '.pDPPPPPPDp.', '.pPPPPPPPPp.', '.lWWWWWWWWl.', '.lWAWAWAWWl.', '.lWWWWWWWWl.', '.lWAWGWAWWl.', '.lWWWWWWWWl.', '.lWAWAWWWWl.', '.llllllllll.', '............'],
    cat:     ['............', '.b........b.', '.bb......bb.', '.bBbbbbbbBb.', '.bBBBBBBBBb.', '.bBDBBBBDBb.', '.bBDBBBBDBb.', '.bBBBPPBBBb.', '.bPBDBBDBPb.', '..bBBDDBBb..', '...bbbbbb...', '............'],
    chart:   ['............', '.D..........', '.D.......PP.', '.D.......PP.', '.D...AA..PP.', '.D...AA..PP.', '.D.GGAA..PP.', '.D.GGAA..PP.', '.D.GGAA..PP.', '.D..........', '.DDDDDDDDDD.', '............'],
    calc:    ['.llllllllll.', '.lLLLLLLLLl.', '.lLmmmmmmLl.', '.lLmWWWWmLl.', '.lLLLLLLLLl.', '.lLPLWLWLLl.', '.lLLLLLLLLl.', '.lLPLWLWLLl.', '.lLLLLLLLLl.', '.lLPLWLGGLl.', '.lLLLLLLLLl.', '.llllllllll.'],
    wifi:    ['............', '...aaaaaa...', '..a......a..', '.a........a.', 'a...AAAA...a', '...A....A...', '..A......A..', '.....PP.....', '....P..P....', '............', '.....pp.....', '.....pp.....'],
    phone:   ['...llllll...', '..lLLLLLLl..', '..lWWWWWWl..', '..lWAAAAWl..', '..lWAAAAWl..', '..lWAAAAWl..', '..lWWPPWWl..', '..lWPPPPWl..', '..lWWWWWWl..', '..lLLllLLl..', '..lLLLLLLl..', '...llllll...'],
    ball:    ['....DDDD....', '..DDPPPPDD..', '.DPWWPPPPPD.', '.DPWPPPPPPD.', 'DPPPPPPPPPPD', 'DPPPPDDPPPPD', 'DDDDDWWDDDDD', 'DWWWWDDWWWWD', '.DWWWWWWWWD.', '.DWWWWWWWWD.', '..DDWWWWDD..', '....DDDD....'],
    clock:   ['....aaaa....', '..aaWWWWaa..', '.aWWWDDWWWa.', '.aWWWDDWWWa.', 'aWWWWDDWWWWa', 'aWWWWDDWWWWa', 'aWWWWDDDDWWa', 'aWWWWWWWWWWa', '.aWWWWWWWWa.', '.aWWWWWWWWa.', '..aaWWWWaa..', '....aaaa....'],
    laptop:  ['............', '..llllllll..', '..lAAAAAAl..', '..lAWWAAAl..', '..lAWAAAAl..', '..lAAAAAAl..', '..lAAAAAAl..', '..llllllll..', '.LLLLLLLLLL.', 'LLLllllllLLL', 'llllllllllll', '............'],
    term:    ['............', 'DDDDDDDDDDDD', 'DPDGDMDDDDDD', 'DDDDDDDDDDDD', 'DDMDDDDDDDDD', 'DDDMDDDDDDDD', 'DDDDMDDDDDDD', 'DDDMDDDDDDDD', 'DDMDDWWWDDDD', 'DDDDDDDDDDDD', 'DDDDDDDDDDDD', '............']
  };
  document.querySelectorAll('[data-item]').forEach(function (el) {
    var grid = ITEMS[el.dataset.item], r = '';
    if (!grid) return;
    grid.forEach(function (row, y) {
      for (var x = 0, w; x < row.length; x += w) {
        w = 1;
        if (!INK[row[x]]) continue;
        while (row[x + w] === row[x]) w++;
        r += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="1" fill="' + INK[row[x]] + '"/>';
      }
    });
    el.innerHTML = '<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">' + r + '</svg>';
  });
})();
