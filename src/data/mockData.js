// قاعدة البيانات الوهمية الكبيرة للمنصة الصحية الذكية

// أسماء عربية للمرضى
const arabicNames = [
  'محمد أحمد السعيد', 'فاطمة علي الزهراني', 'عبدالله محمد القحطاني', 'نورا سعد العتيبي',
  'خالد فهد الدوسري', 'مريم عبدالرحمن الشهري', 'سعد محمد الغامدي', 'هند علي المالكي',
  'عمر يوسف الحربي', 'سارة أحمد العمري', 'فهد عبدالعزيز آل سعود', 'ريم محمد الراشد',
  'طارق سليمان البلوي', 'أمل فيصل القرني', 'ناصر عبدالله الشمري', 'لينا محمد الجهني',
  'راشد علي الثقفي', 'دانة سعود الخالدي', 'بدر محمد العنزي', 'شهد عبدالرحمن الفيصل'
];

const cities = [
  'الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام', 'الخبر', 'تبوك', 'بريدة',
  'خميس مشيط', 'حائل', 'الجبيل', 'الطائف', 'ينبع', 'الأحساء', 'القطيف', 'عرعر',
  'سكاكا', 'جيزان', 'نجران', 'الباحة'
];

const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const chronicConditions = [
  'السكري النوع الثاني', 'ارتفاع ضغط الدم', 'أمراض القلب', 'الربو', 'التهاب المفاصل',
  'هشاشة العظام', 'الكوليسترول المرتفع', 'الغدة الدرقية', 'الصداع النصفي', 'القولون العصبي'
];

const medications = [
  { name: 'متفورمين', dose: '500mg', schedule: 'مرتين يومياً' },
  { name: 'أملوديبين', dose: '5mg', schedule: 'مرة يومياً' },
  { name: 'أتورفاستاتين', dose: '20mg', schedule: 'مساءً' },
  { name: 'أوميبرازول', dose: '20mg', schedule: 'صباحاً على معدة فارغة' },
  { name: 'سالبوتامول', dose: '100mcg', schedule: 'عند الحاجة' },
  { name: 'إيبوبروفين', dose: '400mg', schedule: 'عند الألم' },
  { name: 'فيتامين د', dose: '1000 وحدة', schedule: 'يومياً' },
  { name: 'أسبرين', dose: '75mg', schedule: 'يومياً' }
];

const storeItems = [
  { title: 'جهاز قياس السكر المنزلي', price: 150, category: 'أجهزة طبية', stock: 25 },
  { title: 'ميزان ذكي للوزن', price: 200, category: 'أجهزة طبية', stock: 15 },
  { title: 'وسادة طبية للرقبة', price: 80, category: 'مستلزمات طبية', stock: 30 },
  { title: 'كتاب التغذية الصحية', price: 50, category: 'كتب', stock: 40 },
  { title: 'مكمل فيتامين سي', price: 60, category: 'مكملات غذائية', stock: 50 },
  { title: 'حزام دعم الظهر', price: 120, category: 'مستلزمات طبية', stock: 20 },
  { title: 'جهاز قياس الضغط الرقمي', price: 300, category: 'أجهزة طبية', stock: 10 },
  { title: 'مقياس حرارة رقمي', price: 45, category: 'أجهزة طبية', stock: 35 }
];

const lectures = [
  { title: 'أساسيات التغذية الصحية', type: 'video', duration: '45 دقيقة', tags: ['تغذية', 'صحة عامة'] },
  { title: 'إدارة مرض السكري', type: 'pdf', duration: '30 دقيقة', tags: ['السكري', 'إدارة المرض'] },
  { title: 'تمارين للمحافظة على صحة القلب', type: 'video', duration: '60 دقيقة', tags: ['قلب', 'رياضة'] },
  { title: 'الصحة النفسية والتوتر', type: 'video', duration: '40 دقيقة', tags: ['صحة نفسية', 'توتر'] },
  { title: 'أهمية النوم الصحي', type: 'pdf', duration: '25 دقيقة', tags: ['نوم', 'راحة'] },
  { title: 'الوقاية من أمراض الشتاء', type: 'video', duration: '35 دقيقة', tags: ['وقاية', 'مناعة'] }
];

