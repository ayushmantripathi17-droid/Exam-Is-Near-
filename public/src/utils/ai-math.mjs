// Finds LaTeX in an AI reply so Markdown formatting cannot damage it.
// Code blocks are left alone. A lone "$5" is money, not maths.
const PATTERN = /(```[\s\S]*?```|`[^`\n]+`)|\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$(?=[^\s$])((?:\\.|[^$\\\n`])+?)(?<=[^\s])\$(?!\d)/g;

export function splitMath(raw) {
  const math = [];
  const text = String(raw ?? "").replace(PATTERN, (m, code, d1, d2, i1, i2) => {
    if (code) return code;
    math.push({ tex: d1 ?? d2 ?? i1 ?? i2, block: d1 !== undefined || d2 !== undefined });
    return `⟦M${math.length - 1}⟧`;
  });
  return { text, math };
}
