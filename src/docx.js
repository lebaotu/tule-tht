/* File Word thật (OOXML), phông Times New Roman, bảng ví dụ không bị xẻ giữa trang. */
(function () {
  const FONT = "Times New Roman";
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function p(text, opts) {
    const o = opts || {};
    const size = o.size || 24;
    const font = o.font || FONT;
    const bold = o.bold ? "<w:b/>" : "";
    const center = o.center ? "<w:jc w:val=\"center\"/>" : "";
    const after = o.after == null ? 80 : o.after;
    const before = o.before || 0;
    const color = o.color ? `<w:color w:val="${o.color}"/>` : "";
    const keep = o.keep ? "<w:keepNext/>" : "";
    const fonts = `<w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}" w:eastAsia="${font}"/>`;
    return `<w:p><w:pPr>${center}<w:spacing w:before="${before}" w:after="${after}" w:line="276" w:lineRule="auto"/>${keep}<w:rPr>${fonts}${bold}<w:sz w:val="${size}"/>${color}</w:rPr></w:pPr><w:r><w:rPr>${fonts}${bold}<w:sz w:val="${size}"/>${color}</w:rPr><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
  }
  function lines(text, opts) {
    return String(text || "").split("\n").map((line) => p(line.length ? line : " ", opts)).join("");
  }
  function cell(xml, width, shade) {
    const sh = shade ? `<w:shd w:val="clear" w:color="auto" w:fill="${shade}"/>` : "";
    return `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>${sh}<w:vAlign w:val="center"/></w:tcPr>${xml}</w:tc>`;
  }
  function row(cells, cantSplit) {
    const cs = cantSplit === false ? "" : "<w:cantSplit/>";
    return `<w:tr><w:trPr>${cs}<w:trHeight w:hRule="atLeast" w:val="280"/></w:trPr>${cells}</w:tr>`;
  }
  function grid(widths) {
    return `<w:tblGrid>${widths.map((w) => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>`;
  }
  function table(widths, rowsXml) {
    const total = widths.reduce((a, b) => a + b, 0);
    return `<w:tbl><w:tblPr><w:tblW w:w="${total}" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="C5D0E0"/><w:left w:val="single" w:sz="4" w:space="0" w:color="C5D0E0"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="C5D0E0"/><w:right w:val="single" w:sz="4" w:space="0" w:color="C5D0E0"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="C5D0E0"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="C5D0E0"/></w:tblBorders><w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="80" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr>${grid(widths)}${rowsXml}</w:tbl>`;
  }
  function boxed(innerXml, width) {
    const inner = `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/><w:vAlign w:val="top"/></w:tcPr>${innerXml}<w:p/></w:tc>`;
    return table([width], row(inner, true));
  }
  function build(exam, logoBytes) {
    const W = 10204;
    const ov = [700, 3320, 2000, 1100, 1484, 800, 800];
    const exW = [3000, 2400, 4604];
    const diffName = (SoanDe.fe.find((d) => d.id === exam.diff) || {}).label || exam.diff;
    const khungName = (SoanDe.pe.find((d) => d.id === exam.khung) || {}).label || exam.khung;
    const parts = [];
    parts.push(p("TRƯỜNG TIỂU HỌC HUỲNH NGỌC HUỆ", { bold: true, center: true, size: 28, after: 0, color: "1F4E9A" }));
    parts.push(p("158 Hà Huy Tập, Phường Thanh Khê, Thành phố Đà Nẵng", { center: true, size: 20, after: 120, color: "526074" }));
    parts.push(p(exam.org, { bold: true, center: true, size: 28, after: 40 }));
    parts.push(p(exam.headline, { bold: true, center: true, size: 32, after: 40, color: "1F4E9A" }));
    parts.push(p(`Thời gian: ${exam.minutes} phút (không kể thời gian giao đề) · Mã đề ${exam.id}`, { center: true, size: 22, after: 40 }));
    parts.push(p(`Mức ${diffName} · ${khungName} · Mỗi test tối đa 2 giây`, { center: true, size: 22, after: 80 }));
    parts.push(p("Tài liệu luyện tập — số liệu soạn mới, không phải đề thi chính thức.", { center: true, size: 20, after: 160, color: "8A5A00" }));
    parts.push(p("TỔNG QUAN", { bold: true, size: 26, before: 80, after: 80 }));
    const head = row(
      ["Bài", "Tên bài", "Dạng", "Mức", "Tệp kết quả", "Thời gian", "Điểm"].map((t, i) => cell(p(t, { bold: true, size: 20, after: 0, center: true }), ov[i], "E7F0FF")).join(""),
      true
    );
    const body = exam.problems.map((prob) => row(
      [
        cell(p(String(prob.index), { size: 21, after: 0, center: true }), ov[0]),
        cell(p(prob.title, { size: 21, after: 0 }), ov[1]),
        cell(p(prob.catLabel || "", { size: 20, after: 0 }), ov[2]),
        cell(p(prob.levelLabel || "", { size: 20, after: 0, center: true }), ov[3]),
        cell(p(`${prob.fileStem}.py`, { size: 21, after: 0 }), ov[4]),
        cell(p("2 giây", { size: 21, after: 0, center: true }), ov[5]),
        cell(p(`${SoanDe.T(prob.points)} điểm`, { size: 21, after: 0, center: true }), ov[6])
      ].join(""),
      true
    )).join("");
    parts.push(table(ov, head + body));
    parts.push(p("Học sinh nộp tệp .py. Python đọc bằng input() và in bằng print().", { size: 20, before: 120, after: 80 }));
    parts.push(p("Họ và tên: .....................................    SBD: ..........    Phòng: ..........", { size: 22, before: 80, after: 200 }));

    exam.problems.forEach((prob) => {
      parts.push(p(`Bài ${prob.index}. ${prob.title} (${prob.fileStem}.PY) — ${SoanDe.T(prob.points)} điểm`, { bold: true, size: 28, before: 200, after: 80, color: "1F4E9A" }));
      parts.push(p(`${prob.levelLabel || ""} · ${prob.catLabel || ""} · mỗi test tối đa 2 giây.`, { size: 20, after: 80, color: "526074" }));
      const paras = Array.isArray(prob.story) ? prob.story : [String(prob.story || "")];
      paras.forEach((para) => parts.push(p(para, { size: 24, after: 80 })));
      if (prob.yeuCau) {
        parts.push(p("Yêu cầu", { bold: true, size: 24, before: 80, after: 40 }));
        parts.push(p(prob.yeuCau, { size: 24, after: 80 }));
      }
      parts.push(p("Dữ liệu vào", { bold: true, size: 24, before: 80, after: 40 }));
      parts.push(p(prob.inputSpec, { size: 24, after: 80 }));
      parts.push(p("Kết quả", { bold: true, size: 24, before: 40, after: 40 }));
      parts.push(p(prob.outputSpec, { size: 24, after: 80 }));
      parts.push(p("Ví dụ", { bold: true, size: 24, before: 80, after: 60 }));
      (prob.samples || []).forEach((ex, idx) => {
        const innerHead = row(
          ["Dữ liệu vào", "Kết quả", "Giải thích"].map((t, i) => cell(p(t, { bold: true, size: 20, after: 0, center: true }), exW[i], "FFF4D2")).join(""),
          true
        );
        const innerBody = row(
          [
            cell(lines(SoanDe.C(ex.input), { size: 20, after: 0 }), exW[0]),
            cell(lines(SoanDe.C(ex.output), { size: 20, after: 0 }), exW[1]),
            cell(lines(ex.explain || "", { size: 20, after: 0 }), exW[2])
          ].join(""),
          true
        );
        const inner = table(exW, innerHead + innerBody);
        parts.push(p(prob.samples.length > 1 ? `Ví dụ ${idx + 1}` : " ", { size: 20, after: 40, keep: true }));
        parts.push(boxed(inner, W));
        parts.push(p(" ", { size: 16, after: 60 }));
      });
      parts.push(p("Giới hạn", { bold: true, size: 24, before: 80, after: 40 }));
      (prob.constraints || []).forEach((c) => parts.push(p(c, { size: 22, after: 40 })));
      (prob.subtasks || []).forEach((st) => {
        parts.push(p(`${st.label} (${st.percent}% số điểm): ${st.note}`, { size: 22, after: 40 }));
      });
    });
    parts.push(p("— Hết —", { center: true, bold: true, size: 24, before: 240, after: 40 }));
    parts.push(p("Tác giả: Lê Bảo Tú · Giáo viên Tin học · Trường Tiểu học Huỳnh Ngọc Huệ", { center: true, size: 20, color: "526074" }));
    parts.push(`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`);
    parts.push(p("PHẦN ĐÁP ÁN CHO GIÁO VIÊN", { bold: true, center: true, size: 32, before: 80, after: 80, color: "1F4E9A" }));
    parts.push(p("Phần này không phát cho học sinh trong giờ làm bài. Chỉ chấm tệp Python.", { center: true, size: 22, after: 160 }));
    exam.problems.forEach((prob) => {
      parts.push(p(`Bài ${prob.index}. ${prob.title}`, { bold: true, size: 28, before: 200, after: 60, color: "1F4E9A" }));
      parts.push(p(prob.idea || "", { size: 22, after: 80 }));
      parts.push(p("Đáp án Python", { bold: true, size: 24, before: 40, after: 40 }));
      parts.push(lines((prob.dapAn && prob.dapAn.python) || prob.python || "", { font: "Courier New", size: 20, after: 0 }));
    });

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>${parts.join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="851" w:right="851" w:bottom="851" w:left="851" w:header="340" w:footer="340" w:gutter="0"/></w:sectPr></w:body></w:document>`;

    const rels = `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`;
    const pngDefault = "";
    const overrides = `<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>`;
    const now = new Date().toISOString();
    const files = [
      { name: "[Content_Types].xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${pngDefault}${overrides}</Types>` },
      { name: "_rels/.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>` },
      { name: "docProps/core.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>Đề Tin học trẻ bảng A1 ${esc(exam.id)}</dc:title><dc:creator>Lê Bảo Tú</dc:creator><cp:lastModifiedBy>Lê Bảo Tú</cp:lastModifiedBy></cp:coreProperties>` },
      { name: "docProps/app.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Soạn đề Tin học trẻ A1</Application></Properties>` },
      { name: "word/_rels/document.xml.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels}</Relationships>` },
      { name: "word/styles.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${FONT}" w:hAnsi="${FONT}" w:cs="${FONT}" w:eastAsia="${FONT}"/><w:sz w:val="24"/><w:lang w:val="vi-VN"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:rFonts w:ascii="${FONT}" w:hAnsi="${FONT}" w:cs="${FONT}" w:eastAsia="${FONT}"/></w:rPr></w:style></w:styles>` },
      { name: "word/document.xml", data: documentXml }
    ];
    return SoanZip.zip(files, new Date());
  }
  globalThis.SoanDocx = { build };
})();
