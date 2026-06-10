export function calcMatches(formData, q1, q2, q3) {
  const score = Number.parseFloat(formData.score) || 0;
  const matches = { eng: 30, cs: 30, eco: 30, pharma: 30, pt: 30, arts: 30 };

  if (score >= 90) {
    matches.eng += 20; matches.cs += 18; matches.pharma += 15; matches.pt += 10; matches.eco += 8; matches.arts += 5;
  } else if (score >= 80) {
    matches.eng += 15; matches.cs += 15; matches.pharma += 12; matches.pt += 10; matches.eco += 10; matches.arts += 8;
  } else if (score >= 70) {
    matches.eng += 10; matches.cs += 10; matches.pharma += 10; matches.pt += 12; matches.eco += 12; matches.arts += 10;
  } else {
    matches.eco += 15; matches.arts += 15; matches.pt += 12; matches.pharma += 8; matches.cs += 5; matches.eng += 5;
  }

  const q1lower = (q1 || "").toLowerCase();
  if (q1lower.includes("tech") || q1lower.includes("eng") || q1lower.includes("هندسة") || q1lower.includes("تكنولوجيا")) {
    matches.eng += 20; matches.cs += 15;
  } else if (q1lower.includes("software") || q1lower.includes("comput") || q1lower.includes("برمج") || q1lower.includes("حاسب")) {
    matches.cs += 20; matches.eng += 10;
  } else if (q1lower.includes("medic") || q1lower.includes("health") || q1lower.includes("طب") || q1lower.includes("صح")) {
    matches.pt += 20; matches.pharma += 18;
  } else if (q1lower.includes("busi") || q1lower.includes("econ") || q1lower.includes("أعمال") || q1lower.includes("اقتصاد")) {
    matches.eco += 20;
  } else if (q1lower.includes("art") || q1lower.includes("design") || q1lower.includes("فن") || q1lower.includes("تصميم")) {
    matches.arts += 20; matches.eco += 5;
  } else if (q1lower.includes("law") || q1lower.includes("قانون")) {
    matches.eco += 15; matches.arts += 8;
  }

  const q2lower = (q2 || "").toLowerCase();
  if (q2lower.includes("build") || q2lower.includes("بناء") || q2lower.includes("صنع")) {
    matches.eng += 10; matches.cs += 5;
  } else if (q2lower.includes("research") || q2lower.includes("بحث") || q2lower.includes("تحليل")) {
    matches.pharma += 10; matches.cs += 8;
  } else if (q2lower.includes("help") || q2lower.includes("car") || q2lower.includes("مساعدة")) {
    matches.pt += 15; matches.pharma += 8;
  } else if (q2lower.includes("lead") || q2lower.includes("قيادة")) {
    matches.eco += 10;
  } else if (q2lower.includes("creat") || q2lower.includes("إبداع") || q2lower.includes("تصميم")) {
    matches.arts += 15;
  }

  const q3lower = (q3 || "").toLowerCase();
  if (q3lower.includes("eng") || q3lower.includes("هندسة")) {
    matches.eng += 8;
  } else if (q3lower.includes("doctor") || q3lower.includes("therap") || q3lower.includes("طبيب")) {
    matches.pt += 10; matches.pharma += 8;
  } else if (q3lower.includes("busi") || q3lower.includes("أعمال")) {
    matches.eco += 8;
  } else if (q3lower.includes("art") || q3lower.includes("فنان")) {
    matches.arts += 10;
  }

  for (const key in matches) {
    matches[key] = Math.max(30, Math.min(97, Math.round(matches[key])));
  }

  return matches;
}
