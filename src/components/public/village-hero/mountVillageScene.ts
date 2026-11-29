type Delivery = { t: number; dropped: boolean; name: string };
type PlacedGift = { name: string };

export type VillageSceneApi = {
  addWish: (name?: string) => void;
  celebrate: () => void;
  buildCottage: () => void;
  pause: () => void;
  resume: () => void;
  destroy: () => void;
};

/**
 * North Pole village canvas from wish-scouts-compact-hero.html.
 * No overlay text — used as the public wishlist hero background.
 */
export function mountVillageScene(
  canvas: HTMLCanvasElement,
  opts?: {
    reducedMotion?: boolean;
    initialGifts?: string[];
    /** Full-viewport village behind the welcome invitation. */
    layout?: "hero" | "welcome";
  },
): VillageSceneApi {
  const g = canvas.getContext("2d");
  if (!g) {
    return {
      addWish: () => undefined,
      celebrate: () => undefined,
      buildCottage: () => undefined,
      pause: () => undefined,
      resume: () => undefined,
      destroy: () => undefined,
    };
  }

  const W = 1200;
  const H = 650;
  const welcome = opts?.layout === "welcome";
  let time = 0;
  let last = 0;
  let paused = Boolean(opts?.reducedMotion);
  let houses = 2;
  let party = 0;
  let flyStart = -100;
  let deliveries: Delivery[] = [];
  const placedGifts: PlacedGift[] = (opts?.initialGifts ?? [])
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({ name }));
  let L = 0;
  let R = W;
  let raf = 0;
  let alive = true;

  const rand = (a: number, b: number) => a + Math.random() * (b - a);
  const flakes = Array.from({ length: 170 }, () => ({
    x: rand(0, W),
    y: rand(0, H),
    r: rand(0.7, 3),
    v: rand(12, 45),
    p: rand(0, 6),
  }));

  function resizeScene() {
    const b = canvas.getBoundingClientRect();
    const d = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.max(1, Math.round(b.width * d));
    const ch = Math.max(1, Math.round(b.height * d));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    if (welcome) {
      // Fill the screen width so both cottages stay in view; extra height becomes sky.
      const scale = cw / W;
      L = 0;
      R = W;
      const ty = ch - H * scale;
      g!.setTransform(scale, 0, 0, scale, 0, ty);
      return;
    }
    const scale = Math.min(cw / W, ch / H);
    L = (W - cw / scale) / 2;
    R = W - L;
    g!.setTransform(scale, 0, 0, scale, -L * scale, (ch - H * scale) / 2);
  }

  function poly(
    p: Array<[number, number]>,
    f?: string | CanvasGradient | null,
    s?: string | null,
    l = 1,
  ) {
    g!.beginPath();
    p.forEach(([x, y], i) => (i ? g!.lineTo(x, y) : g!.moveTo(x, y)));
    g!.closePath();
    if (f) {
      g!.fillStyle = f;
      g!.fill();
    }
    if (s) {
      g!.strokeStyle = s;
      g!.lineWidth = l;
      g!.stroke();
    }
  }

  function ell(x: number, y: number, rx: number, ry: number, f: string | CanvasGradient) {
    g!.beginPath();
    g!.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    g!.fillStyle = f;
    g!.fill();
  }

  function line(p: Array<[number, number]>, s: string, w = 2) {
    g!.beginPath();
    p.forEach(([x, y], i) => (i ? g!.lineTo(x, y) : g!.moveTo(x, y)));
    g!.strokeStyle = s;
    g!.lineWidth = w;
    g!.lineCap = "round";
    g!.lineJoin = "round";
    g!.stroke();
  }

  function rect(x: number, y: number, w: number, h: number, f: string | CanvasGradient) {
    g!.fillStyle = f;
    g!.fillRect(x, y, w, h);
  }

  function grad(x: number, y: number, X: number, Y: number, a: string, b: string) {
    const q = g!.createLinearGradient(x, y, X, Y);
    q.addColorStop(0, a);
    q.addColorStop(1, b);
    return q;
  }

  function glow(x: number, y: number, r: number, col: string) {
    const q = g!.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, col);
    q.addColorStop(1, "transparent");
    ell(x, y, r, r, q);
  }

  function star(x: number, y: number, r: number, f: string) {
    const p: Array<[number, number]> = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const k = i % 2 ? r * 0.42 : r;
      p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]);
    }
    poly(p, f);
  }

  function twinkle(x: number, y: number, color: string, phase: number, r = 3.6) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.7 + phase);
    const sparkle = Math.pow(pulse, 5);
    g!.save();
    g!.globalAlpha = 0.25 + 0.75 * pulse;
    glow(x, y, 8 + 9 * pulse, `${color}88`);
    g!.restore();
    g!.save();
    g!.globalAlpha = 0.48 + 0.52 * pulse;
    ell(x, y, r * (0.8 + 0.3 * pulse), r * (0.8 + 0.3 * pulse), color);
    g!.restore();
    if (sparkle > 0.35) {
      g!.save();
      g!.globalAlpha = sparkle * 0.85;
      line(
        [
          [x - 5 * sparkle, y],
          [x + 5 * sparkle, y],
        ],
        "#ffffff",
        1,
      );
      line(
        [
          [x, y - 5 * sparkle],
          [x, y + 5 * sparkle],
        ],
        "#ffffff",
        1,
      );
      ell(x, y, 1.3, 1.3, "#ffffff");
      g!.restore();
    }
  }

  function pine(x: number, y: number, s: number, decor = false) {
    g!.save();
    g!.translate(x, y);
    g!.scale(s, s);
    ell(0, 4, 47, 12, "#b0cbd2");
    rect(-6, -30, 12, 36, "#775342");
    for (let i = 0; i < 3; i++) {
      const yy = -25 - i * 33;
      const ww = 48 - i * 10;
      poly(
        [
          [-ww, yy],
          [0, yy - 77],
          [ww, yy],
          [ww * 0.6, yy + 8],
          [-ww * 0.6, yy + 8],
        ],
        i % 2 ? "#1f8f55" : "#0f6d3e",
      );
      poly(
        [
          [-ww * 0.88, yy - 4],
          [0, yy - 77],
          [ww * 0.78, yy - 12],
          [ww * 0.38, yy - 9],
          [ww * 0.13, yy - 19],
          [-ww * 0.22, yy - 9],
          [-ww * 0.48, yy - 15],
        ],
        "#e2f0ed",
      );
      if (decor) {
        for (let j = 0; j < 5; j++) {
          const xx = (j - 2) * ww * 0.32;
          const yyy = yy - 4 - Math.abs(j - 2) * 2;
          const f = ["#ffd85c", "#ff5f57", "#fff2c7"][j % 3]!;
          twinkle(xx, yyy, f, i * 2.3 + j * 1.71);
        }
      }
    }
    if (decor) {
      const p = 0.5 + 0.5 * Math.sin(time * 2);
      glow(0, -173, 23 + 12 * p, "#ffcf6a88");
      star(0, -173, 13 + p, "#ffe59a");
    }
    g!.restore();
  }

  function giftNameTag(x: number, y: number, name: string) {
    const label = name.length > 12 ? `${name.slice(0, 11)}…` : name;
    g!.save();
    g!.font = "bold 13px Georgia, serif";
    g!.textAlign = "center";
    g!.textBaseline = "top";
    const padX = 6;
    const padY = 3;
    const tw = g!.measureText(label).width;
    const bw = tw + padX * 2;
    const bh = 17;
    // Soft tag behind the name so it reads over snow.
    g!.fillStyle = "rgba(29, 70, 87, 0.72)";
    g!.beginPath();
    const r = 6;
    const left = x - bw / 2;
    const top = y;
    g!.moveTo(left + r, top);
    g!.arcTo(left + bw, top, left + bw, top + bh, r);
    g!.arcTo(left + bw, top + bh, left, top + bh, r);
    g!.arcTo(left, top + bh, left, top, r);
    g!.arcTo(left, top, left + bw, top, r);
    g!.closePath();
    g!.fill();
    g!.fillStyle = "#fff8e8";
    g!.fillText(label, x, y + padY);
    g!.restore();
  }

  function gift(x: number, y: number, s = 1, col = "#d84a43") {
    g!.save();
    g!.translate(x, y);
    g!.scale(s, s);
    poly(
      [
        [-12, -15],
        [0, -22],
        [14, -15],
        [2, -8],
      ],
      "#f6b28b",
    );
    poly(
      [
        [-12, -15],
        [2, -8],
        [2, 8],
        [-12, 1],
      ],
      col,
    );
    poly(
      [
        [2, -8],
        [14, -15],
        [14, 1],
        [2, 8],
      ],
      "#b63232",
    );
    line(
      [
        [-6, -18],
        [8, -11],
        [8, 4],
      ],
      "#f7d67e",
      3,
    );
    line(
      [
        [7, -18],
        [-5, -11],
        [-5, 5],
      ],
      "#f7d67e",
      3,
    );
    g!.restore();
  }

  function snowFence(x: number, y: number, s = 1) {
    g!.save();
    g!.translate(x, y);
    g!.scale(s, s);
    ell(0, 5, 76, 8, "#b8d0d5");
    for (const postX of [-58, 0, 58]) {
      rect(postX - 4, -35, 8, 40, "#9a6b48");
      poly(
        [
          [postX - 6, -35],
          [postX, -44],
          [postX + 6, -35],
        ],
        "#f7f4e8",
      );
    }
    line(
      [
        [-62, -27],
        [62, -19],
      ],
      "#b98150",
      7,
    );
    line(
      [
        [-62, -8],
        [62, 0],
      ],
      "#a5704a",
      7,
    );
    line(
      [
        [-59, -30],
        [61, -22],
      ],
      "#f7f4e8",
      3,
    );
    g!.restore();
  }

  function candyCane(x: number, y: number, s = 1) {
    g!.save();
    g!.translate(x, y);
    g!.scale(s, s);
    ell(0, 3, 18, 5, "#b8d0d5");
    g!.beginPath();
    g!.moveTo(0, 0);
    g!.lineTo(0, -42);
    g!.bezierCurveTo(0, -64, 30, -64, 30, -43);
    g!.strokeStyle = "#fff8e8";
    g!.lineWidth = 9;
    g!.lineCap = "round";
    g!.stroke();
    g!.setLineDash([7, 7]);
    g!.strokeStyle = "#d44848";
    g!.lineWidth = 5;
    g!.stroke();
    g!.setLineDash([]);
    g!.restore();
  }

  function northPoleMailbox(x: number, y: number, s = 1) {
    g!.save();
    g!.translate(x, y);
    g!.scale(s, s);
    ell(0, 5, 34, 8, "#b8d0d5");
    rect(-4, -42, 8, 47, "#8c5c3f");
    rect(-23, -72, 46, 31, "#c83f43");
    g!.beginPath();
    g!.arc(-8, -72, 15, Math.PI, 0);
    g!.lineTo(23, -72);
    g!.lineTo(23, -61);
    g!.lineTo(-23, -61);
    g!.closePath();
    g!.fillStyle = "#d94b4f";
    g!.fill();
    rect(5, -63, 24, 4, "#f3d37e");
    poly(
      [
        [26, -76],
        [39, -70],
        [26, -64],
      ],
      "#f3d37e",
    );
    g!.fillStyle = "#fff4df";
    g!.font = "bold 5.5px system-ui, sans-serif";
    g!.textAlign = "center";
    g!.fillText("NORTH POLE", 0, -50);
    g!.restore();
  }

  function cottage(
    x: number,
    y: number,
    s: number,
    wall: string,
    roof: string,
    building = false,
    door = 0,
  ) {
    g!.save();
    g!.translate(x, y);
    g!.scale(s, s);
    ell(20, 8, 111, 24, "#b6ced5");
    poly(
      [
        [-95, 0],
        [20, 35],
        [126, -16],
        [10, -47],
      ],
      "#dbe9eb",
    );
    if (building) {
      for (let i = 0; i < 4; i++) {
        const xx = -65 + i * 38;
        line(
          [
            [xx, 0],
            [xx, -88],
          ],
          "#936044",
          9,
        );
      }
      line(
        [
          [-65, -88],
          [49, -88],
          [99, -115],
        ],
        "#a5704a",
        9,
      );
      line(
        [
          [-65, 0],
          [49, -88],
        ],
        "#b98150",
        7,
      );
      line(
        [
          [-65, -88],
          [0, -144],
          [55, -88],
        ],
        "#b98150",
        8,
      );
      line(
        [
          [49, 0],
          [100, -26],
          [100, -115],
        ],
        "#936044",
        9,
      );
      g!.restore();
      return;
    }
    poly(
      [
        [-76, -9],
        [42, 17],
        [42, -84],
        [-76, -110],
      ],
      wall,
      "#754b43",
      2,
    );
    poly(
      [
        [42, 17],
        [111, -19],
        [111, -118],
        [42, -84],
      ],
      "#a66c57",
      "#754b43",
      2,
    );
    for (let i = 0; i < 5; i++) {
      line(
        [
          [-74, -23 - i * 16],
          [40, 3 - i * 16],
        ],
        "#ffffff28",
        2,
      );
    }
    poly(
      [
        [-90, -104],
        [-20, -169],
        [56, -75],
        [42, -66],
      ],
      roof,
    );
    poly(
      [
        [-20, -169],
        [53, -201],
        [126, -114],
        [56, -75],
      ],
      "#934b46",
    );
    poly(
      [
        [-94, -110],
        [-20, -177],
        [57, -82],
        [44, -72],
        [-2, -124],
        [-21, -158],
        [-77, -101],
      ],
      "#f8f5e9",
    );
    poly(
      [
        [-20, -177],
        [53, -209],
        [130, -121],
        [114, -111],
        [53, -190],
        [2, -158],
      ],
      "#e2eeef",
    );
    rect(66, -166, 15, 37, "#815247");
    rect(63, -169, 22, 7, "#f7f4e8");
    for (let j = 0; j < 4; j++) {
      const u = (time * 14 + j * 13) % 52;
      ell(
        74 + u * 0.28,
        -177 - u,
        9 + u * 0.15,
        5 + u * 0.12,
        `rgba(244,246,238,${0.29 * (1 - u / 52)})`,
      );
    }
    for (let i = 0; i < 2; i++) {
      const xx = -58 + i * 76;
      const yy = -77 + i * 17;
      glow(xx + 10, yy + 13, 32, "#ffd86f77");
      rect(xx - 2, yy - 2, 24, 31, "#f8ebce");
      rect(xx, yy, 20, 27, grad(xx, yy, xx, yy + 27, "#fff1a3", "#e9a24b"));
      line(
        [
          [xx + 10, yy],
          [xx + 10, yy + 27],
        ],
        "#90654c",
        2,
      );
      line(
        [
          [xx, yy + 13],
          [xx + 20, yy + 13],
        ],
        "#90654c",
        2,
      );
    }
    poly(
      [
        [-18, 3],
        [5, 9],
        [5, -37],
        [-18, -43],
      ],
      "#38221b",
    );
    if (door > 0) {
      poly(
        [
          [-18, 3],
          [5, 9],
          [5, -37],
          [-18, -43],
        ],
        grad(-18, -43, 5, 9, "#ffcf70", "#a95a21"),
      );
    }
    const dw = 23 * (1 - door);
    poly(
      [
        [-18, 3],
        [-18 + dw, 3 + 6 * (1 - door)],
        [-18 + dw, -43 + 6 * (1 - door)],
        [-18, -43],
      ],
      "#65483c",
    );
    if (door < 0.8) ell(-18 + dw * 0.75, -15, 2, 2, "#ffd785");
    for (let i = 0; i < 8; i++) {
      const xx = -76 + i * 16;
      const yy = -96 + i * 3.6;
      twinkle(xx, yy + 5, ["#ffe49a", "#ff6b63", "#36c978"][i % 3]!, i * 1.63 + x * 0.017, 3);
    }
    g!.restore();
  }

  function elf(
    x: number,
    y: number,
    s: number,
    phase: number,
    job: "walk" | "cheer" | "hammer" | "snowLeft" | "snowRight" = "walk",
    col = "#16924d",
  ) {
    g!.save();
    g!.translate(x, y);
    g!.scale(s, s);
    ell(0, 5, 20, 7, "#779da34d");
    const cheering = time < party;
    let activeJob = job;
    if (cheering) activeJob = "cheer";
    const b = cheering
      ? -22 * Math.abs(Math.sin((time - flyStart) * 6 + phase * 0.12))
      : Math.sin(phase) * 2;
    g!.translate(0, b);
    const step = activeJob === "walk" ? Math.sin(phase) * 7 : 0;
    line(
      [
        [-7, -22],
        [-8 + step, -5],
      ],
      "#e04545",
      8,
    );
    line(
      [
        [7, -22],
        [8 - step, -5],
      ],
      "#e04545",
      8,
    );
    ell(-10 + step, -3, 8, 4, "#28453b");
    ell(10 - step, -3, 8, 4, "#28453b");
    poly(
      [
        [-12, -49],
        [12, -49],
        [17, -21],
        [-17, -21],
      ],
      col,
      "#0f6d3e",
      1,
    );
    rect(-15, -29, 30, 5, "#523b32");
    rect(-3, -30, 6, 7, "#ebc368");
    ell(-15, -60, 6, 4, "#eeb38d");
    ell(15, -60, 6, 4, "#eeb38d");
    ell(0, -60, 17, 16, "#f6c5a2");
    ell(-6, -61, 1.8, 2.4, "#383c38");
    ell(6, -61, 1.8, 2.4, "#383c38");
    ell(-10, -55, 3, 2, "#e89585");
    ell(10, -55, 3, 2, "#e89585");
    if (cheering) {
      ell(0, -53, 4.5, 3.5, "#963e39");
      line(
        [
          [-3, -54],
          [3, -54],
        ],
        "#ffffff",
        1.5,
      );
    } else {
      line(
        [
          [-4, -54],
          [0, -52],
          [4, -54],
        ],
        "#99584e",
        1.4,
      );
    }
    poly(
      [
        [-18, -72],
        [-9, -93],
        [15, -101],
        [10, -87],
        [19, -71],
      ],
      col,
    );
    line(
      [
        [-17, -73],
        [17, -73],
      ],
      "#f5e6c7",
      7,
    );
    ell(15, -101, 5, 5, "#f7e5c9");
    if (activeJob === "cheer") {
      const w = Math.sin((time - flyStart) * 12 + phase * 0.12) * 5;
      line(
        [
          [-12, -44],
          [-24, -53],
          [-28 - w, -75],
        ],
        col,
        8,
      );
      line(
        [
          [12, -44],
          [24, -53],
          [28 + w, -75],
        ],
        col,
        8,
      );
      ell(-28 - w, -75, 5, 5, "#f6c5a2");
      ell(28 + w, -75, 5, 5, "#f6c5a2");
    } else if (activeJob === "hammer") {
      line(
        [
          [12, -44],
          [24, -43],
          [27, -60 - Math.sin(phase) * 15],
        ],
        col,
        9,
      );
      const yy = -60 - Math.sin(phase) * 15;
      line(
        [
          [27, yy],
          [34, yy - 16],
        ],
        "#966244",
        4,
      );
      line(
        [
          [26, yy - 18],
          [42, yy - 12],
        ],
        "#52616a",
        8,
      );
      line(
        [
          [-12, -44],
          [-23, -32],
        ],
        col,
        8,
      );
    } else if (activeJob === "snowLeft" || activeJob === "snowRight") {
      const dir = activeJob === "snowLeft" ? 1 : -1;
      const reach = 9 + Math.sin(phase) * 5;
      line(
        [
          [-dir * 12, -44],
          [-dir * 22, -32],
        ],
        col,
        8,
      );
      line(
        [
          [dir * 12, -44],
          [dir * 23, -38],
          [dir * (25 + reach), -46 + Math.sin(phase) * 5],
        ],
        col,
        8,
      );
      ell(dir * (25 + reach), -46 + Math.sin(phase) * 5, 5, 5, "#fff");
    } else {
      line(
        [
          [-12, -44],
          [-20, -30],
          [-5, -29],
        ],
        col,
        8,
      );
      line(
        [
          [12, -44],
          [20, -30],
          [5, -29],
        ],
        col,
        8,
      );
      gift(0, -30, 1.05);
    }
    g!.restore();
  }

  function snowman(x: number, y: number) {
    g!.save();
    g!.translate(x, y);
    ell(0, 3, 45, 10, "#aacbdc");
    const snow = grad(-32, -70, 35, -25, "#ffffff", "#c4e0f2");
    ell(0, -24, 32, 28, snow);
    ell(0, -62, 24, 23, snow);
    ell(0, -94, 18, 18, snow);
    line(
      [
        [-18, -66],
        [-39, -82],
        [-45, -90],
      ],
      "#825036",
      4,
    );
    line(
      [
        [19, -66],
        [38, -80],
        [45, -87],
      ],
      "#825036",
      4,
    );
    for (let j = 0; j < 3; j++) ell(0, -62 + j * 13, 2.8, 2.8, "#243e50");
    ell(-6, -98, 2.2, 2.2, "#243e50");
    ell(6, -98, 2.2, 2.2, "#243e50");
    poly(
      [
        [0, -94],
        [17, -90],
        [0, -88],
      ],
      "#ff8a23",
    );
    line(
      [
        [-6, -85],
        [0, -83],
        [6, -85],
      ],
      "#476071",
      1.5,
    );
    line(
      [
        [-17, -79],
        [17, -79],
      ],
      "#ed303b",
      8,
    );
    line(
      [
        [12, -77],
        [19, -58],
      ],
      "#ed303b",
      8,
    );
    rect(-13, -123, 26, 15, "#233c50");
    rect(-22, -109, 44, 5, "#233c50");
    rect(-13, -113, 26, 4, "#e6323d");
    for (let i = 0; i < 4; i++) {
      const a = time * 1.7 + i * 1.5;
      ell(31 * Math.cos(a), -42 + 8 * Math.sin(a), 1.5, 1.5, "#ffffff");
    }
    g!.restore();
  }

  function profileElf(
    x: number,
    y: number,
    s: number,
    phase: number,
    carry = true,
    walk = true,
    bend = 0,
  ) {
    g!.save();
    g!.translate(x, y);
    g!.scale(s, s);
    ell(0, 4, 18, 5, "#779da34d");
    const stride = walk ? Math.sin(phase) * 10 : 0;
    g!.translate(0, walk ? -Math.abs(Math.sin(phase)) * 2 : 0);
    for (const i of [-1, 1] as const) {
      const k = stride * i;
      line(
        [
          [0, -26],
          [k * 0.5, -14],
          [k, -3],
        ],
        i < 0 ? "#b92132" : "#ed3545",
        8,
      );
      ell(k + 4, -2, 9, 4, "#184b2d");
    }
    g!.rotate(bend * 0.35);
    poly(
      [
        [-13, -49],
        [10, -49],
        [14, -24],
        [-14, -24],
      ],
      "#15984c",
      "#08783a",
      1,
    );
    rect(-13, -30, 26, 5, "#54382b");
    rect(6, -30, 5, 6, "#ffce53");
    ell(0, -62, 16, 17, "#f6c5a2");
    ell(14, -60, 5, 4, "#f6c5a2");
    poly(
      [
        [-7, -64],
        [-23, -69],
        [-10, -55],
      ],
      "#efae88",
    );
    ell(9, -65, 1.8, 2.4, "#30332d");
    ell(10, -56, 3, 2, "#e99585");
    line(
      [
        [11, -55],
        [15, -54],
      ],
      "#99584e",
      1.3,
    );
    poly(
      [
        [-17, -73],
        [-12, -93],
        [-29, -101],
        [-24, -83],
        [16, -72],
      ],
      "#15984c",
    );
    line(
      [
        [-17, -74],
        [15, -74],
      ],
      "#ffffff",
      7,
    );
    ell(-29, -101, 5, 5, "#ffffff");
    if (carry) {
      line(
        [
          [-2, -43],
          [8, -32],
          [23, -30 + 14 * bend],
        ],
        "#138b46",
        8,
      );
      gift(25, -35 + 28 * bend, 0.95);
    } else {
      const sw = walk ? Math.sin(phase + Math.PI) * 9 : 0;
      line(
        [
          [-4, -45],
          [sw, -34],
          [sw + 2, -24],
        ],
        "#138b46",
        8,
      );
      ell(sw + 2, -24, 3.5, 4, "#f6c5a2");
    }
    g!.restore();
  }

  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  const mix = (a: number, b: number, p: number) => a + (b - a) * p;

  function doorAmount() {
    return deliveries.reduce((m, d) => {
      const a = time - d.t;
      return Math.max(m, clamp((a - 7.1) / 0.55) * clamp((9.5 - a) / 0.55));
    }, 0);
  }

  function santaFlyby() {
    const a = time - flyStart;
    if (a < 0 || a > 9) return;
    const p = a / 9;
    const x = L - 380 + p * (R - L + 850);
    const y = 190 - 48 * Math.sin(p * Math.PI) + 5 * Math.sin(a * 2);
    g!.save();
    g!.translate(x, y);
    g!.scale(0.85, 0.85);
    for (let j = 0; j < 42; j++) {
      const dx = -j * 8 - 70;
      const dy = 20 + Math.sin(j * 0.7 + a * 3) * 13;
      g!.globalAlpha = (1 - j / 43) * (0.55 + 0.45 * Math.sin(j * 2 + a * 5) ** 2);
      star(dx, dy, 2 + (j % 4), "#ffe48a");
    }
    g!.globalAlpha = 1;
    line(
      [
        [-72, 26],
        [-64, 37],
        [42, 37],
        [62, 29],
        [67, 20],
      ],
      "#e9ae37",
      5,
    );
    line(
      [
        [-43, 20],
        [-39, 35],
      ],
      "#e9ae37",
      4,
    );
    line(
      [
        [31, 20],
        [34, 35],
      ],
      "#e9ae37",
      4,
    );
    g!.beginPath();
    g!.moveTo(-76, -14);
    g!.quadraticCurveTo(-45, 1, 8, -3);
    g!.quadraticCurveTo(36, -6, 45, -24);
    g!.quadraticCurveTo(68, -25, 58, 0);
    g!.quadraticCurveTo(50, 24, 22, 24);
    g!.lineTo(-49, 24);
    g!.quadraticCurveTo(-69, 20, -76, -14);
    g!.fillStyle = "#ed243c";
    g!.fill();
    g!.strokeStyle = "#ffd66b";
    g!.lineWidth = 3;
    g!.stroke();
    ell(-47, -14, 25, 25, "#d9a34f");
    line(
      [
        [-56, -36],
        [-41, -36],
      ],
      "#965b2d",
      4,
    );
    gift(-45, -30, 0.65, "#139c4c");
    ell(4, -23, 22, 25, "#e62a37");
    line(
      [
        [-14, -8],
        [22, -8],
      ],
      "#fff",
      6,
    );
    ell(10, -49, 15, 16, "#ffc8a2");
    ell(14, -39, 15, 13, "#fff");
    ell(23, -49, 4, 4, "#ffc8a2");
    ell(17, -52, 2, 2, "#263440");
    poly(
      [
        [-6, -58],
        [2, -81],
        [-17, -85],
        [-12, -72],
        [25, -59],
      ],
      "#e62a37",
    );
    line(
      [
        [-5, -59],
        [24, -59],
      ],
      "#fff",
      6,
    );
    ell(-17, -85, 5, 5, "#fff");
    line(
      [
        [17, -27],
        [34, -20],
        [43, -29],
      ],
      "#e62a37",
      9,
    );
    ell(43, -29, 5, 5, "#fff");
    for (let i = 0; i < 4; i++) {
      const rx = 104 + i * 79;
      const ry = -8 + Math.sin(a * 5 - i * 0.8) * 5;
      line(
        [
          [43, -29],
          [rx + 21, ry - 18],
        ],
        "#eac176",
        1.5,
      );
      g!.save();
      g!.translate(rx, ry);
      const k = a * 10 - i * 1.1;
      ell(0, 0, 24, 12, "#ad693c");
      ell(-24, -4, 7, 4, "#e2ad74");
      line(
        [
          [12, -4],
          [23, -22],
        ],
        "#ad693c",
        12,
      );
      ell(27, -23, 13, 8, "#c78751");
      ell(37, -20, 6, 5, i === 3 ? "#ff4147" : "#49332a");
      if (i === 3) glow(37, -20, 15, "#ff424477");
      ell(29, -26, 1.8, 1.8, "#261e1c");
      poly(
        [
          [19, -29],
          [12, -41],
          [24, -34],
        ],
        "#ad693c",
      );
      for (const h of [19, 27]) {
        line(
          [
            [h, -30],
            [h - 5, -44],
            [h - 3, -55],
          ],
          "#e1ba85",
          2.5,
        );
        line(
          [
            [h - 5, -44],
            [h - 12, -48],
          ],
          "#e1ba85",
          2.5,
        );
        line(
          [
            [h - 4, -49],
            [h + 3, -54],
          ],
          "#e1ba85",
          2.5,
        );
      }
      for (let j = 0; j < 4; j++) {
        const bx = j < 2 ? -14 : 13;
        const sw = Math.sin(k + j * 1.7) * 12;
        line(
          [
            [bx, 7],
            [bx + sw, 19],
            [bx + sw + 7, 23],
          ],
          j % 2 ? "#a9653c" : "#84502f",
          5,
        );
        line(
          [
            [bx + sw + 4, 23],
            [bx + sw + 9, 23],
          ],
          "#49332a",
          3,
        );
      }
      line(
        [
          [17, -11],
          [23, -4],
        ],
        "#e92537",
        5,
      );
      ell(22, -5, 3, 3, "#ffda55");
      g!.restore();
    }
    g!.restore();
  }

  function draw() {
    resizeScene();
    const sky = grad(0, 0, 0, 440, "#173b50", "#90b5ba");
    rect(L, welcome ? -H * 4 : -H, R - L, welcome ? H * 8 : H * 3, sky);
    glow(953, 103, 100, "#fff1c144");
    ell(953, 103, 35, 35, "#fff1ca");
    for (let i = 0; i < 75; i++) {
      const x = L + ((i * 137.4) % (R - L));
      const y = (i * 47.6) % 240;
      ell(x, y, 1 + (i % 3) * 0.4, 1 + (i % 3) * 0.4, `rgba(255,249,215,${0.4 + 0.25 * Math.sin(time + i)})`);
    }
    poly(
      [
        [L, 225],
        [(L + 0) / 2, 145],
        [0, 310],
        [150, 170],
        [275, 270],
        [430, 140],
        [600, 293],
        [790, 151],
        [970, 270],
        [1200, 120],
        [(1200 + R) / 2, 235],
        [R, 155],
        [R, 490],
        [L, 490],
      ],
      "#638b98",
    );
    poly(
      [
        [L, 325],
        [(L + 0) / 2, 260],
        [0, 370],
        [180, 250],
        [340, 320],
        [540, 239],
        [720, 340],
        [920, 244],
        [1200, 300],
        [(1200 + R) / 2, 345],
        [R, 280],
        [R, 490],
        [L, 490],
      ],
      "#a0bec5",
    );
    santaFlyby();
    for (let i = Math.floor(L / 59); i <= Math.ceil(R / 59); i++) {
      pine(i * 59 - 15, 345 + ((i % 3) + 3) % 3 * 20, 0.32 + (((i % 4) + 4) % 4) * 0.06);
    }
    g!.fillStyle = grad(0, 340, 0, 650, "#f4f2e7", "#c5dce3");
    g!.beginPath();
    g!.moveTo(L, 400);
    g!.lineTo(0, 400);
    g!.quadraticCurveTo(250, 295, 560, 360);
    g!.quadraticCurveTo(940, 315, 1200, 370);
    g!.lineTo(R, 370);
    g!.lineTo(R, H * 2);
    g!.lineTo(L, H * 2);
    g!.fill();
    line(
      [
        [L, 640],
        [35, 615],
        [290, 554],
        [520, 501],
        [700, 470],
        [1000, 400],
      ],
      "#b7cdd3",
      40,
    );
    line(
      [
        [L, 635],
        [35, 610],
        [290, 550],
        [520, 497],
        [700, 466],
        [1000, 396],
      ],
      "#fff7e7",
      31,
    );
    for (let x = L + 90; x < -100; x += 250) pine(x, 490, 0.9);
    for (let x = R - 90; x > 1300; x -= 250) pine(x, 460, 0.95);
    pine(1100, 426, 1.0);
    pine(97, 490, 0.9);
    // Welcome pushes cottages outward so they sit beside the invitation card.
    // Left elf stays in the open gutter (not under the card / inside the cottage).
    const leftCottageX = welcome ? 205 : 350;
    const rightCottageX = welcome ? 1055 : 882;
    const leftElfX = welcome ? 58 : 280;
    const rightElfA = welcome ? rightCottageX + 55 : 961;
    const rightElfB = welcome ? rightCottageX + 155 : 1086;

    // Quiet edge details fill the open snow without competing with the village.
    snowFence(28, 474, 0.58);
    candyCane(welcome ? 118 : 242, 492, 0.58);
    snowFence(1175, 420, 0.56);
    northPoleMailbox(welcome ? rightCottageX + 120 : 1160, 510, 0.62);
    cottage(leftCottageX, 443, welcome ? 1.05 : 1.12, "#d44848", "#ba2f2f");
    cottage(rightCottageX, 420, welcome ? 1.05 : 1.08, "#22a85f", "#c13a3a", false, doorAmount());
    pine(650, 438, 1.3, true);
    for (let i = 0; i < placedGifts.length; i++) {
      const row = Math.floor(i / 6);
      const col = i % 6;
      const gx = 650 + (col - 2.5) * 40;
      const gy = 447 + row * 38 + (col % 2) * 4;
      gift(gx, gy, 0.95, ["#e14e4e", "#1db55f", "#e39a3b"][i % 3]);
      giftNameTag(gx, gy + 12, placedGifts[i]!.name);
    }
    // 4th cottage sits further back on the right (drawn before the nearer build site).
    if (houses >= 4) cottage(1225, 455, 0.58, "#21a35b", "#cf3d3d");
    if (houses >= 3) cottage(1010, 550, 0.85, "#f0a665", "#cf3d3d");
    else if (!welcome) cottage(1010, 550, 0.85, "", "#", true);
    elf(rightElfA, 548, 0.8, time * 5, "hammer", "#d84444");
    elf(rightElfB, 557, 0.74, time * 4 + 1, "hammer");
    snowman(790, 570);
    elf(731, 575, 0.83, time * 3, "snowLeft");
    elf(850, 575, 0.83, time * 3 + 1.5, "snowRight", "#d84444");
    elf(leftElfX, 499, 0.8, time * 4, "hammer");
    for (const d of deliveries) {
      const a = time - d.t;
      if (a < 0) continue;
      if (a < 4.4) {
        const p = a / 4.4;
        profileElf(mix(85, 610, p), mix(588, 467, p), 0.9, time * 12, true, true);
      } else if (a < 5.2) {
        const p = (a - 4.4) / 0.8;
        profileElf(610, 467, 0.9, 0, true, false, Math.sin((p * Math.PI) / 2));
      } else {
        if (!d.dropped) {
          d.dropped = true;
          placedGifts.push({ name: d.name });
        }
        if (a < 7.7) {
          const p = clamp((a - 5.2) / 2.5);
          profileElf(mix(610, 865, p), mix(467, 447, p), 0.9, time * 12, false, true);
        } else if (a < 8.8) {
          const p = clamp((a - 7.7) / 1.1);
          g!.save();
          g!.globalAlpha = 1 - p;
          profileElf(mix(865, 875, p), mix(447, 423, p), 0.9 * (1 - 0.48 * p), time * 12, false, true);
          g!.restore();
        }
      }
    }
    deliveries = deliveries.filter((d) => time - d.t < 9.5);
    // Countdown sign sits under the welcome card, so keep it for the hero only.
    if (!welcome) {
      g!.save();
      g!.translate(160, 580);
      g!.scale(1.22, 1.22);
      rect(-6, -108, 12, 108, "#806044");
      // Compact hex board — readable without dominating the village.
      poly(
        [
          [-72, -102],
          [72, -102],
          [82, -68],
          [72, -34],
          [-72, -34],
          [-82, -68],
        ],
        "#754d3a",
      );
      g!.strokeStyle = "#c9a878";
      g!.lineWidth = 2.5;
      g!.beginPath();
      g!.moveTo(-72, -102);
      g!.lineTo(72, -102);
      g!.lineTo(82, -68);
      g!.lineTo(72, -34);
      g!.lineTo(-72, -34);
      g!.lineTo(-82, -68);
      g!.closePath();
      g!.stroke();
      const now = new Date();
      const year =
        now.getMonth() === 11 && now.getDate() > 25
          ? now.getFullYear() + 1
          : now.getFullYear();
      const christmas = new Date(year, 11, 25, 0, 0, 0, 0);
      const diffMs = Math.max(0, christmas.getTime() - now.getTime());
      const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      g!.textAlign = "center";
      g!.textBaseline = "middle";
      if (days === 0) {
        g!.fillStyle = "#fff8e8";
        g!.font = "bold 18px Georgia";
        g!.fillText("MERRY CHRISTMAS!", 0, -68);
      } else {
        g!.fillStyle = "#e8c9a0";
        g!.font = "bold 11px system-ui, sans-serif";
        g!.fillText("CHRISTMAS IN", 0, -90);
        g!.fillStyle = "#ffffff";
        g!.font = "bold 24px system-ui, sans-serif";
        g!.fillText(`${days} ${days === 1 ? "DAY" : "DAYS"}`, 0, -68);
        g!.fillStyle = "#e8c9a0";
        g!.font = "bold 9px system-ui, sans-serif";
        g!.fillText("LET THE MAGIC BEGIN", 0, -46);
      }
      g!.restore();
    }
    for (const f of flakes) {
      const x = L + (((f.x / W) * (R - L) + Math.sin(time * 0.5 + f.p) * 20 + (R - L)) % (R - L));
      const snowH = welcome ? H * 2.4 : H;
      const y = ((f.y + time * f.v) % snowH) - (welcome ? H * 0.7 : 0);
      ell(x, y, f.r, f.r, "#ffffffba");
    }
  }

  function frame(t: number) {
    if (!alive) return;
    if (!last) last = t;
    if (!paused) time += Math.min((t - last) / 1000, 0.05);
    last = t;
    draw();
    raf = requestAnimationFrame(frame);
  }

  raf = requestAnimationFrame(frame);

  const onResize = () => draw();
  window.addEventListener("resize", onResize);

  return {
    addWish(name?: string) {
      paused = false;
      const label = (name ?? "Friend").trim() || "Friend";
      const nextT = Math.max(
        time,
        deliveries.length ? deliveries[deliveries.length - 1]!.t + 1.1 : time,
      );
      deliveries.push({ t: nextT, dropped: false, name: label });
    },
    celebrate() {
      paused = false;
      flyStart = time;
      party = time + 9;
    },
    buildCottage() {
      paused = false;
      houses = Math.min(4, houses + 1);
    },
    pause() {
      paused = true;
    },
    resume() {
      paused = false;
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    },
  };
}
