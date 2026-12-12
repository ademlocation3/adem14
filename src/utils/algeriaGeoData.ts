export interface WilayaGeoPoint {
  code: string;
  name: string;
  lat: number;
  lon: number;
  biomeAr: string;
}

/**
 * Simplified georeferenced boundary polygon of Algeria [lon, lat]
 * covering the Mediterranean coastline, eastern border (Tunisia/Libya),
 * southern border (Niger/Mali), and western border (Mauritania/Morocco).
 */
export const ALGERIA_BORDER_POLYGON: Array<[number, number]> = [
  [-2.21, 35.09], // Marsa Ben M'hidi (NW coast)
  [-1.82, 35.12], // Ghazaouet
  [-1.24, 35.33], // Beni Saf
  [-0.65, 35.72], // Oran
  [-0.25, 35.85], // Arzew
  [0.08, 35.93], // Mostaganem
  [0.72, 36.24], // Dahra coast
  [1.31, 36.51], // Tenes
  [2.18, 36.60], // Cherchell
  [2.45, 36.61], // Tipaza
  [3.06, 36.78], // Algiers Bay
  [3.58, 36.79], // Boumerdes
  [4.12, 36.91], // Dellys / Tigzirt
  [4.65, 36.90], // Azeffoun
  [5.08, 36.75], // Bejaia
  [5.76, 36.82], // Jijel
  [6.55, 37.02], // Collo
  [6.90, 36.88], // Skikda
  [7.40, 37.08], // Cap de Garde
  [7.76, 36.92], // Annaba
  [8.44, 36.90], // El Kala
  [8.64, 36.94], // NE border near Tabarka
  [8.42, 36.45], // Souk Ahras border
  [8.35, 35.42], // Tebessa border
  [8.15, 34.45], // Nefta / El Oued border
  [8.42, 33.40], // Chott el Jerid / El Oued S
  [9.05, 32.10], // El Borma
  [9.55, 30.23], // Ghadames tripoint
  [9.95, 29.00], // Debdeb / Illizi N
  [9.90, 27.60], // Illizi E
  [9.45, 26.20], // Tarat
  [10.55, 24.50], // Djanet NE
  [11.98, 23.52], // Tin Alkoum (SE corner)
  [10.90, 22.80], // Salvador pass
  [9.40, 21.80], // Hoggar SE
  [7.50, 20.60], // Tin Zaouatine E
  [5.77, 19.50], // In Guezzam
  [4.25, 19.15], // Tamanrasset S
  [3.30, 18.97], // Southernmost tip
  [1.80, 19.85], // Timiaouine
  [0.95, 21.33], // Bordj Badji Mokhtar
  [-1.50, 22.80], // Tanezrouft SW
  [-4.80, 25.00], // Hank / Tindouf SE
  [-8.67, 27.28], // Tindouf SW corner
  [-8.67, 27.67], // Tindouf W
  [-6.80, 28.85], // Oued Draa E
  [-5.50, 29.60], // Foum El Hassan E
  [-3.70, 30.30], // Taghit W
  [-2.80, 31.60], // Bechar / Figuig S
  [-1.15, 32.10], // Beni Ounif
  [-1.70, 33.40], // Ain Benimathar E
  [-1.75, 34.55], // Maghnia / Oujda E
  [-2.21, 35.09], // Close loop
];

/**
 * Georeferenced centroids for all 69 Algerian wilayas (codes 01 to 69).
 */
