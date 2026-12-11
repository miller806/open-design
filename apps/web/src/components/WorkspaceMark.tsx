/**
 * WorkspaceMark — the personal edition's pictogram family.
 *
 * Every mark is drawn on the same 24-unit grid with a 1.8 stroke, so the icon
 * rail and the settings list read as one set instead of a pile of borrowed
 * glyphs. `line` paths are stroked, `solid` paths are stroked *and* filled, and
 * `chrome` paths stay on `currentColor`.
 *
 * Colour is structure, not decoration: every mark that names something owns one
 * hue — a deep outline plus a light fill inside the same shape. That pairing is
 * what keeps a 20px glyph legible on the pale rail; a plain ink outline with a
 * faint tint either turns into an ink blob or loses its colour entirely at that
 * size. Chrome marks (plus / search / panel) carry no hue because they are
 * actions, not things.
 */
type Mark = {
  deep?: string;
  light?: string;
  line?: string[];
  solid?: string[];
  chrome?: string[];
};

const MARKS = {
  home: {
    deep: '#2F5FA8',
    light: '#8FB6EC',
    line: [
      'M4.3 11.9v7.4a1.6 1.6 0 0 0 1.6 1.6h12.2a1.6 1.6 0 0 0 1.6-1.6v-7.4',
      'm3 10.7 8-6.8a1.5 1.5 0 0 1 2 0l8 6.8',
    ],
    // The door reaches the floor line, otherwise the round top reads as a
    // droplet hanging inside the house.
    solid: ['M9.9 20.9v-3.7a2.1 2.1 0 0 1 4.2 0v3.7z'],
  },
  /* A project is a workspace you open, not a file. The folder glyph stays where
     folders really are browsed (全部项目 / 打开文件夹 / 选目录); a project row gets
     a window with a filled title bar instead — the shape says "workspace"
     rather than "document", and the bar is what keeps it legible at 18px. */
  project: {
    deep: '#4C5C74',
    light: '#C3CCDB',
    line: [
      'M3.6 9.4V7.2a2.6 2.6 0 0 1 2.6-2.6h11.6a2.6 2.6 0 0 1 2.6 2.6v2.2',
      'M3.6 9.4v7.4a2.6 2.6 0 0 0 2.6 2.6h11.6a2.6 2.6 0 0 0 2.6-2.6V9.4',
    ],
    solid: ['M3.6 9.4h16.8V7.2a2.6 2.6 0 0 0-2.6-2.6H6.2a2.6 2.6 0 0 0-2.6 2.6z'],
  },
  folder: {
    deep: '#9A6A19',
    light: '#F0CF95',
    line: ['M3.2 10.1V6.3a1.7 1.7 0 0 1 1.7-1.7h4.3l2.6 2.7h6.9a1.7 1.7 0 0 1 1.7 1.7v1.1'],
    solid: ['M3.2 10.1h17.6l-1.2 9.1a1.8 1.8 0 0 1-1.8 1.5H6.2a1.8 1.8 0 0 1-1.8-1.5z'],
  },
  design: {
    deep: '#6C4A93',
    light: '#D3BCE6',
    line: ['m3.9 12.5 8.1 4.5 8.1-4.5', 'm3.9 17 8.1 4.5 8.1-4.5'],
    solid: ['m12 3.4 8.4 4.7-8.4 4.7-8.4-4.7z'],
  },
  puzzle: {
    deep: '#2C6B55',
    light: '#A6D6C2',
    // Knob on top plus a socket on the right edge: the socket is what separates
    // "a puzzle piece" from "a bag with a handle" at 20px.
    solid: [
      'M4.4 10.7A2 2 0 0 1 6.4 8.8h3.3a2.3 2.3 0 0 1 4.6 0h3.3a2 2 0 0 1 2 2v1.6a2.2 2.2 0 0 0 0 4.4v1.6a2 2 0 0 1-2 2H6.4a2 2 0 0 1-2-2z',
    ],
  },
  settings: {
    deep: '#4C5C74',
    light: '#C3CCDB',
    // Eight-tooth cog with a punched hub. The hub subpath is wound the other
    // way round so the nonzero fill rule leaves the centre open.
    solid: [
      'M10.07 3.62A8.6 8.6 0 0 1 13.93 3.62L13.98 5.91A6.4 6.4 0 0 1 14.91 6.3L16.56 4.71A8.6 8.6 0 0 1 19.29 7.44L17.7 9.09A6.4 6.4 0 0 1 18.09 10.02L20.38 10.07A8.6 8.6 0 0 1 20.38 13.93L18.09 13.98A6.4 6.4 0 0 1 17.7 14.91L19.29 16.56A8.6 8.6 0 0 1 16.56 19.29L14.91 17.7A6.4 6.4 0 0 1 13.98 18.09L13.93 20.38A8.6 8.6 0 0 1 10.07 20.38L10.02 18.09A6.4 6.4 0 0 1 9.09 17.7L7.44 19.29A8.6 8.6 0 0 1 4.71 16.56L6.3 14.91A6.4 6.4 0 0 1 5.91 13.98L3.62 13.93A8.6 8.6 0 0 1 3.62 10.07L5.91 10.02A6.4 6.4 0 0 1 6.3 9.09L4.71 7.44A8.6 8.6 0 0 1 7.44 4.71L9.09 6.3A6.4 6.4 0 0 1 10.02 5.91ZM12 9.1A2.9 2.9 0 1 0 12 14.9A2.9 2.9 0 1 0 12 9.1Z',
    ],
  },
  sliders: {
    deep: '#2F5FA8',
    light: '#9CC0F0',
    line: ['M3.6 7.7h16.8M3.6 16.3h16.8'],
    solid: [
      'M11.9 7.7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
      'M17.1 16.3a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
    ],
  },
  edit: {
    deep: '#93506D',
    light: '#EFC4D4',
    line: [
      'M6 6.9A2.4 2.4 0 0 1 8.4 4.5h5.1L18 9v8.7a2.4 2.4 0 0 1-2.4 2.4H8.4A2.4 2.4 0 0 1 6 17.7z',
      'M9 12.2h6M9 15.4h4',
    ],
    solid: ['M13.5 4.5 18 9h-3a1.5 1.5 0 0 1-1.5-1.5z'],
  },
  memory: {
    deep: '#6C4A93',
    light: '#CFB6E4',
    line: [
      'M7.2 4.4h9.2a2.4 2.4 0 0 1 2.4 2.4v10.4a2.4 2.4 0 0 1-2.4 2.4H7.2z',
      'M7.2 4.4H6.6A2.4 2.4 0 0 0 4.2 6.8v10.4a2.4 2.4 0 0 0 2.4 2.4h.6',
    ],
    solid: ['M13.9 4.4h3.4v6.4l-1.7-1.4-1.7 1.4z'],
  },
  image: {
    deep: '#9A6A19',
    light: '#F0CF95',
    line: [
      'M3.4 7.4a2.6 2.6 0 0 1 2.6-2.6h12a2.6 2.6 0 0 1 2.6 2.6v9.2a2.6 2.6 0 0 1-2.6 2.6H6a2.6 2.6 0 0 1-2.6-2.6z',
      'm4.6 18.4 4.9-4.9 3 2.2 3.9-4.4 4.9 5.5',
    ],
    solid: ['M9.9 9.4a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Z'],
  },
  info: {
    deep: '#2F5FA8',
    light: '#9CC0F0',
    line: ['M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z', 'M12 11.4v5.2'],
    solid: ['M13.2 7.9a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z'],
  },
  create: { chrome: ['M12 4.8v14.4M4.8 12h14.4'] },
  search: {
    chrome: ['M17 10.6a6.4 6.4 0 1 1-12.8 0 6.4 6.4 0 0 1 12.8 0Z', 'm15.4 15.4 4.6 4.6'],
  },
  sidebar: {
    chrome: [
      'M3.2 7.4a2.6 2.6 0 0 1 2.6-2.6h12.4a2.6 2.6 0 0 1 2.6 2.6v9.2a2.6 2.6 0 0 1-2.6 2.6H5.8a2.6 2.6 0 0 1-2.6-2.6z',
      'M9.4 4.8v14.4',
    ],
  },
} satisfies Record<string, Mark>;

export function WorkspaceMark({ name, size = 20, className, deep, light }: {
  name: keyof typeof MARKS;
  size?: number;
  /** Override the mark's own hue. Used where one glyph has to carry per-item
   *  identity — project rows tint the folder, everything else keeps the default. */
  deep?: string;
  light?: string;
  className?: string;
}) {
  const mark: Mark = MARKS[name];
  const stroke = deep ?? mark.deep ?? 'currentColor';
  const fill = light ?? mark.light;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={stroke}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {mark.line?.map((d) => <path key={d} d={d} />)}
      {mark.solid?.map((d) => <path key={d} d={d} fill={fill} />)}
      {mark.chrome?.map((d) => <path key={d} d={d} stroke="currentColor" />)}
    </svg>
  );
}

export type WorkspaceMarkName = keyof typeof MARKS;
