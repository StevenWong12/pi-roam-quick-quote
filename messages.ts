import { quick } from "./plugin.ts";
export const localized = {
	"zh-Hans": { title: "划词引用", quote: "引用", hint: "引用选中文字到当前草稿" },
	"zh-Hant": { title: "選取引用", quote: "引用", hint: "將選取的文字引用到目前的草稿" },
	ja: { title: "クイック引用", quote: "引用", hint: "選択したテキストを現在の下書きに引用" },
	ko: { title: "빠른 인용", quote: "인용", hint: "선택한 텍스트를 현재 초안에 인용" },
	fr: { title: "Citation rapide", quote: "Citer", hint: "Citer la sélection dans le brouillon actuel" },
	de: { title: "Schnellzitat", quote: "Zitieren", hint: "Auswahl im aktuellen Entwurf zitieren" },
	es: { title: "Cita rápida", quote: "Citar", hint: "Citar la selección en el borrador actual" },
};
export const messages = quick.messages({
	en: { title: "Quick Quote", quote: "Quote", hint: "Quote selected text in the current draft" },
	...localized,
});
