/**
 * 輕量零依賴 QR Code 生成器（ISO/IEC 18004 Byte Mode, ECC-M, Versions 1–6）
 * 支援最長 106 Bytes 的 URL（足夠所有 GitHub Pages 網址），輸出精準 SVG。
 */
(function (global) {
  "use strict";

  const VERSIONS = [
    null,
    { size: 21, total: 26, data: 16, ecPerBlock: 10, blocks: 1, align: [] },
    { size: 25, total: 44, data: 28, ecPerBlock: 16, blocks: 1, align: [6, 18] },
    { size: 29, total: 70, data: 44, ecPerBlock: 26, blocks: 1, align: [6, 22] },
    { size: 33, total: 100, data: 64, ecPerBlock: 18, blocks: 2, align: [6, 26] },
    { size: 37, total: 134, data: 86, ecPerBlock: 24, blocks: 2, align: [6, 30] },
    { size: 41, total: 172, data: 108, ecPerBlock: 16, blocks: 4, align: [6, 34] }
  ];

  // GF(256) with primitive polynomial 0x11d
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const root = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], root);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const rem = new Uint8Array(ecCount);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      rem.copyWithin(0, 1);
      rem[ecCount - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecCount; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  function encodeUTF8(str) {
    return Array.from(new TextEncoder().encode(str));
  }

  function buildCodewords(bytes, ver) {
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    // Byte mode indicator (0100) + 8-bit length (for V1-V9)
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    for (const b of bytes) pushBits(b, 8);

    const maxBits = ver.data * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataCodewords.push(byte);
    }

    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataCodewords.length < ver.data) {
      dataCodewords.push(padBytes[padIdx % 2]);
      padIdx++;
    }

    // Split into blocks & interleave
    const blockSize = Math.floor(ver.data / ver.blocks);
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < ver.blocks; b++) {
      const slice = dataCodewords.slice(b * blockSize, (b + 1) * blockSize);
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeRemainder(slice, ver.ecPerBlock));
    }

    const result = [];
    for (let i = 0; i < blockSize; i++) {
      for (let b = 0; b < ver.blocks; b++) result.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < ver.ecPerBlock; i++) {
      for (let b = 0; b < ver.blocks; b++) result.push(ecBlocks[b][i]);
    }
    return result;
  }

  function createMatrix(ver) {
    const n = ver.size;
    const modules = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
    const isFunc = Array.from({ length: n }, () => new Uint8Array(n));

    const setFunc = (r, c, val) => {
      if (r >= 0 && r < n && c >= 0 && c < n) {
        modules[r][c] = val ? 1 : 0;
        isFunc[r][c] = 1;
      }
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= n || c < 0 || c >= n) continue;
          const inside = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const border = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const core = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inside && (border || core));
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, n - 7);
    drawFinder(n - 7, 0);

    // Timing patterns
    for (let i = 8; i < n - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    for (const r of ver.align) {
      for (const c of ver.align) {
        if ((r === 6 && c === 6) || (r === 6 && c === n - 7) || (r === n - 7 && c === 6)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(r + dr, c + dc, dist !== 1);
          }
        }
      }
    }

    // Reserve format info areas & dark module
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        setFunc(8, i, false);
        setFunc(i, 8, false);
      }
    }
    for (let i = 0; i < 8; i++) setFunc(8, n - 1 - i, false);
    for (let i = 0; i < 7; i++) setFunc(n - 1 - i, 8, false);
    setFunc(n - 8, 8, true);

    return { modules, isFunc };
  }

  function placeData(modules, isFunc, codewords) {
    const n = modules.length;
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;

    for (let col = n - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < n; i++) {
        const row = upward ? n - 1 - i : i;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!isFunc[row][c]) {
            let bit = 0;
            if (bitIdx < totalBits) {
              bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            modules[row][c] = bit;
          }
        }
      }
      upward = !upward;
    }
  }

  function applyMask(modules, isFunc, mask) {
    const n = modules.length;
    const out = modules.map((row) => Int8Array.from(row));
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (isFunc[r][c]) continue;
        let invert = false;
        switch (mask) {
          case 0: invert = (r + c) % 2 === 0; break;
          case 1: invert = r % 2 === 0; break;
          case 2: invert = c % 3 === 0; break;
          case 3: invert = (r + c) % 3 === 0; break;
          case 4: invert = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; break;
          case 5: invert = ((r * c) % 2) + ((r * c) % 3) === 0; break;
          case 6: invert = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; break;
          case 7: invert = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; break;
        }
        if (invert) out[r][c] ^= 1;
      }
    }
    return out;
  }

  function drawFormatBits(modules, mask) {
    // ECC-M = 00 -> 5-bit data = (00 << 3) | mask
    const data = (0b00 << 3) | mask;
    let rem = data;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    const bits = ((data << 10) | rem) ^ 0x5412;

    const n = modules.length;
    const getBit = (i) => (bits >> i) & 1;

    for (let i = 0; i <= 5; i++) modules[8][i] = getBit(14 - i);
    modules[8][7] = getBit(8);
    modules[8][8] = getBit(7);
    modules[7][8] = getBit(6);
    for (let i = 9; i < 15; i++) modules[14 - i][8] = getBit(14 - i);

    for (let i = 0; i < 8; i++) modules[8][n - 1 - i] = getBit(i);
    for (let i = 0; i < 7; i++) modules[n - 1 - i][8] = getBit(14 - i);
    modules[n - 8][8] = 1;
  }

  function penaltyScore(m) {
    const n = m.length;
    let score = 0;
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (m[r][c] === m[r][c - 1]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else run = 1;
      }
    }
    for (let c = 0; c < n; c++) {
      let run = 1;
      for (let r = 1; r < n; r++) {
        if (m[r][c] === m[r - 1][c]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else run = 1;
      }
    }
    return score;
  }

  function generateQRMatrix(text) {
    const bytes = encodeUTF8(text);
    let ver = null;
    for (let v = 1; v < VERSIONS.length; v++) {
      if (bytes.length <= VERSIONS[v].data - 2) {
        ver = VERSIONS[v];
        break;
      }
    }
    if (!ver) throw new Error("QR text too long");

    const codewords = buildCodewords(bytes, ver);
    const { modules, isFunc } = createMatrix(ver);
    placeData(modules, isFunc, codewords);

    let bestMatrix = null;
    let bestScore = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      const candidate = applyMask(modules, isFunc, mask);
      drawFormatBits(candidate, mask);
      const s = penaltyScore(candidate);
      if (s < bestScore) {
        bestScore = s;
        bestMatrix = candidate;
      }
    }
    return bestMatrix;
  }

  function renderQRSVG(text, fgColor) {
    const matrix = generateQRMatrix(text);
    const n = matrix.length;
    const quiet = 2;
    const total = n + quiet * 2;
    const paths = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c] === 1) {
          paths.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
        }
      }
    }
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges">` +
      `<rect width="${total}" height="${total}" fill="#FFFFFF"/>` +
      `<path d="${paths.join("")}" fill="${fgColor || "#082F49"}"/>` +
      `</svg>`
    );
  }

  global.SimpleQR = { renderQRSVG };
})(window);
