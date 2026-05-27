// ============================================================
// data.js — بيانات عملاء منصة إدارتك
// مصدر البيانات: قاعدة بيانات Notion
// https://www.notion.so/1f7eb88f4b81802fb985ef222cd9eeb0
// تاريخ التحديث: 27 مايو 2026
// ============================================================

window.DASHBOARD_DATA = {
  meta: {
    sourceUrl: "https://www.notion.so/1f7eb88f4b81802fb985ef222cd9eeb0",
    lastSync: "2026-05-27",
    totalRecords: 205
  },

  // قائمة الموظفين مع الإحصائيات المجمعة
  employees: [
    { id: 'hatim',  name: 'Hatim Azab',         email: 'hatim.azab@idaratech.sa',         active: 53, inactive: 17, revenue: 330512, remaining: 29435 },
    { id: 'njoud',  name: 'Njoud Amin',         email: 'njoud.amin@idaratech.sa',         active: 35, inactive: 3,  revenue: 182565, remaining: 9971 },
    { id: 'aamer',  name: 'Aamer Almuyidi',     email: 'amer.almuyidi@idaratech.sa',      active: 18, inactive: 0,  revenue: 107935, remaining: 7763 },
    { id: 'abdul',  name: 'Abdulrahman Baflah', email: 'abdulrahman.baflah@idaratech.sa', active: 14, inactive: 0,  revenue: 77294,  remaining: 0 },
    { id: 'marmh',  name: 'Marwa Almhmadi',     email: 'm.almehmadi@idaratech.sa',        active: 11, inactive: 0,  revenue: 72464,  remaining: 7193 },
    { id: 'markh',  name: 'Marwa Alkhamisi',    email: 'm.alkhamisi@idaratech.sa',        active: 10, inactive: 0,  revenue: 73338,  remaining: 0 },
    { id: 'sadeem', name: 'Sadeem Alhazmi',     email: 's.alhazmi@idaratech.sa',          active: 10, inactive: 1,  revenue: 106290, remaining: 32832 },
    { id: 'khalid', name: 'Khalid Al Zahrani',  email: 'k.alzahrani@idaratech.sa',        active: 9,  inactive: 1,  revenue: 41087,  remaining: 0 },
    { id: 'ammar',  name: 'Ammar Lamfon',       email: 'a.lamfon@idaratech.sa',           active: 8,  inactive: 2,  revenue: 73035,  remaining: 14086 },
    { id: 'rawab',  name: 'Rawab Abu Ouf',      email: 'r.abuouf@idaratech.sa',           active: 8,  inactive: 3,  revenue: 45420,  remaining: 7579 }
  ],

  // عميل واحد بدون مدير حساب معيّن
  unassigned: 1,

  // توزيع الباقات لكل موظف
  packagesByEmp: {
    hatim:  { 'الباقة المتكاملة': 63, 'الباقة الأساسية': 1, 'الباقة الاحترافية': 1, 'غير محدد': 5 },
    njoud:  { 'الباقة المتكاملة': 28, 'الباقة الاحترافية': 1, 'الباقة الأساسية': 3, 'غير محدد': 6 },
    aamer:  { 'الباقة المتكاملة': 12, 'الباقة الأساسية': 2, 'غير محدد': 4 },
    abdul:  { 'الباقة المتكاملة': 10, 'الباقة الاحترافية': 1, 'الباقة الأساسية': 3 },
    marmh:  { 'الباقة المتكاملة': 2, 'غير محدد': 9 },
    markh:  { 'الباقة المتكاملة': 2, 'غير محدد': 8 },
    sadeem: { 'الباقة المتكاملة': 2, 'غير محدد': 9 },
    khalid: { 'الباقة المتكاملة': 3, 'غير محدد': 7 },
    ammar:  { 'الباقة المتكاملة': 3, 'الباقة الأساسية': 1, 'غير محدد': 6 },
    rawab:  { 'الباقة المتكاملة': 3, 'غير محدد': 8 }
  },

  // توزيع أنواع الاشتراك لكل موظف
  subscriptionsByEmp: {
    hatim:  { 'اشتراك سنوي': 31, 'اشتراك مدى الحياة': 16, 'عملاء دي باور': 22, 'حساب مجاني': 1 },
    njoud:  { 'اشتراك سنوي': 17, 'اشتراك سنوي (اليوم الوطني)': 11, 'اشتراك مدى الحياة': 3, 'عملاء دي باور': 3, 'حساب مجاني': 2, 'قاري تك': 2 },
    aamer:  { 'اشتراك سنوي': 6, 'اشتراك سنوي (اليوم الوطني)': 12 },
    abdul:  { 'اشتراك سنوي': 7, 'اشتراك سنوي (اليوم الوطني)': 7 },
    marmh:  { 'اشتراك سنوي': 11 },
    markh:  { 'اشتراك سنوي': 8, 'اشتراك سنوي (اليوم الوطني)': 2 },
    sadeem: { 'اشتراك سنوي': 11 },
    khalid: { 'اشتراك سنوي': 9, 'اشتراك سنوي (اليوم الوطني)': 1 },
    ammar:  { 'اشتراك سنوي': 7, 'اشتراك سنوي (اليوم الوطني)': 3 },
    rawab:  { 'اشتراك سنوي': 11 }
  }
};
