/* فهرس المتاحف: لإضافة بلد جديدة، أنشئ ملف بياناتها في data/museums/ وأضف سطرًا هنا فقط. */
window.MUSEUM_MANIFEST = {
  defaultMuseum: 'egypt',
  museums: [
    { id: 'egypt', name: { 'ar-EG': 'المتحف المصري', 'en': 'The Egyptian Museum' }, file: 'data/museums/egypt.js' },
    { id: 'france', name: { 'ar-EG': 'المتحف الفرنسي', 'en': 'The French Museum' }, file: 'data/museums/france.js' }
  ]
};
