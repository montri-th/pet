/**
 * CityMETER · Pet — what belongs to this dataset. Everything else in js/ is the code of the demo kind
 * (“branded shops”, docs/new-demo/STARTER.md of the demo hub) and reads its words from here.
 */

/** Identity. `key` is the dataset's name in the address (`d=`), a proposal until the dataset registry declares it. */
export const DATASET = Object.freeze({
  key: "pet",
  nameEn: "Pet",
  nameTh: "สินค้าและบริการสำหรับสัตว์เลี้ยง",
  nounTh: "ร้านและบริการสัตว์เลี้ยง",
  nounEn: "pet stores and services",
  footName: "Pet Thailand",
  sourceTh: 'ชีตวิจัย CityMETER',
  sourceEn: 'CityMETER research register',
  repository: 'https://github.com/montri-th/pet',
});

/** The name the page uses to remember the reader's theme for this demo (index.html data-theme-key). */
export const THEME_KEY = "citymeter-pet-theme";

/**
 * Groups of the page, in the order of the categorical series (series.01–.06): built by scripts/build-data.py from the
 * research master's own values (scripts/dataset.json `segments`). Thai is the source text (English: js/lang-en.js).
 */
export const SEGMENTS = Object.freeze({
  retail: "ร้านอาหารและอุปกรณ์สัตว์เลี้ยง",
  vet: "โรงพยาบาลและคลินิกสัตว์",
  care: "อาบน้ำตัดขน ฝากเลี้ยง และฝึก",
  places: "สวนและพื้นที่ที่รับสัตว์เลี้ยง",
  other: "รายการอื่นในทะเบียน",
});

/** Short Thai labels for dense surfaces (matrix columns, chips). */
export const SEGMENT_SHORT = Object.freeze({
  retail: "ร้านสินค้า",
  vet: "โรงพยาบาลสัตว์",
  care: "อาบน้ำ ฝากเลี้ยง",
  places: "พื้นที่รับสัตว์",
  other: "อื่น ๆ",
  __unclassified__: 'ยังไม่จัดกลุ่ม',
});

/** The area context the overview reads from CityMETER · Administrative Area (js/trend-view.js). */
export const CONTEXT = Object.freeze({"kind": "pack", "measure": "population", "th": "คนในทะเบียน", "en": "Registered population", "sourceTh": "ทะเบียนราษฎร (CityMETER production)", "sourceEn": "civil register (CityMETER production)", "unitTh": "คน", "grainTh": "รายเดือน", "path": "../administrativearea/data/trend/population-pack/<CODE>.json"});
