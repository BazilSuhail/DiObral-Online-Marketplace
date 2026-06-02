// Maps an artwork id (e.g. "A2") to its responsive files in public/photos/gesso.
// Table reconstructed from the files on disk (see docs/structure-spec.md, section 1).
const WIDTHS = [
  { ids: /^(A[1-8]|B[1-6]|F[1-6]|G(?:[1-9]|1[0-2]))$/, widths: [480, 960] },
  { ids: /^D(?:[1-9]|1[0-6])$/, widths: [240, 400] },
  { ids: /^(E[1-3]|H[1-2])$/, widths: [640, 1280] },
  { ids: /^G0$/, widths: [720, 1280] },
];

export function artSrc(id) {
  const key = id.toLowerCase();
  const rule = WIDTHS.find((r) => r.ids.test(id));
  if (!rule) throw new Error(`Unknown artwork id: ${id}`);
  const files = rule.widths.map((w) => ({ w, url: `/home/photos/gesso/${key}-${w}.webp` }));
  return {
    src: files.at(-1).url, // widest, as the original bundle does
    srcSet: files.map((f) => `${f.url} ${f.w}w`).join(', '),
  };
}
