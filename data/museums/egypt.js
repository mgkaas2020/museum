/* بيانات المتحف المصري: أجنحة حسب عصر الحضارة. بيانات فقط بلا كود.
   كل نص قابل للترجمة على شكل { 'ar-EG': ..., 'en': ... }.
   eraVideo: خانة اختيارية لاحقة، فيديو قصير ينقل الزائر لعصر المعروض. */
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
      name: { 'ar-EG': 'الجناح الفرعوني', 'en': 'Pharaonic Wing' },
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
    },
    {
      id: 'luxor',
      name: { 'ar-EG': 'جناح الأقصر', 'en': 'Luxor Wing' },
      world: { w: 1200, h: 820 },
      exhibits: [
        {
          id: 'karnak',
          name: { 'ar-EG': 'معابد الكرنك', 'en': 'Karnak Temple Complex' },
          period: { 'ar-EG': 'من المملكة الوسطى للعصر البطلمي · من حوالي ١٩٧١ ق.م', 'en': 'Middle Kingdom to Ptolemaic · from c. 1971 BC' },
          x: 170, side: 'top',
          img: 'assets/img/egypt/karnak.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/karnak.ogg', 'en': 'assets/audio/egypt/en/karnak.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا الكرنك، واسمي القديم إيبت إيسوت، يعني المكان اللي اختاره الإله. ابتديت أتبني في عهد الملك سنوسرت الأول، حوالي سنة ألف وتسعمية وواحد وسبعين قبل الميلاد، وملوك مصر فضلوا يزيدوا فيا أكتر من ألفين سنة، لحد العصر البطلمي. أنا مش معبد واحد، أنا مدينة كاملة جواها معابد وصروح وقاعات. أكبر حاجة فيا قاعة الأعمدة الكبرى، خمس تلاف متر مربع، وفيها مية وأربعة وتلاتين عمود، منهم اتناشر عمود طولهم واحد وعشرين متر. امشي بينهم كده، وحسّ إنك نملة وسط جبال من الحجر.',
            'en': "I am Karnak. My ancient name was Ipet-isut, the place the god chose. I began to rise in the reign of King Senusret I, around 1971 BC, and the kings of Egypt kept adding to me for more than two thousand years, down to the Ptolemaic age. I am not one temple; I am a whole city of temples, gateways and halls. My greatest room is the Great Hypostyle Hall, five thousand square meters holding one hundred and thirty-four columns, twelve of them twenty-one meters tall. Walk between them, and feel like an ant among mountains of stone."
          },
          source: { label: 'Wikipedia: Karnak', url: 'https://en.wikipedia.org/wiki/Karnak' },
          credit: { artist: 'Tsyganov Sergey', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Karnak_Temple_Great_Hypostyle_Hall_2014.jpg' }
        },
        {
          id: 'luxortemple',
          name: { 'ar-EG': 'معبد الأقصر', 'en': 'Luxor Temple' },
          period: { 'ar-EG': 'الأسرة ١٨ · حوالي ١٤٠٠ ق.م', 'en': '18th Dynasty · c. 1400 BC' },
          x: 460, side: 'top',
          img: 'assets/img/egypt/luxor.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/luxortemple.ogg', 'en': 'assets/audio/egypt/en/luxortemple.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا معبد الأقصر، واسمي القديم إيبت ريسيت، يعني الجنوبية. اتبنيت حوالي سنة ألف وأربعمية قبل الميلاد، وأنا مش زي باقي معابد طيبة: أنا معبد تجديد الملكية، المكان اللي الملك بيتولد فيه من جديد. أمنحتب التالت بنى قلبي، وتوت عنخ آمون ورمسيس التاني زودوا فيا. قدامي وقفت مسلتين توأم، واحدة سافرت لباريس في تلاتينيات القرن التسعتاشر وبقت في ميدان الكونكورد، والتانية لسه واقفة مكانها. وجوايا في حوشي جامع أبو الحجاج، الناس بتصلي فيه من أكتر من ألف سنة، وجدراني شايلة تلات تلاف سنة.',
            'en': "I am Luxor Temple, known in ancient Egyptian as ipet resyt, the southern sanctuary. I was built around 1400 BC, and I am not like the other temples of Thebes: I am the temple of the renewal of kingship, the place where a king is born again. Amenhotep III built my heart, and Tutankhamun and Ramesses II added to me. Two twin obelisks stood at my gate; one traveled to Paris in the 1830s and now stands in the Place de la Concorde, the other still stands here. And inside my court is the mosque of Abu Haggag, where people have prayed for over a thousand years, within walls three thousand years old."
          },
          source: { label: 'Wikipedia: Luxor Temple', url: 'https://en.wikipedia.org/wiki/Luxor_Temple' },
          credit: { artist: 'Diego Delso', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Templo_de_Luxor,_Luxor,_Egipto,_2022-04-01,_DD_02.jpg' }
        },
        {
          id: 'hatshepsut',
          name: { 'ar-EG': 'معبد حتشبسوت', 'en': 'Temple of Hatshepsut' },
          period: { 'ar-EG': 'الأسرة ١٨ · القرن ١٥ ق.م', 'en': '18th Dynasty · 15th century BC' },
          x: 750, side: 'top',
          img: 'assets/img/egypt/hatshepsut.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/hatshepsut.ogg', 'en': 'assets/audio/egypt/en/hatshepsut.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا معبد حتشبسوت في الدير البحري، وأنا تحفة معمارية مش ليها مثيل. الملكة حتشبسوت بنتني في القرن الخمستاشر قبل الميلاد، والمهندس اللي بيتنسب ليها هو سنموت. تلات شرفات ضخمة طالعة من الصحرا لحد ما تدخل في الجبل نفسه، كأن الجبل جزء مني. على حويطاني المحفورة حكاية رحلتها التجارية لأرض بونت، وحكاية ميلادها الإلهي اللي استخدمتها عشان تقنع الناس إنها ملك شرعي. ومقبرتها جوايا في الجبل. أنا مش مبنى واقف، أنا الملكة وهي بتتكلم بالحجر.',
            'en': "I am the temple of Hatshepsut at Deir el-Bahari, and I have no equal. Queen Hatshepsut built me in the fifteenth century BC, and the architect credited with me is Senenmut. Three massive terraces rise out of the desert until they enter the cliff itself, as if the mountain were part of me. On my carved walls is the story of her trading voyage to the land of Punt, and the story of her divine birth, which she used to prove she had the right to the throne. Her tomb lies inside me, in the rock. I am not a building standing still; I am a queen speaking in stone."
          },
          source: { label: 'Wikipedia: Mortuary temple of Hatshepsut', url: 'https://en.wikipedia.org/wiki/Mortuary_temple_of_Hatshepsut' },
          credit: { artist: 'Diego Delso', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Templo_funerario_de_Hatshepsut,_Valle_de_las_Reyes,_Luxor,_Egipto,_2022-04-03,_DD_118.jpg' }
        },
        {
          id: 'ramesseum',
          name: { 'ar-EG': 'الرمسيوم', 'en': 'The Ramesseum' },
          period: { 'ar-EG': 'الأسرة ١٩ · حوالي ١٢٥٠ ق.م', 'en': '19th Dynasty · c. 1250 BC' },
          x: 1040, side: 'top',
          img: 'assets/img/egypt/ramesseum.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/ramesseum.ogg', 'en': 'assets/audio/egypt/en/ramesseum.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا الرمسيوم، معبد رمسيس التاني التذكاري، وتاني أكبر معبد في مصر، مساحتي حوالي عشرة هكتارات. بنيتني عشان أخلّد اسم الملك مليون سنة، وجوايا كان فيه تمثال ليه طوله تسعتاشر متر، اتلقي على الأرض ومتكسّر. التمثال ده هو اللي وقف قدامه الشاعر الإنجليزي شيلي وكتب قصيدته عوزيمندياس، عن الملك اللي فاكر إن أعماله هتعيش للأبد. تعالى بص على وشّه المتكسّر: أنا أكبر دليل إن الحجر بيعيش أكتر من الأسماء.',
            'en': "I am the Ramesseum, the memorial temple of Ramesses II, and the second largest temple in Egypt, covering about ten hectares. I was built to keep the name of the king alive for millions of years, and inside me stood a statue of him nineteen meters tall, now fallen and broken on the ground. That statue is the one that stood before the English poet Shelley when he wrote Ozymandias, about a king who believed his works would last forever. Look at his shattered face: I am the clearest proof that stone outlives names."
          },
          source: { label: 'Wikipedia: Ramesseum', url: 'https://en.wikipedia.org/wiki/Ramesseum' },
          credit: { artist: 'Marc Ryckaert', license: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:Luxor_Ramesseum_R02.jpg' }
        },
        {
          id: 'habu',
          name: { 'ar-EG': 'مدينة هابو', 'en': 'Medinet Habu' },
          period: { 'ar-EG': 'الأسرة ٢٠ · عهد رمسيس الثالث', 'en': '20th Dynasty · reign of Ramesses III' },
          x: 170, side: 'bottom',
          img: 'assets/img/egypt/habu.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/habu.ogg', 'en': 'assets/audio/egypt/en/habu.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا مدينة هابو، معبد رمسيس الثالث، وأنا أحسن معبد محفوظ في البر الغربي كله. اتبنيت في القرن الاتناشر قبل الميلاد، وطولي مية وخمسين متر. على حويطاني محفورة معارك رمسيس التالت ضد شعوب البحر، اللي جم من البحر المتوسط وهجموا على مصر، وهو انتصر عليهم وسجّل الحكاية بالصور. وبوابتي اللي شكلها حصن عسكري كانت بتحميني من أي حد. وبعد آلاف السنين، القبط بنوا مدينتهم جوايا وسمّوها جيمي، وعاشوا في حوشي. أنا معبد، وحصن، ومدينة، في نفس المكان.',
            'en': "I am Medinet Habu, the temple of Ramesses III, and the best preserved temple on the whole west bank. I was built in the twelfth century BC, and I am one hundred and fifty meters long. On my walls are carved the wars of Ramesses III against the Sea Peoples, who came from the Mediterranean and attacked Egypt; he defeated them and recorded the story in pictures. My gateway, built like a fortress, once guarded me from anyone. And after thousands of years, Coptic Christians built their town inside me and called it Jeme, and lived within my courts. I am a temple, a fortress and a town, all in one place."
          },
          source: { label: 'Wikipedia: Medinet Habu', url: 'https://en.wikipedia.org/wiki/Medinet_Habu' },
          credit: { artist: 'Vyacheslav Argenberg', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Thebes,_Medinet_Habu,_Egypt,_Temple_of_Ramesses_III,_First_Pylon.jpg' }
        },
        {
          id: 'memnon',
          name: { 'ar-EG': 'تمثالا ممنون', 'en': 'Colossi of Memnon' },
          period: { 'ar-EG': 'الأسرة ١٨ · حوالي ١٣٥٠ ق.م', 'en': '18th Dynasty · c. 1350 BC' },
          x: 460, side: 'bottom',
          img: 'assets/img/egypt/memnon.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/memnon.ogg', 'en': 'assets/audio/egypt/en/memnon.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا التمثال الشمالي من الاتنين اللي الناس بتسميهم كلوسي ممنون، بس أنا مش ممنون، أنا أمنحتب التالت. اتنحتت من حجر الكوارتزيت حوالي سنة ألف وتلاتمية وخمسين قبل الميلاد، طولي تمنتاشر متر، ووزني حوالي سبعمية وعشرين طن. وقفت قدام أكبر معبد في طيبة، المعبد ضاع وبقيت أنا. زلزال سنة سبعة وعشرين قبل الميلاد شرّخني، وبعد كده الزوار اليونانيين والرومان سمعوا صوت طالع مني وقت الفجر، وافتكروا إنه ممنون ابن إلهة الفجر بينادي أمه، وسابوا عليا مية وسبع كتابات باليوناني واللاتيني. أنا شاهد على مدينة كاملة اختفت.',
            'en': "I am the northern one of the two statues people call the Colossi of Memnon, but I am not Memnon; I am Amenhotep III. I was carved from quartzite around 1350 BC. I am eighteen meters tall and weigh about seven hundred and twenty tons. I once stood before the largest temple in Thebes; the temple is gone, and I remain. The earthquake of 27 BC cracked me, and afterwards Greek and Roman visitors heard a sound coming from me at dawn. They thought it was Memnon, son of the goddess of dawn, calling his mother, and they carved one hundred and seven inscriptions on me in Greek and Latin. I am a witness to a whole city that vanished."
          },
          source: { label: 'Wikipedia: Colossi of Memnon', url: 'https://en.wikipedia.org/wiki/Colossi_of_Memnon' },
          credit: { artist: 'Diego Delso', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Colosos_de_Memn%C3%B3n,_Luxor,_Egipto,_2022-04-03,_DD_132.jpg' }
        },
        {
          id: 'seti',
          name: { 'ar-EG': 'معبد سيتي الأول', 'en': 'Temple of Seti I, Qurna' },
          period: { 'ar-EG': 'الأسرة ١٩ · القرن ١٣ ق.م', 'en': '19th Dynasty · 13th century BC' },
          x: 750, side: 'bottom',
          img: 'assets/img/egypt/seti.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/seti.ogg', 'en': 'assets/audio/egypt/en/seti.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا معبد سيتي الأول في القرنة، على البر الغربي للأقصر. سيتي الأول، أبو رمسيس التاني، بدأ يبنيّني في آخر عهده، وولاده كمّلوني بعده. أنا واقف على طريق احتفال الوادي الجميل، العيد اللي كان المصريين بيخرجوا فيه بمركب آمون من الكرنك، ويعدّوا النيل، ويزوروا معابد الموتى كل سنة. جوايا حجرات مليانة نقوش وقرابين، وبابي بيحكي عن ملك حكم مصر في وقت كانت فيه أقوى إمبراطورية في الدنيا. أنا هادي، بعيد عن الزحمة، بس اللي يدخل فيا بيلاقي مصر كلها محفورة على حويطاني.',
            'en': "I am the temple of Seti I at Qurna, on the west bank of Luxor. Seti I, the father of Ramesses II, began building me at the end of his reign, and his son completed me after him. I stand on the route of the Beautiful Festival of the Valley, the feast when Egyptians carried the barque of Amun out of Karnak, crossed the Nile, and visited the temples of the dead every year. Inside me are chambers full of carvings and offerings, and my gate tells of a king who ruled Egypt when it was the strongest empire in the world. I am quiet, away from the crowds, but whoever enters finds all of Egypt carved on my walls."
          },
          source: { label: 'Wikipedia: Mortuary Temple of Seti I', url: 'https://en.wikipedia.org/wiki/Mortuary_Temple_of_Seti_I' },
          credit: { artist: 'Zanaq', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Seti_I_Temple_at_Qurna.jpg' }
        },
        {
          id: 'valley',
          name: { 'ar-EG': 'وادي الملوك والملكات', 'en': 'Valley of the Kings and Queens' },
          period: { 'ar-EG': 'الأسرة ١٨ - ٢٠ · المملكة الحديثة', 'en': '18th-20th Dynasty · New Kingdom' },
          x: 1040, side: 'bottom',
          img: 'assets/img/egypt/valley.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/valley.ogg', 'en': 'assets/audio/egypt/en/valley.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا وادي الملوك، واسمي القديم بوابة الملوك. لمدة خمسمية سنة، من الأسرة التمنتاشر للأسرة العشرين، ملوك مصر اتحفروا قبورهم جوايا في الصخر، بعيد عن العيون. جوايا خمسة وستين مقبرة، من حفرة صغيرة لمقبرة فيها أكتر من مية حجرة لأولاد رمسيس التاني. وأشهر لحظة في تاريخي كانت سنة ألف وتسعمية واتنين وعشرين، لما هوارد كارتر لقى مقبرة توت عنخ آمون، ودخل النور على دهب ما شافهوش حد قبل كده بتلات تلاف سنة. وجنبي وادي الملكات، اللي دفنوا فيه الملكات والأمراء. أنا مش مكان، أنا بوابة لعالم تاني.',
            'en': "I am the Valley of the Kings, and my ancient name was the Gate of the Kings. For five hundred years, from the Eighteenth to the Twentieth Dynasty, the kings of Egypt carved their tombs into my rock, away from every eye. Inside me are sixty-five tombs, from a simple pit to one with more than a hundred chambers for the sons of Ramesses II. My most famous moment came in 1922, when Howard Carter found the tomb of Tutankhamun, and light fell on gold no one had seen for three thousand years. Beside me is the Valley of the Queens, where queens and princes were buried. I am not a place; I am a gate to another world."
          },
          source: { label: 'Wikipedia: Valley of the Kings', url: 'https://en.wikipedia.org/wiki/Valley_of_the_Kings' },
          credit: { artist: 'Vyacheslav Argenberg', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Thebes,_Luxor,_Egypt,_Valley_of_the_Kings_from_above.jpg' }
        }
      ]
    }
