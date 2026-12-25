// 內建祝福籤：[籤文, 說明]。每次打開隨機抽，抽完一輪才會重複。
const DRAWS = [
  ['三羊開泰', '否極泰來，萬事亨通'],
  ['喜氣羊羊', '好事一件，接著一件'],
  ['羊羊得意', '心想的事，件件都成'],
  ['羊眉吐氣', '努力的事，都有回報'],
  ['名羊四海', '你的才華，被人看見'],
  ['發羊光大', '喜歡的事，越做越好'],
  ['羊光普照', '抬頭望去，都是晴天'],
  ['羊帆啟航', '新的旅程，一路順風'],
  ['神采飛羊', '精神飽滿，走路有風'],
  ['福氣羊溢', '滿屋笑聲，滿桌飯香'],
  ['鬥志昂羊', '想做就做，越戰越勇'],
  ['吉羊如意', '平安健康，歲歲歡喜'],
];
// 賀卡文字 <-> 連結。內容放在網址 # 之後，瀏覽器不會把這段傳給伺服器。
const CardLink = {
  limits: { to: 14, title: 6, line: 14, lines: 2, from: 14, draw: 8, draws: 12 },
  blank: { to: '', title: '新年快樂', lines: ['願你這一年', '順心又安康'], from: '', draws: [] },   // draws 空白 = 用內建籤
  clean(c) {
    const L = this.limits, t = (s, n) => [...String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim()].slice(0, n).join('');
    const list = (a, n, m) => (Array.isArray(a) ? a : []).map(s => t(s, n)).filter(Boolean).slice(0, m);
    return { to: t(c.to, L.to), title: t(c.title, L.title) || this.blank.title, from: t(c.from, L.from), lines: list(c.lines, L.line, L.lines), draws: list(c.draws, L.draw, L.draws) };
  },
  encode(c) {
    const { to, title, lines, from, draws } = this.clean(c);
    const bytes = new TextEncoder().encode(JSON.stringify([to, title, lines, from, draws]));
    return '#c=' + btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  decode(hash) {
    try {
      const raw = atob(/^#c=([\w-]+)/.exec(hash)[1].replace(/-/g, '+').replace(/_/g, '/'));
      const [to, title, lines, from, draws] = JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, x => x.charCodeAt(0))));
      return this.clean({ to, title, lines, from, draws });
    } catch { return null; }
  },
};
