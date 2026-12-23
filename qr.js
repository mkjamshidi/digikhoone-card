/**
 * Compact ISO/IEC 18004 QR Code Generator (Byte Mode, UTF-8, Versions 1-20, ECC L/M/Q/H)
 * Zero external dependencies. Supports clean SVG & Canvas rendering with optional rounded styling & center logo.
 */
(function (global) {
  'use strict';

  // Error correction level indices: 0=L, 1=M, 2=Q, 3=H
  const ECC_FORMAT_BITS = [1, 0, 3, 2]; // L=01, M=00, Q=11, H=10
  const ECC_MAP = { L: 0, M: 1, Q: 2, H: 3 };

  // ISO/IEC 18004 Table 9: EC codewords per block [eccIdx][version] (index 0 unused)
  const ECC_CODEWORDS_PER_BLOCK = [
    // L
    [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28],
    // M
    [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26],
    // Q
    [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30],
    // H
    [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28],
  ];

  // ISO/IEC 18004 Table 9: Number of error correction blocks [eccIdx][version]
  const NUM_EC_BLOCKS = [
    // L
    [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8],
    // M
    [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16],
    // Q
    [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20],
    // H
    [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25],
  ];

  function getNumRawDataModules(ver) {
    let result = (16 * ver + 128) * ver + 64;
    if (ver >= 2) {
      const numAlign = Math.floor(ver / 7) + 2;
      result -= (25 * numAlign - 10) * numAlign - 55;
      if (ver >= 7) result -= 36;
    }
    return result;
  }

  function getNumDataCodewords(ver, eccIdx) {
    return (
      Math.floor(getNumRawDataModules(ver) / 8) -
      ECC_CODEWORDS_PER_BLOCK[eccIdx][ver] * NUM_EC_BLOCKS[eccIdx][ver]
    );
  }

  function getAlignmentPatternPositions(ver) {
    if (ver === 1) return [];
    const numAlign = Math.floor(ver / 7) + 2;
    const step = Math.floor((ver * 8 + numAlign * 3 + 5) / (numAlign * 4 - 4)) * 2;
    const result = [6];
    for (let pos = ver * 4 + 10; result.length < numAlign; pos -= step) {
      result.splice(1, 0, pos);
    }
    return result;
  }

  // GF(256) multiply with primitive polynomial 0x11D
  function gfMul(x, y) {
    let z = 0;
    for (let i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11d);
      z ^= ((y >>> i) & 1) * x;
    }
    return z;
  }

  function rsComputeDivisor(degree) {
    const result = new Uint8Array(degree);
    result[degree - 1] = 1;
    let root = 1;
    for (let i = 0; i < degree; i++) {
      for (let j = 0; j < degree; j++) {
        result[j] = gfMul(result[j], root);
        if (j + 1 < degree) result[j] ^= result[j + 1];
      }
      root = gfMul(root, 0x02);
    }
    return result;
  }

  function rsComputeRemainder(data, divisor) {
    const degree = divisor.length;
    const result = new Uint8Array(degree);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ result[0];
      result.copyWithin(0, 1);
      result[degree - 1] = 0;
      for (let j = 0; j < degree; j++) {
        result[j] ^= gfMul(divisor[j], factor);
      }
    }
    return result;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        const c2 = str.charCodeAt(++i);
        c = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 0x3f), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function appendBits(arr, val, len) {
    for (let i = len - 1; i >= 0; i--) {
      arr.push((val >>> i) & 1);
    }
  }

  function encodeQR(text, eccLevel = 'M', minVersion = 1) {
    let eccIdx = typeof eccLevel === 'number' ? eccLevel : (ECC_MAP[String(eccLevel).toUpperCase()] ?? 1);
    const bytes = utf8Bytes(String(text || ''));

    // Find smallest version fitting bytes at requested ECC (fallback lower ECC if huge vCard)
    let version = -1;
    for (let tryEcc = eccIdx; tryEcc >= 0; tryEcc--) {
      for (let v = minVersion; v <= 20; v++) {
        const ccBits = v <= 9 ? 8 : 16;
        const neededBits = 4 + ccBits + bytes.length * 8;
        const capacityBits = getNumDataCodewords(v, tryEcc) * 8;
        if (neededBits <= capacityBits) {
          version = v;
          eccIdx = tryEcc;
          break;
        }
      }
      if (version !== -1) break;
    }
    if (version === -1) {
      throw new Error('Data too long for QR Code (max version 20)');
    }

    const dataCapacityBytes = getNumDataCodewords(version, eccIdx);
    const bits = [];
    // Mode indicator: Byte (0100)
    appendBits(bits, 0x4, 4);
    // Character count indicator
    appendBits(bits, bytes.length, version <= 9 ? 8 : 16);
    // Data bytes
    for (let i = 0; i < bytes.length; i++) appendBits(bits, bytes[i], 8);
    // Terminator (up to 4 zeros)
    const capacityBits = dataCapacityBytes * 8;
    appendBits(bits, 0, Math.min(4, capacityBits - bits.length));
    // Pad to byte boundary
    appendBits(bits, 0, (8 - (bits.length % 8)) % 8);
    // Pad bytes 0xEC, 0x11
    for (let padByte = 0xec; bits.length < capacityBits; padByte ^= 0xec ^ 0x11) {
      appendBits(bits, padByte, 8);
    }

    // Pack bits into data codewords
    const data = new Uint8Array(dataCapacityBytes);
    for (let i = 0; i < bits.length; i++) {
      data[i >>> 3] |= bits[i] << (7 - (i & 7));
    }

    // Split into blocks and add Reed-Solomon ECC
    const numBlocks = NUM_EC_BLOCKS[eccIdx][version];
    const blockEccLen = ECC_CODEWORDS_PER_BLOCK[eccIdx][version];
    const rawCodewords = Math.floor(getNumRawDataModules(version) / 8);
    const numShortBlocks = numBlocks - (rawCodewords % numBlocks);
    const shortBlockLen = Math.floor(rawCodewords / numBlocks);

    const blocks = [];
    const rsDiv = rsComputeDivisor(blockEccLen);
    let offset = 0;
    for (let i = 0; i < numBlocks; i++) {
      const datLen = shortBlockLen - blockEccLen + (i < numShortBlocks ? 0 : 1);
      const dat = data.subarray(offset, offset + datLen);
      offset += datLen;
      const ecc = rsComputeRemainder(dat, rsDiv);
      blocks.push({ dat, ecc, datLen });
    }

    // Interleave data codewords, then ECC codewords
    const codewords = [];
    const maxDatLen = shortBlockLen - blockEccLen + 1;
    for (let i = 0; i < maxDatLen; i++) {
      for (let b = 0; b < blocks.length; b++) {
        if (i < blocks[b].datLen) codewords.push(blocks[b].dat[i]);
      }
    }
    for (let i = 0; i < blockEccLen; i++) {
      for (let b = 0; b < blocks.length; b++) {
        codewords.push(blocks[b].ecc[i]);
      }
    }

    // Initialize matrix
    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    function setFunc(x, y, dark) {
      modules[y][x] = dark ? 1 : 0;
      isFunc[y][x] = 1;
    }

    // Timing patterns
    for (let i = 0; i < size; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Finder patterns + separators
    function drawFinder(cx, cy) {
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -4; dx <= 4; dx++) {
          const dist = Math.max(Math.abs(dx), Math.abs(dy));
          const x = cx + dx;
          const y = cy + dy;
          if (x >= 0 && x < size && y >= 0 && y < size) {
            setFunc(x, y, dist !== 2 && dist !== 4);
          }
        }
      }
    }
    drawFinder(3, 3);
    drawFinder(size - 4, 3);
    drawFinder(3, size - 4);

    // Alignment patterns
    const alignPos = getAlignmentPatternPositions(version);
    const numAlign = alignPos.length;
    for (let i = 0; i < numAlign; i++) {
      for (let j = 0; j < numAlign; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === numAlign - 1) || (i === numAlign - 1 && j === 0)) continue;
        const cx = alignPos[i];
        const cy = alignPos[j];
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            setFunc(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
          }
        }
      }
    }

    // Reserve format info spots
    for (let i = 0; i <= 5; i++) setFunc(8, i, false);
    setFunc(8, 7, false);
    setFunc(8, 8, false);
    setFunc(7, 8, false);
    for (let i = 9; i < 15; i++) setFunc(14 - i, 8, false);
    for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, false);
    for (let i = 8; i < 15; i++) setFunc(8, size - 15 + i, false);
    setFunc(8, size - 8, true); // Dark module

    // Version info (version >= 7)
    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const vBits = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >>> i) & 1) !== 0;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // Place data bits in zigzag
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        for (let j = 0; j < 2; j++) {
          const x = right - j;
          const upward = ((right + 1) & 2) === 0;
          const y = upward ? size - 1 - vert : vert;
          if (!isFunc[y][x] && bitIdx < totalBits) {
            modules[y][x] = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
        }
      }
    }

    function drawFormatBits(mat, mask) {
      const dataBits = (ECC_FORMAT_BITS[eccIdx] << 3) | mask;
      let rem = dataBits;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const fBits = ((dataBits << 10) | rem) ^ 0x5412;

      for (let i = 0; i <= 5; i++) mat[i][8] = (fBits >>> i) & 1;
      mat[7][8] = (fBits >>> 6) & 1;
      mat[8][8] = (fBits >>> 7) & 1;
      mat[8][7] = (fBits >>> 8) & 1;
      for (let i = 9; i < 15; i++) mat[8][14 - i] = (fBits >>> i) & 1;

      for (let i = 0; i < 8; i++) mat[8][size - 1 - i] = (fBits >>> i) & 1;
      for (let i = 8; i < 15; i++) mat[size - 15 + i][8] = (fBits >>> i) & 1;
      mat[size - 8][8] = 1;
    }

    function applyMask(mat, mask) {
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (isFunc[y][x]) continue;
          let invert = false;
          switch (mask) {
            case 0: invert = (x + y) % 2 === 0; break;
            case 1: invert = y % 2 === 0; break;
            case 2: invert = x % 3 === 0; break;
            case 3: invert = (x + y) % 3 === 0; break;
            case 4: invert = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
            case 5: invert = ((x * y) % 2) + ((x * y) % 3) === 0; break;
            case 6: invert = (((x * y) % 2) + ((x * y) % 3)) % 2 === 0; break;
            case 7: invert = (((x + y) % 2) + ((x * y) % 3)) % 2 === 0; break;
          }
          if (invert) mat[y][x] ^= 1;
        }
      }
    }

    function getPenalty(mat) {
      let penalty = 0;
      // Rule 1: adjacent runs >= 5
      for (let y = 0; y < size; y++) {
        let runColor = mat[y][0];
        let runLen = 1;
        for (let x = 1; x < size; x++) {
          if (mat[y][x] === runColor) {
            runLen++;
          } else {
            if (runLen >= 5) penalty += runLen - 2;
            runColor = mat[y][x];
            runLen = 1;
          }
        }
        if (runLen >= 5) penalty += runLen - 2;
      }
      for (let x = 0; x < size; x++) {
        let runColor = mat[0][x];
        let runLen = 1;
        for (let y = 1; y < size; y++) {
          if (mat[y][x] === runColor) {
            runLen++;
          } else {
            if (runLen >= 5) penalty += runLen - 2;
            runColor = mat[y][x];
            runLen = 1;
          }
        }
        if (runLen >= 5) penalty += runLen - 2;
      }
      // Rule 2: 2x2 blocks
      for (let y = 0; y < size - 1; y++) {
        for (let x = 0; x < size - 1; x++) {
          const c = mat[y][x];
          if (c === mat[y][x + 1] && c === mat[y + 1][x] && c === mat[y + 1][x + 1]) penalty += 3;
        }
      }
      // Rule 3: finder-like patterns
      const pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
      const pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
      for (let y = 0; y < size; y++) {
        for (let x = 0; x <= size - 11; x++) {
          let m1 = true, m2 = true;
          for (let k = 0; k < 11; k++) {
            if (mat[y][x + k] !== pat1[k]) m1 = false;
            if (mat[y][x + k] !== pat2[k]) m2 = false;
          }
          if (m1 || m2) penalty += 40;
        }
      }
      for (let x = 0; x < size; x++) {
        for (let y = 0; y <= size - 11; y++) {
          let m1 = true, m2 = true;
          for (let k = 0; k < 11; k++) {
            if (mat[y + k][x] !== pat1[k]) m1 = false;
            if (mat[y + k][x] !== pat2[k]) m2 = false;
          }
          if (m1 || m2) penalty += 40;
        }
      }
      // Rule 4: dark ratio balance
      let dark = 0;
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) dark += mat[y][x];
      const total = size * size;
      const k = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
      if (k > 0) penalty += k * 10;
      return penalty;
    }

    let bestMask = 0;
    let minPenalty = Infinity;
    for (let m = 0; m < 8; m++) {
      const copy = modules.map((row) => new Uint8Array(row));
      applyMask(copy, m);
      drawFormatBits(copy, m);
      const p = getPenalty(copy);
      if (p < minPenalty) {
        minPenalty = p;
        bestMask = m;
      }
    }
    applyMask(modules, bestMask);
    drawFormatBits(modules, bestMask);

    return {
      version,
      size,
      mask: bestMask,
      ecc: ['L', 'M', 'Q', 'H'][eccIdx],
      modules,
    };
  }

  function isFinderZone(x, y, size) {
    return (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
  }

  function renderQRSVG(qr, opts = {}) {
    const fg = opts.fg || '#181412';
    const bg = opts.bg || '#ffffff';
    const quiet = opts.quiet ?? 4;
    const rounded = opts.rounded !== false;
    const logoText = opts.logoText || '';
    const logoImg = opts.logoImg || '';
    const pixelSize = opts.size || 320;
    const accent = opts.accent || fg;
    const s = qr.size;
    const total = s + quiet * 2;
    const paths = [];

    // Finder frames with refined rounded outer + inner square
    const finderOrigins = [
      [0, 0],
      [s - 7, 0],
      [0, s - 7],
    ];
    let finderSvg = '';
    for (const [fx, fy] of finderOrigins) {
      const x = fx + quiet;
      const y = fy + quiet;
      if (rounded) {
        finderSvg += `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="1.35" fill="none" stroke="${fg}" stroke-width="1"/>`;
        finderSvg += `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="0.7" fill="${accent}"/>`;
      } else {
        finderSvg += `<rect x="${x}" y="${y}" width="7" height="7" fill="${fg}"/>`;
        finderSvg += `<rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="${bg}"/>`;
        finderSvg += `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="${accent}"/>`;
      }
    }

    // Center cutout area when showing logo (only safe for ECC H/Q)
    const hasLogo = Boolean(logoImg || logoText);
    const center = s / 2;
    const holeHalf = hasLogo ? s * 0.125 : 0;

    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        if (!qr.modules[y][x]) continue;
        if (isFinderZone(x, y, s)) continue;
        if (hasLogo && Math.abs(x + 0.5 - center) < holeHalf && Math.abs(y + 0.5 - center) < holeHalf) continue;
        const px = x + quiet;
        const py = y + quiet;
        if (rounded) {
          paths.push(`<rect x="${px + 0.08}" y="${py + 0.08}" width="0.84" height="0.84" rx="0.28" fill="${fg}"/>`);
        } else {
          paths.push(`M${px},${py}h1v1h-1z`);
        }
      }
    }

    const dataSvg = rounded ? paths.join('') : `<path d="${paths.join('')}" fill="${fg}"/>`;
    let logoSvg = '';
    if (hasLogo) {
      const box = holeHalf * 2.02;
      const bx = total / 2 - box / 2;
      const by = total / 2 - box / 2;
      logoSvg += `<rect x="${bx}" y="${by}" width="${box}" height="${box}" rx="${box * 0.24}" fill="${bg}"/>`;
      logoSvg += `<rect x="${bx + box * 0.09}" y="${by + box * 0.09}" width="${box * 0.82}" height="${box * 0.82}" rx="${box * 0.2}" fill="${accent}"/>`;
      if (logoImg) {
        const clipId = 'qrLogoClip_' + Math.random().toString(36).slice(2, 8);
        logoSvg += `<defs><clipPath id="${clipId}"><rect x="${bx + box * 0.09}" y="${by + box * 0.09}" width="${box * 0.82}" height="${box * 0.82}" rx="${box * 0.2}"/></clipPath></defs>`;
        logoSvg += `<image href="${logoImg}" x="${bx + box * 0.09}" y="${by + box * 0.09}" width="${box * 0.82}" height="${box * 0.82}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clipId})"/>`;
      } else {
        const fs = box * 0.38;
        const safeText = String(logoText).replace(/[<>&'"]/g, '');
        logoSvg += `<text x="${total / 2}" y="${total / 2 + fs * 0.34}" text-anchor="middle" fill="${bg}" font-size="${fs}" font-weight="700" font-family="system-ui, -apple-system, sans-serif">${safeText}</text>`;
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${pixelSize}" height="${pixelSize}" shape-rendering="geometricPrecision">` +
      `<rect width="${total}" height="${total}" fill="${bg}"/>` +
      finderSvg + dataSvg + logoSvg +
      `</svg>`;
  }

  function renderQRToCanvas(canvas, qr, opts = {}) {
    const px = opts.pixelSize || 1024;
    const fg = opts.fg || '#181412';
    const bg = opts.bg || '#ffffff';
    const accent = opts.accent || fg;
    const quiet = opts.quiet ?? 4;
    const rounded = opts.rounded !== false;
    const s = qr.size;
    const total = s + quiet * 2;
    const scale = px / total;
    canvas.width = px;
    canvas.height = px;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, px, px);

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    const finderOrigins = [[0, 0], [s - 7, 0], [0, s - 7]];
    for (const [fx, fy] of finderOrigins) {
      const x = (fx + quiet) * scale;
      const y = (fy + quiet) * scale;
      if (rounded) {
        ctx.strokeStyle = fg;
        ctx.lineWidth = scale;
        roundRect(x + 0.5 * scale, y + 0.5 * scale, 6 * scale, 6 * scale, 1.35 * scale);
        ctx.stroke();
        ctx.fillStyle = accent;
        roundRect(x + 2 * scale, y + 2 * scale, 3 * scale, 3 * scale, 0.7 * scale);
        ctx.fill();
      } else {
        ctx.fillStyle = fg;
        ctx.fillRect(x, y, 7 * scale, 7 * scale);
        ctx.fillStyle = bg;
        ctx.fillRect(x + scale, y + scale, 5 * scale, 5 * scale);
        ctx.fillStyle = accent;
        ctx.fillRect(x + 2 * scale, y + 2 * scale, 3 * scale, 3 * scale);
      }
    }

    const hasLogo = Boolean(opts.logoImgEl || opts.logoText);
    const center = s / 2;
    const holeHalf = hasLogo ? s * 0.125 : 0;

    ctx.fillStyle = fg;
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        if (!qr.modules[y][x] || isFinderZone(x, y, s)) continue;
        if (hasLogo && Math.abs(x + 0.5 - center) < holeHalf && Math.abs(y + 0.5 - center) < holeHalf) continue;
        if (rounded) {
          roundRect((x + quiet + 0.08) * scale, (y + quiet + 0.08) * scale, 0.84 * scale, 0.84 * scale, 0.28 * scale);
          ctx.fill();
        } else {
          ctx.fillRect((x + quiet) * scale, (y + quiet) * scale, Math.ceil(scale), Math.ceil(scale));
        }
      }
    }

    if (hasLogo) {
      const box = holeHalf * 2.02 * scale;
      const bx = (total / 2) * scale - box / 2;
      const by = (total / 2) * scale - box / 2;
      ctx.fillStyle = bg;
      roundRect(bx, by, box, box, box * 0.24);
      ctx.fill();
      ctx.fillStyle = accent;
      roundRect(bx + box * 0.09, by + box * 0.09, box * 0.82, box * 0.82, box * 0.2);
      ctx.fill();
      if (opts.logoImgEl) {
        ctx.save();
        roundRect(bx + box * 0.09, by + box * 0.09, box * 0.82, box * 0.82, box * 0.2);
        ctx.clip();
        ctx.drawImage(opts.logoImgEl, bx + box * 0.09, by + box * 0.09, box * 0.82, box * 0.82);
        ctx.restore();
      } else {
        ctx.fillStyle = bg;
        ctx.font = `700 ${box * 0.38}px system-ui, -apple-system, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(opts.logoText, (total / 2) * scale, (total / 2) * scale + box * 0.02);
      }
    }
  }

  const api = { encodeQR, renderQRSVG, renderQRToCanvas };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.MiniQR = api;
})(typeof window !== 'undefined' ? window : globalThis);
