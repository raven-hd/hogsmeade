// Коллекция леденцов сезона 2026–2027. Пути считаются от этого файла.
(() => {
  const base = new URL('.', document.currentScript.src);
  const templates = [
  {
    "id": "0518",
    "name": "Овечка",
    "desc": "Фигурная",
    "count": 27,
    "stick": 27,
    "region": "templates/0518/region.png",
    "line": "templates/0518/line.png",
    "shape": "templates/0518/shape.png",
    "thumb": "templates/0518/thumb.png",
    "trayThumb": "templates/0518/tray-thumb.png"
  },
  {
    "id": "0511",
    "name": "Козочка",
    "desc": "Фигурная",
    "count": 30,
    "stick": 30,
    "region": "templates/0511/region.png",
    "line": "templates/0511/line.png",
    "shape": "templates/0511/shape.png",
    "thumb": "templates/0511/thumb.png",
    "trayThumb": "templates/0511/tray-thumb.png"
  },
  {
    "id": "0512",
    "name": "Облачко",
    "desc": "Круглая · овечка",
    "count": 8,
    "stick": 8,
    "region": "templates/0512/region.png",
    "line": "templates/0512/line.png",
    "shape": "templates/0512/shape.png",
    "thumb": "templates/0512/thumb.png",
    "trayThumb": "templates/0512/tray-thumb.png"
  },
  {
    "id": "0507",
    "name": "Рожки",
    "desc": "Круглая · козочка",
    "count": 10,
    "stick": 10,
    "region": "templates/0507/region.png",
    "line": "templates/0507/line.png",
    "shape": "templates/0507/shape.png",
    "thumb": "templates/0507/thumb.png",
    "trayThumb": "templates/0507/tray-thumb.png"
  },
  {
    "id": "0513",
    "name": "Овечка с бантом",
    "desc": "Круглая",
    "count": 18,
    "stick": 18,
    "region": "templates/0513/region.png",
    "line": "templates/0513/line.png",
    "shape": "templates/0513/shape.png",
    "thumb": "templates/0513/thumb.png",
    "trayThumb": "templates/0513/tray-thumb.png"
  },
  {
    "id": "0514",
    "name": "Козочка с бантом",
    "desc": "Круглая",
    "count": 20,
    "stick": 20,
    "region": "templates/0514/region.png",
    "line": "templates/0514/line.png",
    "shape": "templates/0514/shape.png",
    "thumb": "templates/0514/thumb.png",
    "trayThumb": "templates/0514/tray-thumb.png"
  },
  {
    "id": "0504",
    "name": "Козлик",
    "desc": "Фигурная",
    "count": 26,
    "stick": 22,
    "region": "templates/0504/region.png",
    "line": "templates/0504/line.png",
    "shape": "templates/0504/shape.png",
    "thumb": "templates/0504/thumb.png",
    "trayThumb": "templates/0504/tray-thumb.png"
  },
  {
    "id": "0505",
    "name": "Барашек",
    "desc": "Фигурная",
    "count": 31,
    "stick": 27,
    "region": "templates/0505/region.png",
    "line": "templates/0505/line.png",
    "shape": "templates/0505/shape.png",
    "thumb": "templates/0505/thumb.png",
    "trayThumb": "templates/0505/tray-thumb.png"
  },
  {
    "id": "0516",
    "name": "Овечка в профиль",
    "desc": "Фигурная",
    "count": 28,
    "stick": 23,
    "region": "templates/0516/region.png",
    "line": "templates/0516/line.png",
    "shape": "templates/0516/shape.png",
    "thumb": "templates/0516/thumb.png",
    "trayThumb": "templates/0516/tray-thumb.png"
  },
  {
    "id": "new30_1_r2",
    "name": "Малышка",
    "desc": "Фигурная",
    "count": 14,
    "stick": 14,
    "region": "templates/new30_1_r2/region.png",
    "line": "templates/new30_1_r2/line.png",
    "shape": "templates/new30_1_r2/shape.png",
    "thumb": "templates/new30_1_r2/thumb.png",
    "trayThumb": "templates/new30_1_r2/tray-thumb.png"
  },
  {
    "id": "new30_2_r2",
    "name": "Прыгунок",
    "desc": "Фигурная",
    "count": 18,
    "stick": 17,
    "region": "templates/new30_2_r2/region.png",
    "line": "templates/new30_2_r2/line.png",
    "shape": "templates/new30_2_r2/shape.png",
    "thumb": "templates/new30_2_r2/thumb.png",
    "trayThumb": "templates/new30_2_r2/tray-thumb.png"
  },
  {
    "id": "new30_3_r2",
    "name": "Кудряш",
    "desc": "Фигурная",
    "count": 24,
    "stick": 19,
    "region": "templates/new30_3_r2/region.png",
    "line": "templates/new30_3_r2/line.png",
    "shape": "templates/new30_3_r2/shape.png",
    "thumb": "templates/new30_3_r2/thumb.png",
    "trayThumb": "templates/new30_3_r2/tray-thumb.png"
  },
  {
    "id": "new30_4_r2",
    "name": "Козлик в шарфике",
    "desc": "Фигурная",
    "count": 25,
    "stick": 21,
    "region": "templates/new30_4_r2/region.png",
    "line": "templates/new30_4_r2/line.png",
    "shape": "templates/new30_4_r2/shape.png",
    "thumb": "templates/new30_4_r2/thumb.png",
    "trayThumb": "templates/new30_4_r2/tray-thumb.png"
  },
  {
    "id": "new30_5_r2",
    "name": "Соня",
    "desc": "Фигурная",
    "count": 10,
    "stick": 10,
    "region": "templates/new30_5_r2/region.png",
    "line": "templates/new30_5_r2/line.png",
    "shape": "templates/new30_5_r2/shape.png",
    "thumb": "templates/new30_5_r2/thumb.png",
    "trayThumb": "templates/new30_5_r2/tray-thumb.png"
  },
  {
    "id": "new30_6_r2",
    "name": "Овечка в колпачке",
    "desc": "Фигурная",
    "count": 19,
    "stick": 15,
    "region": "templates/new30_6_r2/region.png",
    "line": "templates/new30_6_r2/line.png",
    "shape": "templates/new30_6_r2/shape.png",
    "thumb": "templates/new30_6_r2/thumb.png",
    "trayThumb": "templates/new30_6_r2/tray-thumb.png"
  },
  {
    "id": "new31_1_r2",
    "name": "Улыбашка",
    "desc": "Фигурная",
    "count": 16,
    "stick": 16,
    "region": "templates/new31_1_r2/region.png",
    "line": "templates/new31_1_r2/line.png",
    "shape": "templates/new31_1_r2/shape.png",
    "thumb": "templates/new31_1_r2/thumb.png",
    "trayThumb": "templates/new31_1_r2/tray-thumb.png"
  },
  {
    "id": "new31_2_r2",
    "name": "Козлик на ветру",
    "desc": "Фигурная",
    "count": 19,
    "stick": 17,
    "region": "templates/new31_2_r2/region.png",
    "line": "templates/new31_2_r2/line.png",
    "shape": "templates/new31_2_r2/shape.png",
    "thumb": "templates/new31_2_r2/thumb.png",
    "trayThumb": "templates/new31_2_r2/tray-thumb.png"
  },
  {
    "id": "new31_3_r2",
    "name": "Звездочка",
    "desc": "Фигурная",
    "count": 11,
    "stick": 11,
    "region": "templates/new31_3_r2/region.png",
    "line": "templates/new31_3_r2/line.png",
    "shape": "templates/new31_3_r2/shape.png",
    "thumb": "templates/new31_3_r2/thumb.png",
    "trayThumb": "templates/new31_3_r2/tray-thumb.png"
  },
  {
    "id": "new31_4_r2",
    "name": "Фонарик",
    "desc": "Фигурная",
    "count": 24,
    "stick": 24,
    "region": "templates/new31_4_r2/region.png",
    "line": "templates/new31_4_r2/line.png",
    "shape": "templates/new31_4_r2/shape.png",
    "thumb": "templates/new31_4_r2/thumb.png",
    "trayThumb": "templates/new31_4_r2/tray-thumb.png"
  },
  {
    "id": "new31_5_r2",
    "name": "Козлик с падубом",
    "desc": "Фигурная",
    "count": 24,
    "stick": 20,
    "region": "templates/new31_5_r2/region.png",
    "line": "templates/new31_5_r2/line.png",
    "shape": "templates/new31_5_r2/shape.png",
    "thumb": "templates/new31_5_r2/thumb.png",
    "trayThumb": "templates/new31_5_r2/tray-thumb.png"
  },
  {
    "id": "new31_6_r2",
    "name": "Рождественский венок",
    "desc": "Фигурная",
    "count": 49,
    "stick": 49,
    "region": "templates/new31_6_r2/region.png",
    "line": "templates/new31_6_r2/line.png",
    "shape": "templates/new31_6_r2/shape.png",
    "thumb": "templates/new31_6_r2/thumb.png",
    "trayThumb": "templates/new31_6_r2/tray-thumb.png"
  },
  {
    "id": "new31_7_r2",
    "name": "Подарочек",
    "desc": "Фигурная",
    "count": 20,
    "stick": 20,
    "region": "templates/new31_7_r2/region.png",
    "line": "templates/new31_7_r2/line.png",
    "shape": "templates/new31_7_r2/shape.png",
    "thumb": "templates/new31_7_r2/thumb.png",
    "trayThumb": "templates/new31_7_r2/tray-thumb.png"
  },
  {
    "id": "new31_8_r2",
    "name": "Зимняя овечка",
    "desc": "Фигурная",
    "count": 19,
    "stick": 15,
    "region": "templates/new31_8_r2/region.png",
    "line": "templates/new31_8_r2/line.png",
    "shape": "templates/new31_8_r2/shape.png",
    "thumb": "templates/new31_8_r2/thumb.png",
    "trayThumb": "templates/new31_8_r2/tray-thumb.png"
  }
];
  for (const item of templates) {
    for (const field of ['region','line','shape','thumb','trayThumb']) {
      item[field] = new URL(item[field], base).href;
    }
  }
  window.CANDY_COLLECTION = {season:'2026-2027', templates};
})();