export const ALGERIA_69_WILAYAS_GEO: WilayaGeoPoint[] = [
  { code: '01', name: 'أدرار', lat: 27.87, lon: -0.29, biomeAr: 'الصحراء الوسطى والواحات' },
  { code: '02', name: 'الشلف', lat: 36.17, lon: 1.33, biomeAr: 'الشريط التلي والظهرة' },
  { code: '03', name: 'الأغواط', lat: 33.80, lon: 2.86, biomeAr: 'الأطلس الصحراوي' },
  { code: '04', name: 'أم البواقي', lat: 35.87, lon: 7.11, biomeAr: 'الهضاب العليا الشرقية' },
  { code: '05', name: 'باتنة', lat: 35.56, lon: 6.17, biomeAr: 'جبال الأوراس' },
  { code: '06', name: 'بجاية', lat: 36.75, lon: 5.06, biomeAr: 'الساحل والقبائل الصغرى' },
  { code: '07', name: 'بسكرة', lat: 34.85, lon: 5.73, biomeAr: 'الزيبان وبوابة الصحراء' },
  { code: '08', name: 'بشار', lat: 31.62, lon: -2.22, biomeAr: 'الساورة والأطلس الغربي' },
  { code: '09', name: 'البليدة', lat: 36.47, lon: 2.83, biomeAr: 'الأطلس البليدي ومتيجة' },
  { code: '10', name: 'البويرة', lat: 36.37, lon: 3.90, biomeAr: 'سفوح جرجرة الجنوبية' },
  { code: '11', name: 'تمنراست', lat: 22.79, lon: 5.52, biomeAr: 'الهقار وأقصى الجنوب' },
  { code: '12', name: 'تبسة', lat: 35.40, lon: 8.12, biomeAr: 'الحدود الشرقية والأوراس' },
  { code: '13', name: 'تلمسان', lat: 34.88, lon: -1.31, biomeAr: 'جبال تلمسان وحفير' },
  { code: '14', name: 'تيارت', lat: 35.37, lon: 1.32, biomeAr: 'الهضاب الوسطى والونشريس' },
  { code: '15', name: 'تيزي وزو', lat: 36.71, lon: 4.05, biomeAr: 'جرجرة والقبائل الكبرى' },
  { code: '16', name: 'الجزائر العاصمة', lat: 36.75, lon: 3.04, biomeAr: 'الخليج العاصمي والساحل' },
  { code: '17', name: 'الجلفة', lat: 34.67, lon: 3.26, biomeAr: 'السهوب والأطلس الصحراوي' },
  { code: '18', name: 'جيجل', lat: 36.82, lon: 5.76, biomeAr: 'الساحل الشرقي الرطب' },
  { code: '19', name: 'سطيف', lat: 36.19, lon: 5.41, biomeAr: 'الهضاب العليا والبابور' },
  { code: '20', name: 'سعيدة', lat: 34.83, lon: 0.15, biomeAr: 'جبال الضاية والهضاب' },
  { code: '21', name: 'سكيكدة', lat: 36.88, lon: 6.91, biomeAr: 'الساحل الشرقي والقل' },
  { code: '22', name: 'سيدي بلعباس', lat: 35.19, lon: -0.63, biomeAr: 'السهول التلية الغربية' },
  { code: '23', name: 'عنابة', lat: 36.90, lon: 7.75, biomeAr: 'إيدوغ والساحل الشرقي' },
  { code: '24', name: 'قالمة', lat: 36.46, lon: 7.43, biomeAr: 'أحواض سيبوس والجبال' },
  { code: '25', name: 'قسنطينة', lat: 36.36, lon: 6.61, biomeAr: 'التل الشرقي الصخري' },
  { code: '26', name: 'المدية', lat: 36.26, lon: 2.75, biomeAr: 'التيطري والأطلس التلي' },
  { code: '27', name: 'مستغانم', lat: 35.93, lon: 0.09, biomeAr: 'الساحل الغربي والظهرة' },
  { code: '28', name: 'المسيلة', lat: 35.71, lon: 4.54, biomeAr: 'الحضنة والهضاب' },
  { code: '29', name: 'معسكر', lat: 35.40, lon: 0.14, biomeAr: 'سهول غريس وبني شقران' },
  { code: '30', name: 'ورقلة', lat: 31.95, lon: 5.32, biomeAr: 'واحات الجنوب الشرقي' },
  { code: '31', name: 'وهران', lat: 35.70, lon: -0.63, biomeAr: 'الساحل الغربي المرجاجو' },
  { code: '32', name: 'البيض', lat: 33.68, lon: 1.02, biomeAr: 'جبال القصور الغربية' },
  { code: '33', name: 'إليزي', lat: 26.51, lon: 8.48, biomeAr: 'الطاسيلي نآجر' },
  { code: '34', name: 'برج بوعريريج', lat: 36.07, lon: 4.76, biomeAr: 'سفوح البيبان والهضاب' },
  { code: '35', name: 'بومرداس', lat: 36.76, lon: 3.48, biomeAr: 'الساحل الوسطى' },
  { code: '36', name: 'الطارف', lat: 36.77, lon: 8.31, biomeAr: 'أحراش القالة والبحيرات' },
  { code: '37', name: 'تندوف', lat: 27.67, lon: -8.14, biomeAr: 'الحمادة وأقصى الغرب' },
  { code: '38', name: 'تيسمسيلت', lat: 35.61, lon: 1.81, biomeAr: 'أرز الونشريس' },
  { code: '39', name: 'الوادي', lat: 33.37, lon: 6.86, biomeAr: 'وادي سوف الشرقي' },
  { code: '40', name: 'خنشلة', lat: 35.43, lon: 7.14, biomeAr: 'جبال شيلية والأوراس' },
  { code: '41', name: 'سوق أهراس', lat: 36.29, lon: 7.95, biomeAr: 'غابات مجردة الشرقية' },
  { code: '42', name: 'تيبازة', lat: 36.59, lon: 2.45, biomeAr: 'ساحل شنوة ومتيجة' },
  { code: '43', name: 'ميلة', lat: 36.45, lon: 6.26, biomeAr: 'بني هارون وجبال البابور' },
  { code: '44', name: 'عين الدفلى', lat: 36.26, lon: 1.97, biomeAr: 'سهل الشلف وزكار' },
  { code: '45', name: 'النعامة', lat: 33.27, lon: -0.31, biomeAr: 'السهوب الغربية' },
  { code: '46', name: 'عين تموشنت', lat: 35.30, lon: -1.14, biomeAr: 'الساحل الوهراني الغربي' },
  { code: '47', name: 'غرداية', lat: 32.49, lon: 3.67, biomeAr: 'وادي ميزاب والشبكة' },
  { code: '48', name: 'غليزان', lat: 35.74, lon: 0.56, biomeAr: 'سهل مينا والونشريس' },
  { code: '49', name: 'تيميمون', lat: 29.26, lon: 0.23, biomeAr: 'قورارة والواحات' },
  { code: '50', name: 'برج باجي مختار', lat: 21.33, lon: 0.95, biomeAr: 'أقصى الجنوب الغربي' },
  { code: '51', name: 'أولاد جلال', lat: 34.43, lon: 5.06, biomeAr: 'تخوم الزيبان والحضنة' },
  { code: '52', name: 'بني عباس', lat: 30.13, lon: -2.17, biomeAr: 'وادي الساورة الأوسط' },
  { code: '53', name: 'عين صالح', lat: 27.19, lon: 2.48, biomeAr: 'تيديكلت الصحراوية' },
  { code: '54', name: 'عين قزام', lat: 19.57, lon: 5.77, biomeAr: 'الحدود الجنوبية' },
  { code: '55', name: 'تقرت', lat: 33.10, lon: 6.06, biomeAr: 'وادي ريغ والواحات' },
  { code: '56', name: 'جانت', lat: 24.55, lon: 9.48, biomeAr: 'جبال الطاسيلي الجنوبية' },
  { code: '57', name: 'المغير', lat: 33.95, lon: 5.92, biomeAr: 'شط ملغيغ' },
  { code: '58', name: 'المنيعة', lat: 30.58, lon: 2.88, biomeAr: 'العرق الغربي الكبير' },
  { code: '59', name: 'أفلو', lat: 34.11, lon: 2.10, biomeAr: 'جبل عمور بالأطلس' },
  { code: '60', name: 'بريكة', lat: 35.40, lon: 5.37, biomeAr: 'حوض الحضنة الشرقي' },
  { code: '61', name: 'القنطرة', lat: 35.22, lon: 5.71, biomeAr: 'فم الصحراء والأوراس' },
  { code: '62', name: 'بئر العاتر', lat: 34.74, lon: 8.06, biomeAr: 'السهوب الجنوبية الشرقية' },
  { code: '63', name: 'العريشة', lat: 34.22, lon: -1.26, biomeAr: 'الهضاب الغربية التلمسانية' },
  { code: '64', name: 'قصر الشلالة', lat: 35.21, lon: 2.32, biomeAr: 'تخوم التيطري والسهوب' },
  { code: '65', name: 'عين وسارة', lat: 35.45, lon: 2.90, biomeAr: 'السهوب الوسطى' },
  { code: '66', name: 'مسعد', lat: 34.16, lon: 3.50, biomeAr: 'أولاد نايل والأطلس الصحراوي' },
  { code: '67', name: 'قصر البخاري', lat: 35.89, lon: 2.75, biomeAr: 'التيطري الجنوبي' },
  { code: '68', name: 'بوسعادة', lat: 35.21, lon: 4.18, biomeAr: 'تخوم الحضنة وجبال المعاضيد' },
  { code: '69', name: 'الأبيض سيدي الشيخ', lat: 32.90, lon: 0.54, biomeAr: 'جبال القصور الشرقية' },
];

export const WILAYA_GEO_BY_NAME: Record<string, WilayaGeoPoint> = Object.fromEntries(
  ALGERIA_69_WILAYAS_GEO.map((w) => [w.name, w])
);

export function parseCoordinatesString(
  raw?: string | null
): { lat: number; lon: number } | null {
  if (!raw) return null;
  const match = raw.match(
    /(\d+(?:\.\d+)?)\s*°?\s*([NS])\s*,\s*(\d+(?:\.\d+)?)\s*°?\s*([EW])/i
  );
  if (!match) return null;
  const latVal = parseFloat(match[1]);
  const latSign = match[2].toUpperCase() === 'S' ? -1 : 1;
  const lonVal = parseFloat(match[3]);
  const lonSign = match[4].toUpperCase() === 'W' ? -1 : 1;
  if (!Number.isFinite(latVal) || !Number.isFinite(lonVal)) return null;
  return {
    lat: latVal * latSign,
    lon: lonVal * lonSign,
  };
}
