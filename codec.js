// 賀卡文字 <-> 連結。內容放在網址 # 之後，瀏覽器不會把這段傳給伺服器。
const CardLink = {
  limits: { to: 14, title: 6, line: 14, lines: 3, from: 14 },
  blank: { to: '', title: '聖誕快樂', lines: ['願平安與溫暖', '點亮你的每一天'], from: '' },
  clean(c) {
    const L = this.limits, t = (s, n) => [...String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim()].slice(0, n).join('');
    return {
      to: t(c.to, L.to), title: t(c.title, L.title) || this.blank.title, from: t(c.from, L.from),
      lines: (Array.isArray(c.lines) ? c.lines : []).map(s => t(s, L.line)).filter(Boolean).slice(0, L.lines),
    };
  },
  encode(c) {
    const { to, title, lines, from } = this.clean(c);
    const bytes = new TextEncoder().encode(JSON.stringify([to, title, lines, from]));
    return '#c=' + btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  decode(hash) {
    try {
      const raw = atob(/^#c=([\w-]+)/.exec(hash)[1].replace(/-/g, '+').replace(/_/g, '/'));
      const [to, title, lines, from] = JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, x => x.charCodeAt(0))));
      return this.clean({ to, title, lines, from });
    } catch { return null; }
  },
};
