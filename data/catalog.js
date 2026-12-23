window.CATALOG = [
  { g: 5, s: [{ id: "5-hik", n: ["Рассказы из истории", "Tarixdan hikoyalar"] }] },
  { g: 6, s: [{ id: "6-qad", n: ["История Древнего мира", "Qadimgi dunyo tarixi"] }] },
  { g: 7, s: [{ id: "7-uzb", n: ["История Узбекистана", "O'zbekiston tarixi"] }, { id: "7-jahon", n: ["Всемирная история", "Jahon tarixi"] }] },
  { g: 8, s: [{ id: "8-uzb", n: ["История Узбекистана", "O'zbekiston tarixi"] }, { id: "8-jahon", n: ["Всемирная история", "Jahon tarixi"] }] },
  { g: 9, s: [{ id: "9-uzb", n: ["История Узбекистана", "O'zbekiston tarixi"] }, { id: "9-jahon", n: ["Всемирная история", "Jahon tarixi"] }] },
  { g: 10, s: [{ id: "10-uzb", n: ["История Узбекистана", "O'zbekiston tarixi"] }, { id: "10-jahon", n: ["Всемирная история", "Jahon tarixi"] }] },
  { g: 11, s: [{ id: "11-uzb", n: ["История Узбекистана", "O'zbekiston tarixi"] }, { id: "11-jahon", n: ["Всемирная история", "Jahon tarixi"] }] }
];
window.COURSES = {
  "7-uzb": { grade: 7, subject: ["История Узбекистана", "O'zbekiston tarixi"], classSize: 25, topics: [] },
  "6-qad": { grade: 6, subject: ["История Древнего мира", "Qadimgi dunyo tarixi"], classSize: 25, topics: [] },
  "8-uzb": { grade: 8, subject: ["История Узбекистана", "O'zbekiston tarixi"], classSize: 25, topics: [] },
  "9-uzb": { grade: 9, subject: ["История Узбекистана", "O'zbekiston tarixi"], classSize: 25, topics: [] },
  "7-jahon": { grade: 7, subject: ["Всемирная история", "Jahon tarixi"], classSize: 25, topics: [] },
  "8-jahon": { grade: 8, subject: ["Всемирная история", "Jahon tarixi"], classSize: 25, topics: [] },
  "9-jahon": { grade: 9, subject: ["Всемирная история", "Jahon tarixi"], classSize: 25, topics: [] },
  "10-uzb": { grade: 10, subject: ["История Узбекистана", "O'zbekiston tarixi"], classSize: 25, topics: [] },
  "11-uzb": { grade: 11, subject: ["История Узбекистана", "O'zbekiston tarixi"], classSize: 25, topics: [] },
  "10-jahon": { grade: 10, subject: ["Всемирная история", "Jahon tarixi"], classSize: 25, topics: [] },
  "11-jahon": { grade: 11, subject: ["Всемирная история", "Jahon tarixi"], classSize: 25, topics: [] },
  "5-hik": { grade: 5, subject: ["Рассказы из истории", "Tarixdan hikoyalar"], classSize: 25, topics: [] }
};
// Darslikdan qo'shimcha slaydlar va savollarni mavjud darsga qo'shish: ins = [[o'rin, [slaydlar]], ...]
window.AUG = (cid, id, o) => {
  const t = (COURSES[cid] || { topics: [] }).topics.find(x => x.id === id);
  if (!t) return;
  (o.ins || []).slice().sort((a, b) => (b[0] === "end" ? 1e9 : b[0]) - (a[0] === "end" ? 1e9 : a[0]))
    .forEach(([pos, arr]) => t.slides.splice(pos === "end" ? t.slides.length : pos, 0, ...arr));
  for (const k of ["qa", "quiz", "cards", "match", "order", "recap"]) if (o[k]) t[k] = k === "order" ? o[k] : (t[k] || []).concat(o[k]);
  if (o.orderTitle) t.orderTitle = o.orderTitle;
  if (o.homework) t.homework = o.homework;
};
