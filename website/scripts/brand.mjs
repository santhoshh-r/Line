// Run with node website/scripts/brand.mjs after editing app/artwork/direct.json.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import assert from "node:assert/strict";

const file = path => fileURLToPath(new URL("../../" + path, import.meta.url));
const write = (path, data) => writeFileSync(file(path), data);
const { handset, dot, colors, shapes } = JSON.parse(readFileSync(file("app/artwork/direct.json")));
const assets = "website/public/assets/";
const res = "app/src/main/res/";
const key = name => name.replaceAll("-", "_");
const bg = "#000000";
const base = "vice-city";
const xml = 'xmlns:android="http://schemas.android.com/apk/res/android"';
const vector = (size, content) => `<vector ${xml}
    android:width="108dp" android:height="108dp"
    android:viewportWidth="${size}" android:viewportHeight="${size}">
${content}
</vector>
`;
const path = (d, fill) => `    <path android:fillColor="${fill}" android:pathData="${d}"/>`;
const drawable = (name, data) => write(res + "drawable/" + name + ".xml", data);

// Android shows the central 72 of 108 dp. In this viewport that is [64,320].
// The approved design uses a 42/64 mark, centered on every tile.
const scale = 42 / 64;
const offset = (256 - 256 * scale) / 2;
function foreground([body, point]) {
  return vector(384, `    <group android:scaleX="${scale}" android:scaleY="${scale}"
        android:translateX="${64 + offset}" android:translateY="${64 + offset}">
    ${path("@string/line_path_handset", body)}
    ${path("@string/line_path_dot", point)}
    </group>`);
}
write(res + "values/launcher_paths.xml", `<resources>
    <string name="line_path_handset" translatable="false">${handset}</string>
    <string name="line_path_dot" translatable="false">${dot}</string>
</resources>
`);
drawable("line_icon_monochrome", foreground(["#FFFFFF", "#FFFFFF"]));
drawable("line_icon_background", vector(100, path("M0 0H100V100H0Z", bg)));
write("app/artwork/ic_aura_launcher.xml", vector(256, [path(handset, colors[base][0]), path(dot, colors[base][1])].join("\n")));
write("website/lib/direct.json", JSON.stringify({ handset, dot, colors: colors[base] }, null, 2) + "\n");

function icon(theme, shape, size) {
  const [body, point] = colors[theme];
  return sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256">
    <path transform="scale(2.56)" fill="${bg}" d="${shapes[shape]}"/>
    <g transform="translate(${offset} ${offset}) scale(${scale})">
      <path d="${handset}" fill="${body}"/><path d="${dot}" fill="${point}"/>
    </g>
  </svg>`));
}

for (const [shape, plate] of Object.entries(shapes)) {
  if (shape === "system-default") continue;
  drawable("icon_plate_" + key(shape), vector(100, path(plate, bg)));
}
for (const [theme, palette] of Object.entries(colors)) {
  const name = theme === base ? "line_icon_foreground" : "line_" + key(theme) + "_mark";
  const prefix = theme === base ? "line_launcher" : "line_" + key(theme);
  drawable(name, foreground(palette));
  let reference;
  for (const shape of Object.keys(shapes)) {
    if (shape !== "system-default") {
      // Only expand the foreground, like AdaptiveIconDrawable. The plate fills its bounds.
      write(res + "mipmap-anydpi/" + prefix + "_" + key(shape) + ".xml", `<layer-list ${xml}>
    <item android:drawable="@drawable/icon_plate_${key(shape)}"/>
    <item android:drawable="@drawable/${name}_inset"/>
</layer-list>
`);
    }
    const data = await icon(theme, shape, 192).webp({ lossless: true }).toBuffer();
    const pixels = await sharp(data).ensureAlpha().raw().toBuffer();
    const ink = [];
    const edges = [0, 191, 191 * 192, 192 * 192 - 1];
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i+3] > 127 && pixels[i] > 64) ink.push(i / 4);
    }
    assert(ink.length > 0);
    reference ??= ink;
    assert.deepEqual(ink, reference, theme + " " + shape);
    for (const corner of edges) assert.equal(pixels[corner * 4 + 3], 0);
    for (const edge of [96, 96 * 192, 97 * 192 - 1, 191 * 192 + 96])
      assert(pixels[edge * 4 + 3] > 127);
    write(assets + "themes/" + theme + "-" + shape + ".webp", data);
  }
  drawable(name + "_inset", `<inset ${xml}
    android:drawable="@drawable/${name}" android:inset="-25%" />
`);
}
const logo = await icon(base, "system-default", 512).png().toBuffer();
write(assets + "logo.png", logo);
write(assets + "apple-touch-icon.png", await icon(base, "system-default", 180).flatten({ background: bg }).png().toBuffer());
write(assets + "favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
  <rect width="256" height="256" rx="70" fill="black"/>
  <g transform="translate(32 32) scale(.75)">
    <path d="${handset}" fill="${colors[base][0]}"/>
    <path d="${dot}" fill="${colors[base][1]}"/>
  </g>
</svg>
`);
write("docs/assets/logo.png", logo);
for (const [density, size] of Object.entries({mdpi:48, hdpi:72, xhdpi:96, xxhdpi:144, xxxhdpi:192})) {
  const dir = res + "mipmap-" + density + "/";
  write(dir + "line_launcher.png", await icon(base, "system-default", size).png().toBuffer());
  write(dir + "line_launcher_round.png", await icon(base, "circle", size).png().toBuffer());
}
const row = await Promise.all(Object.keys(shapes).map(async (shape, i) => ({
  input: await icon("arctic-glow", shape, 128).png().toBuffer(), left: 24 + 160*i, top: 24,
})));
await sharp({ create: { width: 1136, height: 176, channels: 4, background: "#302F36" } })
  .composite(row).png().toFile(file("docs/assets/screenshots/icon-shapes.png"));
