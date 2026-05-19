(function () {
  const canvas = document.getElementById("screen");
  const ctx = canvas.getContext("2d", { alpha: false });
  const readout = document.getElementById("readout");
  const fullscreenButton = document.getElementById("fullscreenButton");
  const paletteButton = document.getElementById("paletteButton");

  ctx.imageSmoothingEnabled = false;

  const W = 320;
  const H = 222;
  const SCALE = canvas.width / W;
  const weatherCodes = {
    0: ["晴", "clear"],
    1: ["少云", "clear"],
    2: ["多云", "cloud"],
    3: ["阴", "cloud"],
    45: ["雾", "fog"],
    48: ["雾", "fog"],
    51: ["毛毛雨", "rain"],
    53: ["毛毛雨", "rain"],
    55: ["毛毛雨", "rain"],
    61: ["小雨", "rain"],
    63: ["中雨", "rain"],
    65: ["大雨", "rain"],
    71: ["小雪", "snow"],
    73: ["中雪", "snow"],
    75: ["大雪", "snow"],
    77: ["雪粒", "snow"],
    80: ["阵雨", "rain"],
    81: ["阵雨", "rain"],
    82: ["强阵雨", "rain"],
    85: ["阵雪", "snow"],
    86: ["阵雪", "snow"],
    95: ["雷雨", "storm"],
    96: ["雷雨", "storm"],
    99: ["雷雨", "storm"]
  };

  const palettes = [
    {
      sky0: "#18182b",
      sky1: "#22243b",
      sky2: "#30314a",
      cloud0: "#6f7183",
      cloud1: "#9a9aaa",
      moon: "#f6df9b",
      star: "#f6e7b8",
      hill0: "#263346",
      hill1: "#304a49",
      water0: "#173348",
      water1: "#225067",
      water2: "#79a9a9",
      grass0: "#263d2f",
      grass1: "#4f7448",
      leaf0: "#2f5a3d",
      leaf1: "#80a85f",
      trunk: "#6a4a31",
      building0: "#2e3144",
      building1: "#454454",
      light: "#edbd67",
      warm: "#fff0c8",
      warm2: "#d9b36d",
      cool: "#77bfd0",
      rose: "#d98a7f",
      rain: "#87c9d5",
      shadow: "#0f101a"
    },
    {
      sky0: "#060609",
      sky1: "#101016",
      sky2: "#181820",
      cloud0: "#575757",
      cloud1: "#9b9b9b",
      moon: "#ffffff",
      star: "#f1f1f1",
      hill0: "#171717",
      hill1: "#202020",
      water0: "#101010",
      water1: "#191919",
      water2: "#bdbdbd",
      grass0: "#151515",
      grass1: "#2b2b2b",
      leaf0: "#222222",
      leaf1: "#d0d0d0",
      trunk: "#555555",
      building0: "#1b1b1b",
      building1: "#2a2a2a",
      light: "#e5e5e5",
      warm: "#ffffff",
      warm2: "#cfcfcf",
      cool: "#ffffff",
      rose: "#aaaaaa",
      rain: "#ffffff",
      shadow: "#000000"
    }
  ];

  const smallFont = {
    "0": ["111", "101", "101", "101", "101", "101", "111"],
    "1": ["010", "110", "010", "010", "010", "010", "111"],
    "2": ["111", "001", "001", "111", "100", "100", "111"],
    "3": ["111", "001", "001", "111", "001", "001", "111"],
    "4": ["101", "101", "101", "111", "001", "001", "001"],
    "5": ["111", "100", "100", "111", "001", "001", "111"],
    "6": ["111", "100", "100", "111", "101", "101", "111"],
    "7": ["111", "001", "001", "010", "010", "010", "010"],
    "8": ["111", "101", "101", "111", "101", "101", "111"],
    "9": ["111", "101", "101", "111", "001", "001", "111"],
    "-": ["000", "000", "000", "111", "000", "000", "000"],
    " ": ["000", "000", "000", "000", "000", "000", "000"],
    A: ["010", "101", "101", "111", "101", "101", "101"],
    B: ["110", "101", "101", "110", "101", "101", "110"],
    C: ["111", "100", "100", "100", "100", "100", "111"],
    E: ["111", "100", "100", "110", "100", "100", "111"],
    H: ["101", "101", "101", "111", "101", "101", "101"],
    I: ["111", "010", "010", "010", "010", "010", "111"],
    N: ["101", "111", "111", "111", "101", "101", "101"],
    S: ["111", "100", "100", "111", "001", "001", "111"],
    W: ["101", "101", "101", "101", "111", "111", "101"],
    Z: ["111", "001", "001", "010", "100", "100", "111"]
  };

  const bigFont = {
    "0": ["0011100", "0100010", "1000001", "1001001", "1010001", "1000001", "0100010", "0011100", "0000000"],
    "1": ["0001000", "0011000", "0101000", "0001000", "0001000", "0001000", "0001000", "0111110", "0000000"],
    "2": ["0111110", "1000001", "0000001", "0000010", "0001100", "0110000", "1000000", "1111111", "0000000"],
    "3": ["0111110", "1000001", "0000001", "0011110", "0000001", "0000001", "1000001", "0111110", "0000000"],
    "4": ["0000110", "0001010", "0010010", "0100010", "1000010", "1111111", "0000010", "0000010", "0000000"],
    "5": ["1111111", "1000000", "1000000", "1111110", "0000001", "0000001", "1000001", "0111110", "0000000"],
    "6": ["0011110", "0100000", "1000000", "1111110", "1000001", "1000001", "1000001", "0111110", "0000000"],
    "7": ["1111111", "0000001", "0000010", "0000100", "0001000", "0010000", "0010000", "0010000", "0000000"],
    "8": ["0111110", "1000001", "1000001", "0111110", "1000001", "1000001", "1000001", "0111110", "0000000"],
    "9": ["0111110", "1000001", "1000001", "1000001", "0111111", "0000001", "0000010", "0111100", "0000000"],
    ":": ["0", "0", "1", "1", "0", "0", "1", "1", "0"]
  };

  let paletteIndex = 0;
  let weather = { label: "本地", scene: "auto", temp: "--", windSpeed: 0, windDirection: 0 };
  const rainDrops = createRainDrops(172);
  const splashSeeds = createSplashSeeds(24);
  const clouds = createClouds();
  const walkers = createWalkers();

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function block(x, y, w, h, color) {
    function size(value) {
      if (value <= 1) return 1;
      if (value <= 2) return 2;
      return Math.max(1, Math.round(value * SCALE));
    }

    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x * SCALE), Math.round(y * SCALE), size(w), size(h));
  }

  function wrap(value, limit) {
    return ((value % limit) + limit) % limit;
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function createRainDrops(count) {
    return Array.from({ length: count }, () => ({
      x: Math.random() * (W + 120) - 60,
      y: Math.random() * (H + 60) - 30,
      speed: 1.2 + Math.random() * 1.8,
      length: 8 + Math.floor(Math.random() * 7),
      phase: Math.random() * 200,
      layer: Math.random() < 0.18 ? 2 : 1,
      faint: Math.random() < 0.48
    }));
  }

  function createSplashSeeds(count) {
    return Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: [188, 191, 197, 207, 216][Math.floor(Math.random() * 5)],
      phase: Math.random() * 36,
      width: 4 + Math.floor(Math.random() * 8)
    }));
  }

  function createClouds() {
    return [
      { x: 24, y: 34, w: 42, speed: 0.07 },
      { x: 138, y: 22, w: 54, speed: -0.05 },
      { x: 244, y: 48, w: 46, speed: 0.045 }
    ];
  }

  function createWalkers() {
    return [
      { offset: 22, speed: 0.17, dir: 1, y: 211, shirt: "#fff0cf", shirtHi: "#ffffff", pants: "#b5485f", accent: "#e96b78", hair: "#b85d20", hairHi: "#f0a33a", skin: "#e7b17d", umbrella: true, style: "floral" },
      { offset: 108, speed: 0.12, dir: -1, y: 205, shirt: "#5d7fa0", shirtHi: "#88b5cf", pants: "#2f4154", accent: "#e8d39c", hair: "#705035", hairHi: "#a87942", skin: "#d89a70", umbrella: false, style: "jacket" },
      { offset: 194, speed: 0.15, dir: 1, y: 216, shirt: "#d7a65b", shirtHi: "#f2ce7c", pants: "#404358", accent: "#8fb66b", hair: "#28222a", hairHi: "#5e5360", skin: "#d9a078", umbrella: true, style: "coat" },
      { offset: 278, speed: 0.1, dir: -1, y: 209, shirt: "#7d9559", shirtHi: "#a3bf73", pants: "#35452f", accent: "#d89377", hair: "#5b3826", hairHi: "#a86834", skin: "#e0aa78", umbrella: true, style: "dress" }
    ];
  }

  function windState() {
    const speed = Number.isFinite(weather.windSpeed) ? weather.windSpeed : 0;
    const direction = Number.isFinite(weather.windDirection) ? weather.windDirection : 0;
    const movingTo = ((direction + 180) * Math.PI) / 180;
    const horizontal = Math.sin(movingTo);
    const strength = clamp(speed / 34, 0, 1);
    const sign = horizontal < -0.08 ? -1 : 1;

    return {
      sign,
      strength,
      push: horizontal * (0.45 + strength * 3.7)
    };
  }

  function measureText(text, scale, font) {
    return String(text).split("").reduce((sum, char, index) => {
      const rows = font[char] || font[" "];
      return sum + rows[0].length * scale + (index ? scale : 0);
    }, 0);
  }

  function drawBitmapText(text, x, y, scale, color, font) {
    let cursor = Math.round(x);
    String(text).split("").forEach((char) => {
      const rows = font[char] || font[" "];
      rows.forEach((row, rowIndex) => {
        row.split("").forEach((pixel, colIndex) => {
          if (pixel === "1") block(cursor + colIndex * scale, y + rowIndex * scale, scale, scale, color);
        });
      });
      cursor += rows[0].length * scale + scale;
    });
  }

  function drawTextShadow(text, x, y, scale, color, shadow, font) {
    drawBitmapText(text, x + scale, y + scale, scale, shadow, font);
    drawBitmapText(text, x, y, scale, color, font);
  }

  function drawCenteredText(text, y, scale, color, shadow, font) {
    const x = (W - measureText(text, scale, font)) / 2;
    drawTextShadow(text, x, y, scale, color, shadow, font);
  }

  function timePhase(now) {
    const hour = now.getHours();
    if (hour >= 5 && hour < 7) return "dawn";
    if (hour >= 7 && hour < 17) return "day";
    if (hour >= 17 && hour < 19) return "dusk";
    if (hour >= 19 && hour < 23) return "evening";
    if (hour >= 23 || hour < 3) return "deepNight";
    return "night";
  }

  function weatherScene() {
    return weather.scene === "auto" ? "clear" : weather.scene;
  }

  function mixMood(p, phase, weatherKind) {
    let mood = p;

    if (phase === "dawn") {
      mood = {
        ...mood,
        sky0: "#34445b",
        sky1: "#6d7688",
        sky2: "#d59b76",
        water0: "#27465d",
        water1: "#37657a",
        water2: "#d9ad82",
        warm: "#fff1ca",
        warm2: "#e6b878"
      };
    } else if (phase === "day") {
      mood = {
        ...mood,
        sky0: "#6f93b4",
        sky1: "#8eb0c6",
        sky2: "#b5c6c9",
        water0: "#2f6680",
        water1: "#3b7d93",
        hill0: "#3d5b63",
        hill1: "#486b5c",
        grass0: "#365d3b",
        grass1: "#67925a"
      };
    } else if (phase === "dusk") {
      mood = {
        ...mood,
        sky0: "#493456",
        sky1: "#77506a",
        sky2: "#c27a63",
        water0: "#253b58",
        water1: "#41506a",
        water2: "#d69472",
        warm: "#ffe4aa",
        warm2: "#e49a6e"
      };
    } else if (phase === "evening") {
      mood = {
        ...mood,
        sky0: "#20213a",
        sky1: "#292b46",
        sky2: "#353653",
        water0: "#19364b",
        water1: "#264f64",
        light: "#f0c26e"
      };
    } else if (phase === "deepNight") {
      mood = {
        ...mood,
        sky0: "#0d1020",
        sky1: "#14182a",
        sky2: "#1b2033",
        water0: "#0f2638",
        water1: "#173747",
        grass0: "#17281f",
        grass1: "#2f4f34",
        light: "#dba95c",
        warm: "#f4dfb4"
      };
    }

    if (weatherKind === "cloud") {
      mood = {
        ...mood,
        sky0: "#3b4251",
        sky1: "#505868",
        sky2: "#68717a",
        water0: "#253f50",
        water1: "#365b68",
        cloud0: "#747b85",
        cloud1: "#aab0b2"
      };
    }

    if (weatherKind === "rain" || weatherKind === "storm") {
      mood = {
        ...mood,
        sky0: "#151c2a",
        sky1: "#202b39",
        sky2: "#303b48",
        cloud0: "#4c5867",
        cloud1: "#7c8791",
        water0: "#143041",
        water1: "#1f4b5b",
        water2: "#6b9aa3",
        grass0: "#1b332b",
        grass1: "#3f6041",
        hill0: "#1f2d38",
        hill1: "#2b4142",
        rain: "#6fa7b8",
        light: weatherKind === "storm" ? "#f3d17e" : "#c89b59"
      };
    }

    if (weatherKind === "fog") {
      mood = {
        ...mood,
        sky0: "#2b303b",
        sky1: "#3d4450",
        sky2: "#555b61",
        water0: "#2a3f48",
        water1: "#3e5860",
        hill0: "#3b454b",
        hill1: "#4a5657"
      };
    }

    return mood;
  }

  function drawSky(p, phase, weatherKind, tick) {
    block(0, 0, W, 38, p.sky0);
    block(0, 38, W, 42, p.sky1);
    block(0, 80, W, 38, p.sky2);

    for (let y = 0; y < 118; y += 6) {
      block((y * 11 + tick) % 38 - 20, y, 18, 1, y < 56 ? p.sky1 : p.sky0);
    }

    for (let i = 0; i < 26; i += 1) {
      const x = (i * 47 + 19) % W;
      const y = 8 + (i * 23) % 86;
      if ((phase === "night" || phase === "deepNight" || phase === "evening") && (tick + i * 11) % 140 < 92) {
        block(x, y, 1, 1, p.star);
      }
    }

    if (phase === "day" || phase === "dawn" || phase === "dusk") {
      const sunX = phase === "dawn" ? 48 : phase === "dusk" ? 260 : 242;
      const sunY = phase === "day" ? 24 : 74;
      block(sunX, sunY, 14, 14, p.moon);
      block(sunX - 4, sunY + 4, 4, 4, p.moon);
      block(sunX + 14, sunY + 4, 4, 4, p.moon);
      block(sunX + 4, sunY - 4, 4, 4, p.moon);
      block(sunX + 4, sunY + 14, 4, 4, p.moon);
    } else {
      block(258, 20, 15, 15, p.moon);
      block(267, 18, 9, 16, p.sky0);
      [[34, 20], [74, 42], [116, 22], [204, 34], [292, 54], [154, 50], [22, 70], [184, 16]].forEach(([x, y], index) => {
        if ((tick + index * 17) % 120 < 90) block(x, y, 2, 2, p.star);
      });
    }

    if (weatherKind === "cloud" || weatherKind === "rain" || weatherKind === "storm" || weatherKind === "fog") {
      clouds.forEach((cloud, index) => {
        const x = wrap(cloud.x + tick * cloud.speed * 4, W + cloud.w + 24) - cloud.w;
        drawSoftCloud(x, cloud.y + (index % 2) * 3, cloud.w, p.cloud0, p.cloud1);
      });
    }
  }

  function drawSoftCloud(x, y, width, dark, light) {
    block(x + 4, y + 10, width, 8, dark);
    block(x + 12, y + 4, width * 0.28, 10, dark);
    block(x + width * 0.38, y, width * 0.32, 13, dark);
    block(x + width * 0.68, y + 6, width * 0.28, 10, dark);
    block(x + 12, y + 9, width * 0.55, 3, light);
  }

  function drawLandscape(p, tick, phase, weatherKind) {
    for (let x = -10; x < W; x += 28) {
      const h = 20 + ((x * 9 + 37) % 18);
      block(x, 124 - h, 38, h, p.hill0);
      block(x + 11, 130 - h, 40, h - 5, p.hill1);
    }

    block(0, 122, W, 4, "#182436");
    block(0, 126, W, 62, p.water0);
    block(0, 142, W, 46, p.water1);

    const waterSpeed = weatherKind === "rain" || weatherKind === "storm" ? 0.78 : 0.35;
    const waterLines = weatherKind === "rain" || weatherKind === "storm" ? 26 : 18;
    for (let i = 0; i < waterLines; i += 1) {
      const x = wrap(i * 23 + tick * waterSpeed, W + 24) - 12;
      const y = 134 + (i * 13) % 42;
      block(x, y, 12 + (i % 4) * 4, 1, i % 3 ? p.water2 : p.cool);
    }

    for (let i = 0; i < 38; i += 1) {
      const x = wrap(i * 17 - tick * 0.18, W + 20) - 10;
      const y = 130 + (i * 7) % 52;
      block(x, y, 3 + (i % 3), 1, i % 2 ? "rgba(255,240,200,0.22)" : "rgba(119,191,208,0.22)");
    }

    const lightsOn = phase === "dusk" || phase === "evening" || phase === "night" || phase === "deepNight" || weatherKind === "rain" || weatherKind === "storm";
    for (let i = 0; i < 9; i += 1) {
      const x = 70 + i * 18;
      if (lightsOn || i % 3 === 0) {
        block(x, 153 + (i % 2) * 5, 9, 1, p.light);
        block(x + 2, 158 + (i % 2) * 5, 5, 1, p.warm2);
      }
    }

    block(0, 188, W, 34, p.grass0);
    block(0, 188, W, 4, p.hill1);
    for (let x = 0; x < W; x += 12) {
      block(x, 192 + (x % 5), 7, 2, p.grass1);
      block(x + 3, 207 + (x % 7), 6, 2, p.leaf0);
    }

    for (let i = 0; i < 90; i += 1) {
      const x = (i * 29 + 7) % W;
      const y = 190 + (i * 13) % 31;
      block(x, y, 1, 1, i % 4 === 0 ? p.leaf1 : p.grass1);
    }
  }

  function drawNanshanSilhouette(p, tick, weatherKind, phase) {
    const base = 126;
    const raining = weatherKind === "rain" || weatherKind === "storm";
    const quiet = phase === "deepNight";
    drawBayBridge(76, base + 24, p, tick);
    drawTencentTowers(15, base + 34, p, raining, quiet, tick);
    drawSpringBamboo(285, base + 34, p, raining, quiet, tick);
    drawSeaWorldShip(200, base + 34, p, tick);
  }

  function drawTencentTowers(x, base, p, raining, quiet, tick) {
    const body = raining ? "#252c3a" : p.building0;
    block(x, base - 63, 17, 63, body);
    block(x + 28, base - 74, 20, 74, body);
    block(x + 13, base - 45, 24, 7, body);
    block(x + 12, base - 23, 25, 7, body);
    block(x, base - 63, 17, 3, p.cool);
    block(x + 28, base - 74, 20, 3, p.cool);
    for (let y = base - 55; y < base - 8; y += 10) {
      block(x + 6, y, 3, 3, (y + tick) % (quiet ? 52 : 34) < (quiet ? 12 : 22) ? p.light : p.shadow);
      block(x + 36, y - 4, 3, 3, (y + tick) % (quiet ? 48 : 30) < (quiet ? 10 : 18) ? p.light : p.shadow);
    }
  }

  function drawSpringBamboo(x, base, p, raining, quiet, tick) {
    const body = raining ? "#262b38" : p.building1;
    for (let y = 0; y < 83; y += 4) {
      const inset = Math.floor(y / 14);
      block(x + inset, base - 83 + y, 28 - inset * 2, 4, body);
    }
    block(x + 8, base - 90, 13, 7, body);
    block(x + 10, base - 95, 10, 5, p.rose);
    for (let y = base - 72; y < base - 8; y += 12) {
      block(x + 10, y, 3, 3, (y + tick) % (quiet ? 44 : 26) < (quiet ? 9 : 15) ? p.light : p.shadow);
      block(x + 18, y + 4, 3, 3, (y + tick) % (quiet ? 50 : 31) < (quiet ? 9 : 17) ? p.light : p.shadow);
    }
  }

  function drawBayBridge(x, base, p, tick) {
    block(x, base - 15, 88, 3, p.cloud0);
    for (let i = 0; i < 6; i += 1) {
      const px = x + i * 16;
      block(px, base - 15, 2, 15, p.cloud0);
      block(px + 2, base - 20 - (i % 2) * 3, 8, 1, (tick + i * 9) % 38 < 20 ? p.cool : p.shadow);
    }
    block(x + 34, base - 39, 5, 24, p.cloud1);
    block(x + 46, base - 34, 4, 19, p.cloud1);
  }

  function drawSeaWorldShip(x, base, p, tick) {
    block(x, base - 14, 54, 8, p.building0);
    block(x + 7, base - 20, 34, 6, p.cloud0);
    block(x + 16, base - 28, 14, 8, p.warm);
    block(x + 42, base - 24, 4, 10, p.rose);
    for (let i = 0; i < 5; i += 1) {
      block(x + 8 + i * 8, base - 11, 3, 2, (tick + i * 7) % 28 < 16 ? p.light : p.shadow);
    }
    block(x - 2, base - 4, 62, 1, p.cool);
  }

  function drawForeground(p, tick, phase, weatherKind) {
    const wet = weatherKind === "rain" || weatherKind === "storm";
    drawTree(48, 188, p);
    drawTree(136, 192, p);
    drawTree(268, 190, p);

    for (let x = 18; x < W; x += 33) {
      block(x, 214 + (x % 2), 3, 3, wet ? p.cool : p.rose);
      block(x + 5, 215, 2, 2, wet ? p.cloud1 : p.light);
    }

    for (let x = 0; x < W; x += 19) {
      const sway = weatherKind === "rain" || weatherKind === "storm" ? ((tick + x) % 7) - 3 : (tick + x) % 5;
      block(x + sway, 198 + (x % 4), 8, 1, wet ? p.cool : p.grass1);
    }

    for (let i = 0; i < 34; i += 1) {
      const x = (i * 37 + tick * 0.04) % W;
      const y = 194 + (i * 11) % 28;
      block(x, y, 1, 2, wet ? p.cool : p.leaf1);
    }

    if (phase === "deepNight") {
      block(28, 203, 24, 2, p.shadow);
      block(36, 199, 6, 4, p.light);
    }
  }

  function drawAmbientLife(p, tick, phase, weatherKind) {
    drawSmallBoat(p, tick, weatherKind);

    if (phase === "day" || phase === "dawn") {
      drawBirds(p, tick);
    }

    if (phase === "dusk" || phase === "evening" || phase === "night" || phase === "deepNight") {
      drawFireflies(p, tick);
    }

    drawWalkers(p, tick, phase, weatherKind);
  }

  function drawSmallBoat(p, tick, weatherKind) {
    const x = wrap(230 - tick * 0.18, W + 50) - 25;
    const y = weatherKind === "rain" || weatherKind === "storm" ? 170 : 166;
    block(x, y, 25, 4, p.building0);
    block(x + 5, y - 5, 10, 5, p.warm);
    block(x + 18, y - 3, 3, 3, p.rose);
    block(x + 2, y + 6, 18, 1, p.water2);
  }

  function drawBirds(p, tick) {
    for (let i = 0; i < 3; i += 1) {
      const x = wrap(36 + i * 62 + tick * 0.22, W + 30) - 15;
      const y = 38 + i * 9 + Math.round(Math.sin((tick + i * 20) / 18) * 2);
      block(x, y + 1, 3, 1, p.shadow);
      block(x + 3, y, 3, 1, p.shadow);
      block(x + 6, y + 1, 3, 1, p.shadow);
    }
  }

  function drawFireflies(p, tick) {
    [[74, 200], [114, 210], [238, 202], [292, 214], [22, 206]].forEach(([x, y], index) => {
      const flicker = (tick + index * 19) % 70;
      if (flicker < 38) {
        block(x + Math.round(Math.sin((tick + index) / 15) * 3), y + Math.round(Math.cos((tick + index) / 20) * 2), 2, 2, p.light);
      }
    });
  }

  function drawWalkers(p, tick, phase, weatherKind) {
    const wet = weatherKind === "rain" || weatherKind === "storm";
    const quiet = phase === "deepNight";

    walkers.forEach((walker, index) => {
      if (quiet && index === 1) return;

      const x = wrap(walker.offset + tick * walker.speed * walker.dir, W + 48) - 24;
      const bob = Math.sin((tick + index * 17) / 12) > 0 ? 1 : 0;
      const frame = Math.floor((tick * walker.speed * 3 + index) % 4);
      drawPixelWalker(x, walker.y + bob, walker.dir, frame, wet && walker.umbrella, walker, p);
    });
  }

  function drawPixelWalker(x, y, dir, frame, umbrella, walker, p) {
    const step = frame % 2 === 0 ? -1 : 1;
    const face = dir > 0 ? 1 : -1;
    const skin = walker.skin;
    const shade = "#9d6c54";
    const outline = "#2b1d22";

    block(x - 7, y + 2, 17, 2, "rgba(15,16,26,0.42)");

    if (umbrella) drawUmbrella(x, y, face, walker, p);

    block(x - 6, y - 22, 13, 5, outline);
    block(x - 5, y - 25, 11, 5, walker.hair);
    block(x - 7, y - 21, 5, 9, walker.hair);
    block(x + 4, y - 21, 4, 8, walker.hair);
    block(x - 3, y - 24, 7, 3, walker.hairHi);
    block(x - 6, y - 18, 13, 8, skin);
    block(x - 5, y - 19, 4, 3, walker.hairHi);
    block(x + face * 3, y - 16, 2, 2, "#23557d");
    block(x - face * 4, y - 14, 3, 1, shade);
    block(x - face * 2, y - 11, 5, 1, "#8a3f35");

    if (walker.style === "floral") {
      drawFloralDress(x, y, walker, p);
    } else if (walker.style === "jacket") {
      drawJacketWalker(x, y, step, walker, p);
    } else if (walker.style === "coat") {
      drawCoatWalker(x, y, step, walker, p);
    } else {
      drawDressWalker(x, y, step, walker, p);
    }

    if (!umbrella) {
      block(x - face * 8, y - 7, 2, 8, skin);
      block(x + face * 8, y - 8, 2, 7, skin);
    }
  }

  function drawUmbrella(x, y, face, walker, p) {
    block(x - 13, y - 33, 27, 4, walker.shirt);
    block(x - 10, y - 37, 21, 5, walker.shirt);
    block(x - 5, y - 40, 11, 4, walker.shirtHi);
    block(x - 12, y - 29, 5, 3, walker.accent);
    block(x + 8, y - 29, 5, 3, walker.accent);
    block(x + face, y - 28, 1, 27, p.warm);
    block(x - 11, y - 28, 24, 1, p.shadow);
  }

  function drawFloralDress(x, y, walker, p) {
    block(x - 6, y - 9, 14, 11, walker.shirt);
    block(x - 8, y - 7, 4, 8, walker.shirt);
    block(x + 7, y - 7, 4, 8, walker.shirt);
    block(x - 5, y - 6, 4, 4, walker.accent);
    block(x + 2, y - 4, 5, 4, walker.accent);
    block(x - 1, y - 1, 4, 3, "#7d973e");
    block(x - 7, y + 2, 16, 5, walker.shirt);
    block(x - 5, y + 7, 5, 3, p.shadow);
    block(x + 4, y + 7, 5, 3, p.shadow);
  }

  function drawJacketWalker(x, y, step, walker, p) {
    block(x - 6, y - 9, 14, 9, walker.shirt);
    block(x - 3, y - 8, 2, 8, walker.shirtHi);
    block(x + 2, y - 8, 2, 8, walker.shirtHi);
    block(x - 8, y - 7, 4, 7, walker.shirt);
    block(x + 7, y - 7, 4, 7, walker.shirt);
    drawPants(x, y, step, walker, p);
  }

  function drawCoatWalker(x, y, step, walker, p) {
    block(x - 6, y - 10, 14, 12, walker.shirt);
    block(x - 3, y - 8, 7, 2, walker.shirtHi);
    block(x - 8, y - 8, 4, 9, walker.shirt);
    block(x + 7, y - 8, 4, 9, walker.shirt);
    block(x - 5, y + 2, 13, 2, walker.accent);
    drawPants(x, y, step, walker, p);
  }

  function drawDressWalker(x, y, step, walker, p) {
    block(x - 6, y - 9, 14, 10, walker.shirt);
    block(x - 4, y - 7, 9, 2, walker.shirtHi);
    block(x - 8, y - 7, 4, 7, walker.shirt);
    block(x + 7, y - 7, 4, 7, walker.shirt);
    block(x - 7, y + 1, 16, 5, walker.shirt);
    block(x - 4 + step, y + 6, 5, 3, p.shadow);
    block(x + 3 - step, y + 6, 5, 3, p.shadow);
  }

  function drawPants(x, y, step, walker, p) {
    block(x - 5, y, 5, 8, walker.pants);
    block(x + 2, y, 5, 8, walker.pants);
    block(x - 5 + step, y + 8, 5, 2, p.shadow);
    block(x + 2 - step, y + 8, 5, 2, p.shadow);
  }

  function drawTree(x, y, p) {
    block(x + 8, y + 15, 6, 16, p.trunk);
    block(x + 2, y + 10, 18, 11, p.leaf0);
    block(x + 6, y + 3, 16, 12, p.grass1);
    block(x, y + 16, 25, 8, p.leaf0);
    block(x + 14, y + 7, 4, 4, p.leaf1);
  }

  function drawWeather(p, weatherKind, tick) {
    if (weatherKind === "rain" || weatherKind === "storm") {
      drawRainVeil(p, weatherKind, tick);
      drawRain(p, tick, weatherKind);
    }
    if (weatherKind === "storm") drawLightning(p, tick);
    if (weatherKind === "fog") {
      for (let y = 92; y < 166; y += 13) block(14 + ((tick + y) % 20), y, 292, 2, "#8b98a0");
    }
    if (weatherKind === "cloud") {
      block(0, 104, W, 2, "rgba(36,41,55,0.6)");
    }
  }

  function drawRainVeil(p, weatherKind, tick) {
    const storm = weatherKind === "storm";
    block(0, 0, W, H, storm ? "rgba(9,13,22,0.26)" : "rgba(14,20,31,0.18)");
    block(0, 86, W, 44, "rgba(90,105,120,0.10)");

    for (let y = 112; y < 184; y += 14) {
      const drift = Math.round((tick + y) % 26);
      block(drift - 18, y, W - 12, 1, "rgba(120,150,160,0.12)");
    }
  }

  function drawRain(p, tick, weatherKind) {
    const wind = windState();
    const spanX = W + 220;
    const spanY = H + 80;
    const slant = wind.sign * Math.max(1, Math.round(1 + wind.strength * 2));
    const lineDxPerY = slant / 2;
    const storm = weatherKind === "storm";

    rainDrops.forEach((drop, index) => {
      const speed = drop.speed * (storm ? 1.5 : 1.0) * (1 + wind.strength * 0.38);
      const travel = tick * speed + drop.phase;
      const x = wrap(drop.x + travel * lineDxPerY, spanX) - 110;
      const y = wrap(drop.y + travel, spanY) - 58;
      const color = drop.faint ? "rgba(111,167,184,0.48)" : drop.layer === 2 ? p.cloud1 : p.rain;

      for (let i = 0; i < drop.length + (storm ? 2 : 0); i += 1) {
        block(x + i * slant, y + i * 2, 1, 2, color);
      }
    });

    splashSeeds.forEach((splash, index) => {
      const phase = (tick + splash.phase + index * 3) % Math.round(24 - wind.strength * 6);
      if (phase < 7) drawGroundSplash(splash, phase, wind.sign, p);
    });
  }

  function drawGroundSplash(splash, phase, direction, p) {
    const spread = phase < 3 ? 1 : phase < 5 ? 2 : 3;
    const x = Math.round(splash.x + Math.sin((phase + splash.phase) / 2) * 2);
    const y = splash.y;
    const color = phase < 4 ? p.rain : "rgba(111,167,184,0.62)";

    block(x - spread * 2, y, splash.width + spread * 2, 1, color);
    block(x + Math.floor(splash.width / 2), y - 2 - (phase % 2), 2, 2, p.rain);
    block(x - 3 * direction, y - 1, 3, 1, color);
    block(x + splash.width + 2 * direction, y - 1, 3, 1, color);
  }

  function drawLightning(p, tick) {
    const phase = tick % 170;
    if (phase > 5) return;

    block(0, 0, W, 2, p.cloud1);
    block(214, 38, 3, 16, p.star);
    block(208, 52, 10, 3, p.star);
    block(207, 55, 3, 13, p.star);
    block(198, 66, 12, 3, p.star);
    block(196, 69, 3, 12, p.star);
    block(0, 118, W, 2, p.cloud1);
  }

  function drawWeatherIcon(x, y, scene, p, tick) {
    const icon = weather.windSpeed > 18 && (scene === "day" || scene === "dawn" || scene === "dusk" || scene === "cloud") ? "wind" : scene;

    if (icon === "rain" || icon === "storm") {
      drawIconCloud(x + 2, y + 2, p);
      for (let i = 0; i < 5; i += 1) {
        const ry = y + 14 + ((tick + i * 3) % 7);
        block(x + 4 + i * 4, ry, 1, 3, p.rain);
      }
      if (icon === "storm") {
        const flash = tick % 54 < 13;
        block(x + 13, y + 14, 2, 6, flash ? p.star : p.light);
        block(x + 10, y + 19, 6, 2, flash ? p.star : p.light);
        block(x + 9, y + 21, 2, 5, flash ? p.star : p.light);
      }
      return;
    }

    if (icon === "snow") {
      drawIconCloud(x + 2, y + 2, p);
      for (let i = 0; i < 5; i += 1) {
        const sx = x + 4 + i * 4;
        const sy = y + 14 + ((tick + i * 5) % 9);
        block(sx, sy, 1, 1, p.star);
        block(sx - 1, sy + 3, 1, 1, p.cloud1);
      }
      return;
    }

    if (icon === "cloud" || icon === "fog") {
      drawIconCloud(x + 2, y + 5, p);
      if (icon === "fog") {
        block(x + 3 + (tick % 4), y + 20, 18, 1, p.rain);
        block(x + 1 + ((tick + 9) % 4), y + 24, 20, 1, p.cloud1);
      }
      return;
    }

    if (icon === "wind") {
      drawIconCloud(x + 2, y + 3, p);
      for (let i = 0; i < 3; i += 1) {
        const wx = x + 2 + ((tick * 2 + i * 5) % 13);
        block(wx, y + 17 + i * 4, 14 - i * 3, 1, i === 1 ? p.cloud1 : p.rain);
        block(wx + 10 - i * 2, y + 15 + i * 4, 2, 1, i === 1 ? p.cloud1 : p.rain);
      }
      return;
    }

    if (icon === "night" || icon === "evening" || icon === "deepNight") {
      block(x + 8, y + 5, 11, 11, p.moon);
      block(x + 14, y + 4, 7, 12, p.sky0);
      if (tick % 80 < 52) block(x + 3, y + 19, 1, 1, p.star);
      return;
    }

    const pulse = tick % 56 < 28 ? 0 : 1;
    block(x + 9, y + 8, 10, 10, p.moon);
    block(x + 4 - pulse, y + 12, 4, 2, p.moon);
    block(x + 21 + pulse, y + 12, 4, 2, p.moon);
    block(x + 13, y + 3 - pulse, 2, 4, p.moon);
    block(x + 13, y + 20 + pulse, 2, 4, p.moon);
    block(x + 6, y + 5, 2, 2, p.light);
    block(x + 21, y + 21, 2, 2, p.light);
  }

  function drawIconCloud(x, y, p) {
    block(x + 1, y + 7, 20, 6, p.cloud0);
    block(x + 5, y + 3, 8, 7, p.cloud0);
    block(x + 11, y + 1, 9, 9, p.cloud0);
    block(x + 18, y + 5, 6, 7, p.cloud0);
    block(x + 5, y + 6, 14, 2, p.cloud1);
    block(x + 12, y + 3, 6, 2, p.cloud1);
  }

  function drawClock(now, p, phase, weatherKind, tick) {
    const hour = pad(now.getHours());
    const minute = pad(now.getMinutes());
    const second = pad(now.getSeconds());
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

    drawCenteredText(`${hour}:${minute}`, 62, 5, p.warm, p.shadow, bigFont);
    drawTextShadow(second, 260, 112, 2, p.warm2, p.shadow, smallFont);
    drawCenteredText("SHENZHEN NANSHAN", 22, 2, p.cloud1, p.shadow, smallFont);
    drawBitmapText(date, 22, 158, 2, p.warm2, smallFont);
    drawWeatherIcon(198, 151, weatherKind === "clear" ? phase : weatherKind, p, tick);
    drawBitmapText(`${weather.temp}C`, 226, 154, 2, p.cool, smallFont);

    readout.textContent = `${hour}:${minute}:${second} ${date} ${weather.label} ${weather.temp}度`;
  }

  function render(tick) {
    const now = new Date();
    const phase = timePhase(now);
    const weatherKind = weatherScene();
    const p = mixMood(palettes[paletteIndex], phase, weatherKind);

    drawSky(p, phase, weatherKind, tick);
    drawLandscape(p, tick, phase, weatherKind);
    drawNanshanSilhouette(p, tick, weatherKind, phase);
    drawWeather(p, weatherKind, tick);
    drawForeground(p, tick, phase, weatherKind);
    drawAmbientLife(p, tick, phase, weatherKind);
    drawClock(now, p, phase, weatherKind, tick);

    requestAnimationFrame((next) => render(Math.floor(next / 80)));
  }

  async function updateWeather() {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=22.5333&longitude=113.9304&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m&timezone=Asia%2FShanghai";
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      const current = data.current || {};
      const [label, scene] = weatherCodes[Number(current.weather_code)] || ["天气", "cloud"];
      weather = {
        label,
        scene,
        temp: Number.isFinite(current.temperature_2m) ? String(Math.round(current.temperature_2m)) : "--",
        windSpeed: Number.isFinite(current.wind_speed_10m) ? current.wind_speed_10m : 0,
        windDirection: Number.isFinite(current.wind_direction_10m) ? current.wind_direction_10m : 0
      };
    } catch (error) {
      weather = { label: "本地", scene: "auto", temp: "--", windSpeed: 0, windDirection: 0 };
    }
  }

  paletteButton.addEventListener("click", () => {
    paletteIndex = (paletteIndex + 1) % palettes.length;
  });

  fullscreenButton.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        return;
      }
      if (document.exitFullscreen) await document.exitFullscreen();
    } catch (error) {
      /* Fullscreen is optional. */
    }
  });

  updateWeather();
  setInterval(updateWeather, 15 * 60 * 1000);
  requestAnimationFrame((tick) => render(Math.floor(tick / 80)));
})();