// دالة توليد قراءة طبية عشوائية واقعية
function generateReading(patientId, timestamp) {
  const baseHR = 60 + Math.random() * 40; // 60-100
  const baseBP_sys = 110 + Math.random() * 30; // 110-140
  const baseBP_dia = 70 + Math.random() * 20; // 70-90
  const baseSpO2 = 95 + Math.random() * 5; // 95-100
  const baseTemp = 36.1 + Math.random() * 1.4; // 36.1-37.5
  const baseRespRate = 12 + Math.random() * 8; // 12-20
  const steps = Math.floor(Math.random() * 15000);
  const sleepMinutes = 300 + Math.floor(Math.random() * 240); // 5-9 hours

  return {
    id: `reading_${patientId}_${timestamp}`,
    patient_id: patientId,
    timestamp: new Date(timestamp).toISOString(),
    hr: Math.round(baseHR),
    spo2: Math.round(baseSpO2 * 10) / 10,
    bp_systolic: Math.round(baseBP_sys),
    bp_diastolic: Math.round(baseBP_dia),
    temp: Math.round(baseTemp * 10) / 10,
    resp_rate: Math.round(baseRespRate),
    steps: steps,
    sleep_minutes: sleepMinutes
  };
}

// دالة توليد مريض وهمي
function generatePatient(index) {
  const id = `patient_${String(index).padStart(3, '0')}`;
  const name = arabicNames[index % arabicNames.length] + ` ${index}`;
  const age = 20 + Math.floor(Math.random() * 60);
  const gender = Math.random() > 0.5 ? 'ذكر' : 'أنثى';
  const bloodType = bloodTypes[Math.floor(Math.random() * bloodTypes.length)];
  const city = cities[Math.floor(Math.random() * cities.length)];
  const conditions = [];
  
  // إضافة أمراض مزمنة عشوائية
  if (Math.random() > 0.7) {
    const numConditions = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < numConditions; i++) {
      const condition = chronicConditions[Math.floor(Math.random() * chronicConditions.length)];
      if (!conditions.includes(condition)) {
        conditions.push(condition);
      }
    }
  }

  const points = Math.floor(Math.random() * 2000);
  
  return {
    id,
    name,
    email: `${id}@example.com`,
    role: 'patient',
    age,
    gender,
    blood_type: bloodType,
    city,
    chronic_conditions: conditions,
    points,
    primary_doctor_id: `doctor_${Math.floor(Math.random() * 50).toString().padStart(3, '0')}`,
    created_at: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString()
  };
}

// دالة توليد طبيب وهمي
function generateDoctor(index) {
  const specialties = [
    'طب عام', 'طب باطني', 'طب قلب', 'طب أطفال', 'طب نساء وولادة',
    'طب عيون', 'طب أسنان', 'طب جلدية', 'طب نفسي', 'طب عظام'
  ];
  
  const id = `doctor_${String(index).padStart(3, '0')}`;
  const name = `د. ${arabicNames[index % arabicNames.length]}`;
  const specialty = specialties[Math.floor(Math.random() * specialties.length)];
  
  return {
    id,
    name,
    email: `${id}@hospital.com`,
    role: 'doctor',
    specialty,
    license_no: `LIC${10000 + index}`,
    clinic_info: {
      name: `عيادة ${specialty}`,
      address: cities[Math.floor(Math.random() * cities.length)],
      phone: `+966 50 ${Math.floor(Math.random() * 9000000) + 1000000}`
    }
  };
}

