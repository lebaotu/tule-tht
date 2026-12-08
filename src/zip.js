/* Zip lưu (không nén), cờ UTF-8, ngày giờ hiện tại. */
(function () {
  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c ^= bytes[i];
      for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
    return (~c) >>> 0;
  }
  function u16(n) {
    return [n & 255, (n >> 8) & 255];
  }
  function u32(n) {
    return [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255];
  }
  function dos(d) {
    const time = ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | (Math.floor(d.getSeconds() / 2) & 31);
    const date = (((d.getFullYear() - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31);
    return { time, date };
  }
  function bytesOf(data) {
    if (data instanceof Uint8Array) return data;
    return new TextEncoder().encode(String(data));
  }
  function zip(files, when) {
    const date = when instanceof Date ? when : new Date();
    const stamp = dos(date);
    const enc = new TextEncoder();
    const locals = [];
    const centrals = [];
    let offset = 0;
    for (const file of files) {
      const name = enc.encode(file.name);
      const data = bytesOf(file.data);
      const crc = crc32(data);
      const flag = 0x0800;
      const local = [].concat(
        u32(0x04034b50), u16(20), u16(flag), u16(0),
        u16(stamp.time), u16(stamp.date), u32(crc), u32(data.length), u32(data.length),
        u16(name.length), u16(0)
      );
      const localBytes = new Uint8Array(local.length + name.length + data.length);
      localBytes.set(local, 0);
      localBytes.set(name, local.length);
      localBytes.set(data, local.length + name.length);
      locals.push(localBytes);
      const central = [].concat(
        u32(0x02014b50), u16(20), u16(20), u16(flag), u16(0),
        u16(stamp.time), u16(stamp.date), u32(crc), u32(data.length), u32(data.length),
        u16(name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset)
      );
      const centralBytes = new Uint8Array(central.length + name.length);
      centralBytes.set(central, 0);
      centralBytes.set(name, central.length);
      centrals.push(centralBytes);
      offset += localBytes.length;
    }
    const centralStart = offset;
    let centralSize = 0;
    centrals.forEach((c) => { centralSize += c.length; });
    const eocd = new Uint8Array([].concat(
      u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length),
      u32(centralSize), u32(centralStart), u16(0)
    ));
    const total = offset + centralSize + eocd.length;
    const out = new Uint8Array(total);
    let p = 0;
    for (const part of locals.concat(centrals)) {
      out.set(part, p);
      p += part.length;
    }
    out.set(eocd, p);
    return out;
  }
  globalThis.SoanZip = { zip, crc32 };
})();
