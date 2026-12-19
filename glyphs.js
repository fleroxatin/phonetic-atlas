// Gentium supports the letters, but not the extIPA enclosing circle or
// combining parentheses. Keep the original text for copying and selection.
function renderIPA(str) {
  return esc(str).replace(/[◌sz][̥̬][᪽᫃᫄]|[ȻṼꞰσ]⃝|[◯ⒸⒻⓁⒼⓃⓅⓇⓈⓉⓋⓚ]/gu, value => {
    const side = { '᪽': 'both', '᫃': 'left', '᫄': 'right' }[value.at(-1)];
    const kind = side ? 'bound ipa-' + side : 'circled';
    const visible = side ? value.slice(0, 2)
      : value === '◯' ? '\u200B' : value[0].normalize('NFKC');
    return `<span class="ipa-${kind}" data-print="${visible}"><span>${value}</span></span>`;
  });
}