,
    {
      id: 'roman',
      name: { 'ar-EG': 'الجناح الروماني', 'en': 'Greco-Roman Wing' },
      world: { w: 1200, h: 820 },
      exhibits: [
        {
          id: 'pompey',
          name: { 'ar-EG': 'عمود السواري', 'en': "Pompey's Pillar" },
          period: { 'ar-EG': 'حوالي ٣٠٠ م', 'en': 'c. 300 AD' },
          x: 300, side: 'top',
          img: 'assets/img/egypt/pompey.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/pompey.ogg', 'en': 'assets/audio/egypt/en/pompey.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا عمود السواري، واقف في إسكندرية من حوالي ألف وستمية سنة. مع إن الناس بتسميني عمود بومبي، أنا أصلا اتعملت تكريما للإمبراطور الروماني دقلديانوس، حوالي سنة تلتمية بعد الميلاد. اتنحتت من كتلة واحدة من الجرانيت الأحمر جاية من أسوان، وكنت شايل فوقيا تمثال ضخم للإمبراطور لابس درعه. المكان اللي حواليا كان معبد السيرابيوم العظيم. الوقفة دي مش سهلة، بس أنا لسه واقف.',
            'en': "I am Pompey's Pillar, standing in Alexandria for about seventeen hundred years. Despite my name, I was actually raised to honor the Roman emperor Diocletian, around the year three hundred AD. I was carved from a single block of red granite brought from Aswan, and on top of me once stood a huge statue of the emperor in his armor. The ground around me was the great temple of the Serapeum. Standing this long is not easy, but here I am."
          },
          source: { label: "Wikipedia: Pompey's Pillar", url: 'https://en.wikipedia.org/wiki/Pompey%27s_Pillar' },
          credit: { artist: 'Hatem Moushir', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Pompey%27s_Pillar_(Archaeological_site_in_Alexandria_2017)_,_photo_by_Hatem_moushir_2.jpg' }
        },
        {
          id: 'fayum',
          name: { 'ar-EG': 'بورتريهات الفيوم', 'en': 'Fayum Mummy Portrait' },
          period: { 'ar-EG': 'القرن ٢ م', 'en': '2nd century AD' },
          x: 600, side: 'top',
          img: 'assets/img/egypt/fayum.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/fayum.ogg', 'en': 'assets/audio/egypt/en/fayum.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'بص في عينيا كده. دي عيون حقيقية من ألفين سنة. أنا واحد من بورتريهات الفيوم، لوحة مرسومة على خشب اتحطت على وش المومياء في العصر الروماني. الفنان رسمني بالشمع الملون وهو بيحاول يجيب روح الوش اللي قدامه، مش مجرد شكل. إحنا أقدم بورتريهات واقعية لسه عايشة من العالم القديم. كل واحد فينا كان إنسان عاش وحب واتمنى يفتكروه.',
            'en': 'Look into my eyes. These are real eyes from two thousand years ago. I am one of the Fayum mummy portraits, a painting on wood that was placed over the face of a mummy in Roman Egypt. The artist painted me with colored wax, trying to capture the spirit of the face in front of him, not just its shape. We are the oldest realistic portraits that survive from the ancient world. Each one of us was a person who lived, loved, and hoped to be remembered.'
          },
          source: { label: 'Wikipedia: Fayum mummy portraits', url: 'https://en.wikipedia.org/wiki/Fayum_mummy_portraits' },
          credit: { artist: 'Jebulon', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Fayum_egyptian_funerary_portrait_1627_NAMAthens.jpg' }
        },
        {
          id: 'catacombs',
          name: { 'ar-EG': 'مقابر كوم الشقافة', 'en': 'Catacombs of Kom el Shoqafa' },
          period: { 'ar-EG': 'القرن ٢ م', 'en': '2nd century AD' },
          x: 900, side: 'top',
          img: 'assets/img/egypt/catacombs.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/catacombs.ogg', 'en': 'assets/audio/egypt/en/catacombs.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أهلا بيك تحت الأرض. أنا مقابر كوم الشقافة في إسكندرية، ومتعتبر من عجايب الدنيا في العصور الوسطى. اتنحتت في الصخر تحت المدينة في القرن التاني بعد الميلاد، وبييجولي بالسلم الحلزوني اللي بيلف لف. جوايا هتلاقي خلطة مش هتشوفها في حتة تانية: تماثيل مصرية بلبس روماني، وأنوبيس واقف كأنه جندي روماني. ده زمان إسكندرية لما كانت عاصمة الدنيا، وكل الحضارات بتتقابل في شوارعها.',
            'en': 'Welcome underground. I am the catacombs of Kom el Shoqafa in Alexandria, counted among the wonders of the Middle Ages. I was carved into the rock beneath the city in the second century AD, and you reach me down a spiral staircase that winds deep into the earth. Inside me you will find a mix you will not see anywhere else: Egyptian statues in Roman dress, and the god Anubis standing like a Roman soldier. That was Alexandria, when it was the capital of the world and civilizations met in its streets.'
          },
          source: { label: 'Wikipedia: Catacombs of Kom el Shoqafa', url: 'https://en.wikipedia.org/wiki/Catacombs_of_Kom_el_Shoqafa' },
          credit: { artist: 'Following Hadrian', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Catacombs_of_Kom_El_Shoqafa,_Alexandria,_Egypt.jpg' }
        }
      ]
    },
    {
      id: 'islamic',
      name: { 'ar-EG': 'الجناح الإسلامي', 'en': 'Islamic Wing' },
      world: { w: 1200, h: 820 },
      exhibits: [
        {
          id: 'tulun',
          name: { 'ar-EG': 'جامع أحمد بن طولون', 'en': 'Mosque of Ibn Tulun' },
          period: { 'ar-EG': '٨٧٦ - ٨٧٩ م', 'en': '876-879 AD' },
          x: 300, side: 'top',
          img: 'assets/img/egypt/tulun.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/tulun.ogg', 'en': 'assets/audio/egypt/en/tulun.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا جامع أحمد بن طولون، أقدم جامع في مصر لسه واقف على حاله. اتبنيت بين سنة تمانمية وستة وسبعين وتمانمية وتسعة وسبعين ميلادية، يعني من أكتر من ألف ومية سنة. صاحبي أحمد بن طولون بناني على طراز جوامع سامراء في العراق، عشان كده مئذنتي الحلزونية شكلها غريب ومش مصري. تعالى اطلع معايا على السلم اللي بيلف من بره، ومن فوق هتشوف القاهرة كلها.',
            'en': 'I am the Mosque of Ahmad ibn Tulun, the oldest mosque in Egypt still standing in its original form. I was built more than eleven and a half centuries ago, between 876 and 879 AD. My founder designed me in the style of the mosques of Samarra in Iraq, which is why my spiral minaret looks so unusual for Egypt. Come climb my outside staircase, and from the top you can see all of Cairo.'
          },
          source: { label: 'Wikipedia: Mosque of Ibn Tulun', url: 'https://en.wikipedia.org/wiki/Mosque_of_Ibn_Tulun' },
          credit: { artist: 'Diego Delso', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Mosque_of_Ibn_Tulun,_Cairo,_Egypt9.jpg' }
        },
        {
          id: 'azhar',
          name: { 'ar-EG': 'الجامع الأزهر', 'en': 'Al-Azhar Mosque' },
          period: { 'ar-EG': '٩٧٠ م', 'en': '970 AD' },
          x: 600, side: 'top',
          img: 'assets/img/egypt/azhar.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/azhar.ogg', 'en': 'assets/audio/egypt/en/azhar.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا الأزهر الشريف. الفاطميين بنوني سنة تسعمية وسبعين ميلادية، أول جامع في مدينة القاهرة اللي كانوا لسه بيبنوها، واسمي على فاطمة الزهراء. من فوق ألف سنة وأنا مدرسة وجامعة، الطلبة بييجولي من كل الدنيا يتعلموا، ولحد النهارده صوت العلم طالع من حوشي. القاهرة اتلقبت بمدينة الألف مئذنة، وأنا أول حكايتها.',
            'en': 'I am Al-Azhar. The Fatimids built me in the year 970, the first mosque of the new city of Cairo, and my name honors Fatima az-Zahra. For more than a thousand years I have been a school and a university. Students come to me from everywhere to learn, and to this day the sound of learning fills my courtyard. Cairo became known as the city of a thousand minarets, and I am where its story began.'
          },
          source: { label: 'Wikipedia: Al-Azhar Mosque', url: 'https://en.wikipedia.org/wiki/Al-Azhar_Mosque' },
          credit: { artist: 'CumaliOnal', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Architectural_views_and_courtyard_details_of_the_Al-Azhar_Mosque_in_Cairo_01.jpg' }
        },
        {
          id: 'citadel',
          name: { 'ar-EG': 'قلعة صلاح الدين', 'en': 'Cairo Citadel' },
          period: { 'ar-EG': '١١٧٦ م', 'en': '1176 AD' },
          x: 900, side: 'top',
          img: 'assets/img/egypt/citadel.jpg',
          audio: { 'ar-EG': 'assets/audio/egypt/ar/citadel.ogg', 'en': 'assets/audio/egypt/en/citadel.ogg' },
          eraVideo: null,
          text: {
            'ar-EG': 'أنا قلعة الجبل، قلعة صلاح الدين. السلطان صلاح الدين الأيوبي بدأ بنائي سنة ألف ومية وستة وسبعين عشان أحمي القاهرة من الصليبيين، ومن يومها وأنا قاعد على المقطم باصص على المدينة. فضلت بيت الحكومة في مصر حوالي سبعمية سنة. وجنبي مسجد محمد علي بمآذنه الطويلة اللي بقت علامة القاهرة في كل صورة. من سوري هتشوف أحلى منظر للقاهرة، وفي يوم صافي هتشوف الأهرامات.',
            'en': "I am the Citadel of Cairo, the Citadel of Saladin. Sultan Salah al-Din began building me in the year 1176 to protect Cairo from the Crusaders, and ever since I sit on the Muqattam hill watching over the city. I was the seat of Egypt's government for about seven hundred years. Next to me stands the Mosque of Muhammad Ali, whose tall minarets became Cairo's signature in every picture. From my walls you get the finest view of Cairo, and on a clear day you can even see the pyramids."
          },
          source: { label: 'Wikipedia: Cairo Citadel', url: 'https://en.wikipedia.org/wiki/Cairo_Citadel' },
          credit: { artist: 'Vyacheslav Argenberg', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Cairo,_Cairo_Citadel,_Muhammad_Ali_Mosque,_Egypt.jpg' }
        }
      ]
    }
  ]
};
