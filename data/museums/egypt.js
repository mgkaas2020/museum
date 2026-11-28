/* بيانات المتحف المصري: ألوان وقاعات ومعروضات، بيانات فقط بلا كود.
   كل نص قابل للترجمة على شكل { 'ar-EG': ..., 'en': ... }، وإضافة لغة جديدة = مفتاح جديد.
   eraVideo: خانة اختيارية لاحقة، فيديو قصير ينقل الزائر لعصر المعروض (لكل لغة). null = غير متاح بعد. */
window.MUSEUM_DATA = {
  id: 'egypt',
  name: { 'ar-EG': 'المتحف المصري الافتراضي', 'en': 'The Virtual Egyptian Museum' },
  theme: {
    floor: '#cdb488', carpet: '#8e2f2f', wall: '#6e5732', band: '#4a3a1f',
    panel: '#211a10', pedestal: '#3a2f1c', accent: '#c9a227', lapis: '#1f3a93', text: '#f3e8c8'
  },
  halls: [
    {
      id: 'kings',
      name: { 'ar-EG': 'قاعة الملوك', 'en': 'Hall of Kings' },
      world: { w: 1200, h: 820 },
      exhibits: [
        {
          id: 'mask',
          name: { 'ar-EG': 'قناع توت عنخ آمون', 'en': 'Mask of Tutankhamun' },
          period: { 'ar-EG': 'الأسرة ١٨ · حوالي ١٣٢٥ ق.م', 'en': '18th Dynasty · c. 1325 BC' },
          x: 240, side: 'top',
          img: 'assets/img/egypt/mask.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/mask.ogg', 'en': 'assets/audio/egypt/en/mask.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أهلا بيك يا صاحبي. أنا قناع توت عنخ آمون، الملك اللي حكم مصر وهو لسه طفل عنده تسع سنين. اتعملت من عشرة كيلو دهب خالص، متزين باللازورد الأزرق والأحجار الكريمة، عشان أغطي وش الملك في رحلته للعالم التاني. فضلت نايم في مقبرتي في وادي الملوك أكتر من تلات تلاف سنة، لحد ما العالم هوارد كارتر لقاها سنة ١٩٢٢. بص في عينيا كده... تلات تلاف سنة ولسه شايف الدنيا.',
            'en': 'Hello my friend. I am the mask of Tutankhamun, the king who ruled Egypt when he was only nine years old. I was made from ten kilos of solid gold, decorated with blue lapis lazuli and precious stones, to cover the king\'s face on his journey to the afterlife. I slept in my tomb in the Valley of the Kings for more than three thousand years, until the archaeologist Howard Carter found it in 1922. Look into my eyes... three thousand years, and I still see the world.'
          },
          source: { label: 'Wikipedia: Mask of Tutankhamun', url: 'https://en.wikipedia.org/wiki/Mask_of_Tutankhamun' },
          credit: { artist: 'MykReeve', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Tutanchamun_Maske.jpg' }
        },
        {
          id: 'nefertiti',
          name: { 'ar-EG': 'تمثال نفرتيتي', 'en': 'Bust of Nefertiti' },
          period: { 'ar-EG': 'الأسرة ١٨ · حوالي ١٣٤٥ ق.م', 'en': '18th Dynasty · c. 1345 BC' },
          x: 600, side: 'top',
          img: 'assets/img/egypt/nefertiti.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/nefertiti.ogg', 'en': 'assets/audio/egypt/en/nefertiti.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أهلا بيك في زيارتك. أنا نفرتيتي، مرات الملك أخناتون، واسمي معناه الجميلة اللي جت. الفنان تحتمس نحتني من الحجر الجيري ولونني بإيده من أكتر من تلات تلاف وتلتمية سنة، في مدينة تل العمارنة. بص على تاجي الأزرق المميز وعيني اللي لسه محتفظة ببريقها. سنة ١٩١٢ بعثة ألمانية لقتني مدفونة في ورشة الفنان، ومن يومها وأنا مسافرة، قاعدة النهارده في متحف برلين، وأهل مصر لسه بيسألوا عليا.',
            'en': 'Welcome. I am Nefertiti, wife of King Akhenaten, and my name means the beautiful one has come. The artist Thutmose carved me from limestone and painted me with his own hands, more than three thousand three hundred years ago, in the city of Amarna. Look at my famous blue crown, and my eye that still shines. In 1912, a German expedition found me buried in the artist\'s workshop, and I have been traveling ever since. Today I live in a museum in Berlin, and the people of Egypt still ask about me.'
          },
          source: { label: 'Wikipedia: Nefertiti Bust', url: 'https://en.wikipedia.org/wiki/Nefertiti_Bust' },
          credit: { artist: 'Philip Pikart', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Nofretete_Neues_Museum.jpg' }
        },
        {
          id: 'ramses',
          name: { 'ar-EG': 'تمثال رمسيس الثاني', 'en': 'Colossus of Ramesses II' },
          period: { 'ar-EG': 'الأسرة ١٩ · حوالي ١٢٥٠ ق.م', 'en': '19th Dynasty · c. 1250 BC' },
          x: 960, side: 'top',
          img: 'assets/img/egypt/ramses.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/ramses.ogg', 'en': 'assets/audio/egypt/en/ramses.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'قف على رجلك كويس، إنت قدام رمسيس التاني. حكمت مصر ستة وستين سنة، وبنيت معابد وتماثيل في كل حتة، من أبو سمبل للأقصر. قدت جيش مصر في معركة قادش قدام الحيثيين، وبعدها عملنا أول معاهدة سلام مكتوبة في التاريخ. التمثال الضخم ده اتنحت من كتلة حجر واحدة، ولسه موجود في ممفيس، عاصمتي القديمة. حتى وأنا نايم على ضهري، هيبتي واقفة.',
            'en': 'Stand tall, you are before Ramesses the Second. I ruled Egypt for sixty-six years, and I built temples and statues everywhere, from Abu Simbel to Luxor. I led the army of Egypt at the Battle of Kadesh against the Hittites, and afterwards we made the first written peace treaty in history. This colossal statue was carved from a single block of stone, and it still rests in Memphis, my ancient capital. Even lying on my back, my majesty stands tall.'
          },
          source: { label: 'Wikipedia: Ramesses II', url: 'https://en.wikipedia.org/wiki/Ramesses_II' },
          credit: { artist: 'Barrylb', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Egypt-Memphis-Giant-Ramses-II.jpg' }
        },
        {
          id: 'pyramid',
          name: { 'ar-EG': 'الهرم الأكبر', 'en': 'The Great Pyramid' },
          period: { 'ar-EG': 'الأسرة ٤ · حوالي ٢٥٦٠ ق.م', 'en': '4th Dynasty · c. 2560 BC' },
          x: 240, side: 'bottom',
          img: 'assets/img/egypt/pyramid.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/pyramid.ogg', 'en': 'assets/audio/egypt/en/pyramid.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'بص فوق كده. أنا الهرم الأكبر، هرم الملك خوفو. اتبنيت من حوالي ألفين وخمسمية وستين سنة قبل الميلاد، من أكتر من اتنين مليون كتلة حجر، كل واحدة وزنها كام طن. فضلت أعلى مبنى في الدنيا أكتر من تلات تلاف وتمامية مية سنة. أنا آخر عجايب الدنيا السبع القديمة اللي لسه واقف. الناس بتيجي من كل حتة تتفرج عليا، وأنا قاعد في مكاني، من زمان، وللأبد.',
            'en': 'Look up. I am the Great Pyramid, the tomb of King Khufu. I was built around 2560 BC, from more than two million blocks of stone, each one weighing several tons. I remained the tallest building in the world for more than three thousand eight hundred years. I am the last of the Seven Wonders of the Ancient World still standing. People come from everywhere to see me, and here I stay, forever.'
          },
          source: { label: 'Wikipedia: Great Pyramid of Giza', url: 'https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza' },
          credit: { artist: 'Nina', license: 'CC BY 2.5', url: 'https://commons.wikimedia.org/wiki/File:Kheops-Pyramid.jpg' }
        },
        {
          id: 'narmer',
          name: { 'ar-EG': 'لوحة نارمر', 'en': 'Narmer Palette' },
          period: { 'ar-EG': 'حوالي ٣١٠٠ ق.م', 'en': 'c. 3100 BC' },
          x: 600, side: 'bottom',
          img: 'assets/img/egypt/narmer.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/narmer.ogg', 'en': 'assets/audio/egypt/en/narmer.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا مش لوحة عادية، أنا أول شهادة ميلاد لمصر. اسمي لوحة نارمر، اتنحتت من حجر رمادي مخضر حوالي سنة تلات تلاف ومية قبل الميلاد. على وشي هتلاقي الملك نارمر لابس تاج الشمال، وعلى ضهري لابس تاج الجنوب. يعني أنا اللي وثقت اليوم اللي مصر بقت فيه دولة واحدة، شمالها وجنوبها مع بعض. اكتشفوني في مدينة هيراكونبوليس، ومن يومها والعلماء بيقروا حكايتي.',
            'en': 'I am no ordinary tablet. I am the birth certificate of Egypt. My name is the Narmer Palette, carved from grey-green stone around 3100 BC. On my face you will see King Narmer wearing the crown of the north, and on my back, wearing the crown of the south. I recorded the day Egypt became one country, north and south together. I was discovered in the city of Hierakonpolis, and scholars have been reading my story ever since.'
          },
          source: { label: 'Wikipedia: Narmer Palette', url: 'https://en.wikipedia.org/wiki/Narmer_Palette' },
          credit: { artist: 'غير معروف / Unknown', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Narmer_Palette.jpg' }
        },
        {
          id: 'boat',
          name: { 'ar-EG': 'مركب خوفو الشمسية', 'en': 'Khufu Solar Ship' },
          period: { 'ar-EG': 'الأسرة ٤ · حوالي ٢٥٠٠ ق.م', 'en': '4th Dynasty · c. 2500 BC' },
          x: 960, side: 'bottom',
          img: 'assets/img/egypt/boat.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/boat.ogg', 'en': 'assets/audio/egypt/en/boat.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا مركب الملك خوفو، مركب الشمس. اتعملت من خشب الأرز اللبناني من حوالي أربع تلاف وخمسمية سنة، عشان أشيل روح الملك في رحلته مع إله الشمس رع في السما. دفنوني مفككة في حفرة جنب الهرم الأكبر، وفي سنة ١٩٥٤ لقوني، أكتر من ألف ومتين قطعة خشب. ومهندس مصري اسمه أحمد يوسف قعد سنين يجمعني قطعة قطعة، لحد ما رجعت مركب كاملة طولها تلاتة وأربعين متر.',
            'en': 'I am King Khufu\'s ship, the ship of the sun. I was built from Lebanese cedar wood about four thousand five hundred years ago, to carry the king\'s soul on its journey with the sun god Ra across the sky. I was buried in pieces in a pit beside the Great Pyramid, and in 1954 they found me, more than one thousand two hundred pieces of wood. An Egyptian engineer named Ahmed Youssef spent years putting me back together, piece by piece, until I became a complete ship again, forty-three meters long.'
          },
          source: { label: 'Wikipedia: Khufu ship', url: 'https://en.wikipedia.org/wiki/Khufu_ship' },
          credit: { artist: 'Matthäus Wander', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:GEM_Khufus_Boat_front_2025.jpg' }
        }
      ]
    }
  ]
};