// دالة توليد حدث طبي
function generateEvent(patientId, timestamp) {
  const eventTypes = [
    { type: 'alert', text: 'ارتفاع في معدل ضربات القلب' },
    { type: 'alert', text: 'انخفاض في مستوى الأكسجين' },
    { type: 'alert', text: 'ارتفاع في ضغط الدم' },
    { type: 'sos', text: 'طلب مساعدة طارئة' },
    { type: 'fall', text: 'اكتشاف سقوط محتمل' },
    { type: 'medication', text: 'تذكير بموعد الدواء' },
    { type: 'achievement', text: 'تحقيق هدف المشي اليومي' }
  ];
  
  const event = eventTypes[Math.floor(Math.random() * eventTypes.length)];
  
  return {
    id: `event_${patientId}_${timestamp}`,
    patient_id: patientId,
    timestamp: new Date(timestamp).toISOString(),
    type: event.type,
    text: event.text,
    source: Math.random() > 0.5 ? 'watch' : 'platform',
    severity: event.type === 'sos' ? 'high' : event.type === 'alert' ? 'medium' : 'low'
  };
}

// دالة توليد قاعدة البيانات الكاملة
export function generateMockData() {
  console.log('بدء توليد قاعدة البيانات الوهمية الكبيرة...');
  
  const data = {
    patients: [],
    doctors: [],
    readings: [],
    medications: [],
    events: [],
    store_items: storeItems,
    lectures: lectures,
    analytics: {
      total_patients: 0,
      total_readings: 0,
      alerts_last_24h: 0,
      high_risk_patients: 0
    }
  };

  // توليد 5000 مريض
  console.log('توليد المرضى...');
  for (let i = 1; i <= 5000; i++) {
    data.patients.push(generatePatient(i));
  }

  // توليد 200 طبيب
  console.log('توليد الأطباء...');
  for (let i = 1; i <= 200; i++) {
    data.doctors.push(generateDoctor(i));
  }

  // توليد القراءات والأحداث لكل مريض
  console.log('توليد القراءات والأحداث...');
  data.patients.forEach((patient, patientIndex) => {
    // توليد أدوية المريض
    const numMeds = 1 + Math.floor(Math.random() * 4);
    for (let i = 0; i < numMeds; i++) {
      const med = medications[Math.floor(Math.random() * medications.length)];
      data.medications.push({
        id: `med_${patient.id}_${i}`,
        patient_id: patient.id,
        name: med.name,
        dose: med.dose,
        schedule: med.schedule,
        active: Math.random() > 0.2,
        next_at: new Date(Date.now() + Math.random() * 24 * 60 * 60 * 1000).toISOString()
      });
    }

    // توليد قراءات للأيام الماضية (100 قراءة لكل مريض)
    const numReadings = 50 + Math.floor(Math.random() * 100);
    for (let i = 0; i < numReadings; i++) {
      const daysAgo = Math.floor(Math.random() * 30);
      const hoursAgo = Math.floor(Math.random() * 24);
      const timestamp = Date.now() - (daysAgo * 24 * 60 * 60 * 1000) - (hoursAgo * 60 * 60 * 1000);
      
      data.readings.push(generateReading(patient.id, timestamp));
      
      // توليد أحداث عشوائية
      if (Math.random() > 0.8) {
        data.events.push(generateEvent(patient.id, timestamp));
      }
    }

    // تحديث التقدم
    if (patientIndex % 1000 === 0) {
      console.log(`تم توليد بيانات ${patientIndex} مريض...`);
    }
  });

  // حساب الإحصائيات
  data.analytics.total_patients = data.patients.length;
  data.analytics.total_readings = data.readings.length;
  data.analytics.alerts_last_24h = data.events.filter(
    event => event.type === 'alert' && 
    new Date(event.timestamp) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  ).length;
  data.analytics.high_risk_patients = data.patients.filter(
    patient => patient.chronic_conditions.length > 1
  ).length;

  console.log('تم إنتهاء توليد قاعدة البيانات:');
  console.log(`- المرضى: ${data.patients.length}`);
  console.log(`- الأطباء: ${data.doctors.length}`);
  console.log(`- القراءات: ${data.readings.length}`);
  console.log(`- الأدوية: ${data.medications.length}`);
  console.log(`- الأحداث: ${data.events.length}`);
  console.log(`- منتجات المتجر: ${data.store_items.length}`);
  console.log(`- المحاضرات: ${data.lectures.length}`);

  return data;
}

