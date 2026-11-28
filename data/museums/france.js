/* بيانات المتحف الفرنسي: أهم المعالم. بيانات فقط بلا كود. */
window.MUSEUM_DATA = {
  id: 'france',
  name: { 'ar-EG': 'المتحف الفرنسي الافتراضي', 'en': 'The Virtual French Museum' },
  theme: {
    floor: '#d8dce4', carpet: '#28356b', wall: '#6b7286', band: '#232c4a',
    panel: '#161c30', pedestal: '#2c3550', accent: '#c9a227', lapis: '#28356b', text: '#eef1f7'
  },
  halls: [
    {
      id: 'landmarks',
      name: { 'ar-EG': 'معالم باريس', 'en': 'Landmarks of Paris' },
      glyphs: ['⚜', '✦', '❖', '✧'],
      world: { w: 1200, h: 820 },
      exhibits: [
        {
          id: 'eiffel',
          name: { 'ar-EG': 'برج إيفل', 'en': 'Eiffel Tower' },
          period: { 'ar-EG': '١٨٨٩ م', 'en': '1889' },
          x: 240, side: 'top',
          img: 'assets/img/france/eiffel.jpg',
          audio: { 'ar-EG': 'assets/audio/france/ar/eiffel.ogg', 'en': 'assets/audio/france/en/eiffel.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا برج إيفل، أشهر حتة حديد في العالم. المهندس جوستاف إيفل بناني في سنتين بس، من ألف وتمانمية سبعة وتمانين لتسعة وتمانين، عشان معرض باريس العالمي. طولي تلتمية وتلاتين متر، وفي الأول ناس كتير من الباريسيين ماكانوش طايقيني وقالوا عليا وحش. النهارده ملايين بييجوا يتصوروا معايا كل سنة، وبالليل بنوّر وببرق كل ساعة.',
            'en': 'I am the Eiffel Tower, the most famous piece of iron in the world. The engineer Gustave Eiffel built me in just two years, from 1887 to 1889, for the Paris World\'s Fair. I stand three hundred and thirty meters tall, and at first many Parisians could not stand me and called me ugly. Today millions come to take their picture with me every year, and at night I light up and sparkle every hour.'
          },
          source: { label: 'Wikipedia: Eiffel Tower', url: 'https://en.wikipedia.org/wiki/Eiffel_Tower' },
          credit: { artist: 'Tristan Nitot', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Tour_eiffel_at_sunrise_from_the_trocadero.jpg' }
        },
        {
          id: 'louvre',
          name: { 'ar-EG': 'متحف اللوفر', 'en': 'The Louvre' },
          period: { 'ar-EG': 'قرن ١٢ · الهرم ١٩٨٩', 'en': '12th century · Pyramid 1989' },
          x: 600, side: 'top',
          img: 'assets/img/france/louvre.jpg',
          audio: { 'ar-EG': 'assets/audio/france/ar/louvre.ogg', 'en': 'assets/audio/france/en/louvre.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا اللوفر، أكبر متحف فني في العالم. في الأصل كنت قصر لملوك فرنسا من القرن الاتناشر، والنهارده بعرض حوالي خمسة وتلاتين ألف قطعة، منها الموناليزا وفينوس دي ميلو. الهرم الزجاج اللي في حوشي اتبنى سنة ألف وتسعمية تسعة وتمانين، وناس كتير هاجمته في الأول زي ما هاجموا برج إيفل، وبعدين بقى علامة باريس. لو وقفت قدام كل قطعة دقيقة واحدة، هتقعد جوايا شهور.',
            'en': 'I am the Louvre, the largest art museum in the world. I began as a palace of the kings of France in the twelfth century, and today I show around thirty-five thousand works, including the Mona Lisa and the Venus de Milo. The glass pyramid in my courtyard was built in 1989, and many people attacked it at first, just as they attacked the Eiffel Tower, before it became an icon of Paris. If you spent one minute in front of each piece, you would be inside me for months.'
          },
          source: { label: 'Wikipedia: Louvre', url: 'https://en.wikipedia.org/wiki/Louvre' },
          credit: { artist: 'Benh LIEU SONG', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Louvre_Museum_Wikimedia_Commons.jpg' }
        },
        {
          id: 'notredame',
          name: { 'ar-EG': 'كاتدرائية نوتردام', 'en': 'Notre-Dame de Paris' },
          period: { 'ar-EG': '١١٦٣ - ١٣٤٥ م', 'en': '1163-1345' },
          x: 960, side: 'top',
          img: 'assets/img/france/notredame.jpg',
          audio: { 'ar-EG': 'assets/audio/france/ar/notredame.ogg', 'en': 'assets/audio/france/en/notredame.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا نوتردام دي باري، الست العجوزة الواقفة على جزيرة في نهر السين. اتبنيت على مدى قرنين، من ألف ومية وتلاتة وستين لألف وتلتمية وخمسة وأربعين. شفت تتويج ملوك، وقصة أحدب نوتردام خلت الدنيا كلها تحبني. سنة ألفين وتسعتاشر النار كلت سقفي وبرجي، والعالم كله اتفرج وقلبه واجعه. اتصلحت وفتحت بابي تاني سنة ألفين وأربعة وعشرين، ولسه واقفة.',
            'en': 'I am Notre-Dame de Paris, the old lady standing on an island in the Seine. I was built over two centuries, from 1163 to 1345. I watched kings being crowned, and the story of the Hunchback made the whole world love me. In 2019 a fire took my roof and my spire, and the world watched with a broken heart. I was restored and opened my doors again in 2024, and I am still standing.'
          },
          source: { label: 'Wikipedia: Notre-Dame de Paris', url: 'https://en.wikipedia.org/wiki/Notre-Dame_de_Paris' },
          credit: { artist: 'Sanchezn', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:NotreDameDeParis.jpg' }
        },
        {
          id: 'versailles',
          name: { 'ar-EG': 'قصر فرساي', 'en': 'Palace of Versailles' },
          period: { 'ar-EG': 'القرن ١٧', 'en': '17th century' },
          x: 420, side: 'bottom',
          img: 'assets/img/france/versailles.jpg',
          audio: { 'ar-EG': 'assets/audio/france/ar/versailles.ogg', 'en': 'assets/audio/france/en/versailles.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا قصر فرساي. الملك لويس الأربعتاشر، ملك الشمس، حولني من بيت صيد صغير لأعظم قصر في أوروبا، وخلى كل ملوك الدنيا يغيروا منه. جوايا هتلاقي قاعة المرايا، ثلاثة وسبعين متر مرايات وثريات ودهب. وجنايني على مساحة مدينة صغيرة، مليانة نوافير وأشجار متقلمة. عشت أيام الملكة ماري أنطوانيت، وشفت الثورة الفرنسية وهي بتغير التاريخ من على بابي.',
            'en': 'I am the Palace of Versailles. King Louis the Fourteenth, the Sun King, turned me from a small hunting lodge into the greatest palace in Europe, and every king on the continent envied him for me. Inside you will find the Hall of Mirrors, seventy-three meters of mirrors, chandeliers and gold. My gardens stretch over the size of a small town, with fountains and trimmed trees. I lived the days of Queen Marie Antoinette, and I watched the French Revolution change history from my doorstep.'
          },
          source: { label: 'Wikipedia: Palace of Versailles', url: 'https://en.wikipedia.org/wiki/Palace_of_Versailles' },
          credit: { artist: 'King of Hearts', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Palace_of_Versailles_June_2010.jpg' }
        },
        {
          id: 'arc',
          name: { 'ar-EG': 'قوس النصر', 'en': 'Arc de Triomphe' },
          period: { 'ar-EG': '١٨٣٦ م', 'en': '1836' },
          x: 780, side: 'bottom',
          img: 'assets/img/france/arc.jpg',
          audio: { 'ar-EG': 'assets/audio/france/ar/arc.ogg', 'en': 'assets/audio/france/en/arc.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا قوس النصر، واقف في نص ميدان إتوال، واتناشر شارع طالعين من عندي زي الشعاع، منهم الشانزليزيه. نابليون أمر ببنائي سنة ألف وتمانمية وستة عشان يخلد انتصارات جيشه، بس هو مات قبل ما أخلص، واتفتحت سنة ألف وتمانمية ستة وتلاتين. تحتيا قبر الجندي المجهول وناره مش بتنطفي. كل مواكب فرنسا الكبيرة وأفراحها بتعدي من تحت قوسي.',
            'en': "I am the Arc de Triomphe, standing in the middle of the Place de l'Etoile, with twelve avenues radiating from me like rays of light, including the Champs-Elysees. Napoleon ordered me built in 1806 to honor the victories of his army, but he died before I was finished, and I opened in 1836. Beneath me lies the Tomb of the Unknown Soldier, whose flame never goes out. Every great French parade and celebration passes under my arch."
          },
          source: { label: 'Wikipedia: Arc de Triomphe', url: 'https://en.wikipedia.org/wiki/Arc_de_Triomphe' },
          credit: { artist: 'Benh LIEU SONG', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Arc_Triomphe.jpg' }
        }
      ]
    }
  ]
};
