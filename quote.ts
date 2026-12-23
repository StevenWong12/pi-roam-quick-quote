export function makeQuote(raw: string) {
	const text = raw.replace(/\r\n?/g, "\n").replace(/^\n+|\n+$/g, "");
	if (!text.trim()) return null;
	const plain = text.trim().replace(/\s+/g, " ");
	const chars = Array.from(plain.slice(0, 128));
	const label = chars.length > 56 ? `${chars.slice(0, 56).join("")}…` : plain;
	return { kind: "quote" as const, id: `quote:selection-${crypto.randomUUID()}`, label, text };
}

export function place(
	rect: { left: number; right: number; top: number; bottom: number },
	width: number,
	height: number,
	w: number,
	h: number,
) {
	const x = (rect.left + rect.right - w) / 2;
	const y = rect.top > h + 14 ? rect.top - h - 7 : rect.bottom + 7;
	return { left: Math.max(6, Math.min(width - w - 6, x)), top: Math.max(6, Math.min(height - h - 6, y)) };
}
