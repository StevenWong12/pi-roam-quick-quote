import { defineFacet, plugin, Translations } from '@earendil-works/pi-roam/v1';
import { PluginTexts, useMessages } from '@earendil-works/pi-roam/v1/web';
import { composerPart, type ComposerButtonProps } from '@earendil-works/pi-roam/v1/web/transcript';
import { useEffect, useRef } from 'react';
import { makeQuote, place } from './quote.ts';
import './quote.module.css';

const quick = plugin('quick-quote.selection');
const localized = {
  'zh-Hans': {title:'划词引用', quote:'引用', hint:'引用选中文字到当前草稿'},
  'zh-Hant': {title:'選取引用', quote:'引用', hint:'將選取的文字引用到目前的草稿'},
  ja: {title:'クイック引用', quote:'引用', hint:'選択したテキストを現在の下書きに引用'},
  ko: {title:'빠른 인용', quote:'인용', hint:'선택한 텍스트를 현재 초안에 인용'},
  fr: {title:'Citation rapide', quote:'Citer', hint:'Citer la sélection dans le brouillon actuel'},
  de: {title:'Schnellzitat', quote:'Zitieren', hint:'Auswahl im aktuellen Entwurf zitieren'},
  es: {title:'Cita rápida', quote:'Citar', hint:'Citar la selección en el borrador actual'},
};
const messages = quick.messages({
  en: {title:'Quick Quote', quote:'Quote', hint:'Quote selected text in the current draft'},
  ...localized,
});
const message = '[data-transcript-answer], [data-transcript-user]';
const element = (n: Node | null) => n instanceof Element ? n : n?.parentElement;

function QuickQuote(props: ComposerButtonProps) {
  const {t} = useMessages(messages);
  const label = t('quote');
  const hint = t('hint');
  const current = useRef(props);
  current.current = props;
  const {session, conversation} = props.where;
  useEffect(() => {
    if (!session || !conversation) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.quickQuote = '';
    button.textContent = `❝  ${label}`;
    button.setAttribute('aria-label', hint);
    button.title = hint;
    function selection() {
      const sel = document.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount !== 1) return;
      const range = sel.getRangeAt(0);
      const row = element(range.startContainer)?.closest(message);
      if (!row || !row.contains(range.endContainer) || row.closest('[inert], [aria-hidden="true"]')) return;
      if (row.closest('[data-transcript]')?.getAttribute('data-transcript') !== conversation ||
          row.closest('[data-coding-session]')?.getAttribute('data-coding-session') !== session) return;
      if (element(sel.anchorNode)?.closest('input, textarea, [contenteditable="true"]')) return;
      const text = sel.toString();
      if (text.trim()) return {sel, range, text};
    }
    let frame = 0;
    let dragging = false;
    function hide() { cancelAnimationFrame(frame); button.remove(); }
    function show() {
      if (dragging) return;
      const picked = selection();
      if (!picked) return hide();
      const r = Array.from(picked.range.getClientRects()).find(rect => rect.width > 0 && rect.bottom > 0 && rect.top < innerHeight);
      if (!r) return hide();
      if (!button.isConnected) document.body.append(button);
      const {left, top} = place(r, innerWidth, innerHeight, button.offsetWidth, button.offsetHeight);
      button.style.left = `${left}px`;
      button.style.top = `${top}px`;
    }
    function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(show); }
    function down(e: PointerEvent) { if (e.target !== button) { dragging = true; hide(); } }
    function up() { dragging = false; schedule(); }
    function key(e: KeyboardEvent) { if (e.key === 'Escape') hide(); }
    button.onmousedown = e => e.preventDefault();
    button.onclick = () => {
      const picked = selection();
      hide();
      if (!picked) return;
      const chip = makeQuote(picked.text);
      if (!chip) return;
      // Pi's native quote value (transcript/chips.tsx). The public insert type
      // only lists mentions and strings; this adapter targets the current runtime.
      const insert = current.current.insert as unknown as (parts: (typeof chip | string)[]) => void;
      picked.sel.removeAllRanges();
      insert([chip, '\n']);
      current.current.focus();
    };
    const ctl = new AbortController();
    const opts = {signal: ctl.signal, capture:true};
    document.addEventListener('selectionchange', schedule, opts);
    document.addEventListener('pointerdown', down, opts);
    document.addEventListener('pointerup', up, opts);
    document.addEventListener('pointercancel', up, opts);
    document.addEventListener('keydown', key, opts);
    window.addEventListener('resize', hide, opts);
    window.addEventListener('scroll', hide, opts);
    window.addEventListener('blur', hide, {signal:ctl.signal});
    return () => { ctl.abort(); hide(); };
  }, [session, conversation, label, hint]);
  return null;
}
export default defineFacet((_host, self) => {
  self.contribute(Translations, messages.translations);
  self.contribute(PluginTexts, Object.entries(localized).map(([locale, copy]) => ({
    locale, plugins: { [quick.name]: {title:copy.title} },
  })));
  composerPart(self, {slot:'below', part: quick.id('quote'), component:QuickQuote});
});
