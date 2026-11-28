/* فهرس المتاحف: لإضافة بلد جديدة، أنشئ ملف بياناتها في data/museums/ وأضف سطرًا هنا فقط. */
window.MUSEUM_MANIFEST = {
  defaultMuseum: 'egypt',
  museums: [
    { id: 'egypt', name: { 'ar-EG': 'المتحف المصري', 'en': 'The Egyptian Museum', 'fr': 'Le Musée égyptien', 'es': 'El Museo Egipcio' }, file: 'data/museums/egypt.js' },
    { id: 'france', name: { 'ar-EG': 'المتحف الفرنسي', 'en': 'The French Museum', 'fr': 'Le Musée français', 'es': 'El Museo Francés' }, file: 'data/museums/france.js' },
    { id: 'india', name: { 'ar-EG': 'المتحف الهندي', 'en': 'The Indian Museum', 'fr': 'Le Musée indien', 'es': 'El Museo Indio' }, file: 'data/museums/india.js' },
    { id: 'china', name: { 'ar-EG': 'المتحف الصيني', 'en': 'The Chinese Museum', 'fr': 'Le Musée chinois', 'es': 'El Museo Chino' }, file: 'data/museums/china.js' }
  ]
};
