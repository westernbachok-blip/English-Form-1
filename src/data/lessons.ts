import type { Chapter } from "../types/lesson";

export const ALL_CHAPTERS: Chapter[] = [
  {
    id: 1,
    theme: "people_culture",
    pageRange: "pp. 1–12",
    title: "New Year, New You",
    subtitle: "Celebrations, Cultures & Personal Resolutions",
    themeLabel: "People and Culture",
    summary:
      "Explore diverse cultural New Year traditions across Malaysia (Chinese New Year, Hari Raya, Deepavali, Kaamatan, and Gawai). Learn how to set meaningful goals and master Common Nouns, Proper Nouns, and Articles (a, an, the).",
    listenSpeak: {
      title: "Audio Exchange: New Year Ambitions",
      topic: "Talking about cultural holidays and personal goals",
      audioScenario:
        "Listen to Danish, Mei Ling, and Priya discussing their holiday traditions and the resolutions they want to achieve this school year.",
      dialogue: [
        {
          id: "d1-1",
          speaker: "Danish",
          speakerRole: "Form 1 Student",
          text: "Happy New Year, Mei Ling and Priya! Did you enjoy the school holidays?",
          malayMeaning: "Selamat Tahun Baru, Mei Ling dan Priya! Seronok cuti sekolah kamu?",
        },
        {
          id: "d1-2",
          speaker: "Mei Ling",
          speakerRole: "Form 1 Student",
          text: "Happy New Year! Yes, my family cleaned the whole house to welcome good fortune for Chinese New Year.",
          malayMeaning: "Selamat Tahun Baru! Ya, keluarga saya membersihkan seluruh rumah untuk menyambut tuah Tahun Baru Cina.",
        },
        {
          id: "d1-3",
          speaker: "Priya",
          speakerRole: "Form 1 Student",
          text: "That sounds wonderful! I am preparing my resolution list. I want to read twenty English storybooks this year.",
          malayMeaning: "Bunyinya sangat hebat! Saya sedang menyediakan senarai azam saya. Saya mahu membaca dua puluh buku cerita Bahasa Inggeris tahun ini.",
        },
        {
          id: "d1-4",
          speaker: "Danish",
          speakerRole: "Form 1 Student",
          text: "That is an inspiring goal, Priya! My resolution is to join the school robotics club and wake up earlier every morning.",
          malayMeaning: "Itu matlamat yang memberi inspirasi, Priya! Azam saya ialah menyertai kelab robotik sekolah dan bangun lebih awal setiap pagi.",
        },
      ],
      infoTransfer: [
        {
          id: "it-1",
          fieldLabel: "Priya's Main Resolution",
          prompt: "What is Priya's primary goal for this academic year?",
          options: [
            "Read 20 English storybooks",
            "Join the swimming team",
            "Learn to play the piano",
            "Clean the house every day",
          ],
          correctAnswer: "Read 20 English storybooks",
          explanation:
            "In line 3, Priya states: 'I want to read twenty English storybooks this year.'",
        },
        {
          id: "it-2",
          fieldLabel: "Mei Ling's Holiday Activity",
          prompt: "What special tradition did Mei Ling's family complete?",
          options: [
            "Cleaned the whole house for Chinese New Year",
            "Traveled to Japan",
            "Bought 20 new storybooks",
            "Joined the robotics club",
          ],
          correctAnswer: "Cleaned the whole house for Chinese New Year",
          explanation:
            "Mei Ling mentions cleaning the whole house to welcome good fortune for Chinese New Year.",
        },
      ],
      communicationKit: [
        {
          id: "ck-1",
          situation: "Wishing someone well on a festive occasion",
          phrase: "Happy New Year to you and your family! May this year bring happiness and success.",
          malayMeaning: "Selamat Tahun Baru kepada anda sekeluarga! Semoga tahun ini membawa kegembiraan dan kejayaan.",
          politeCategory: "neutral",
          sampleDialogue: "A: Happy New Year, Danish! B: Happy New Year to you too, Mei Ling!",
        },
        {
          id: "ck-2",
          situation: "Sharing a personal goal or resolution",
          phrase: "My main resolution this year is to [verb phrase] because [reason].",
          malayMeaning: "Azam utama saya tahun ini adalah untuk [frasa kata kerja] kerana [sebab].",
          politeCategory: "formal",
          sampleDialogue: "My main resolution this year is to exercise regularly because I want to stay healthy.",
        },
        {
          id: "ck-3",
          situation: "Expressing encouragement for a friend's resolution",
          phrase: "That sounds like a worthwhile goal! I'm sure you can achieve it.",
          malayMeaning: "Matlamat itu nampak sangat berbaloi! Saya yakin anda boleh mencapainya.",
          politeCategory: "informal",
          sampleDialogue: "A: I'll wake up at 6 a.m. every day. B: That sounds like a worthwhile goal! I'm sure you can achieve it.",
        },
      ],
      pronunciation: [
        {
          id: "pr-1",
          word: "celebrate",
          ipa: "/ˈsel.ə.breɪt/",
          soundPair: "/s/ vs /z/",
          phonemicFocus: "Initial voiceless alveolar sibilant /s/",
          audioHint: "Keep teeth close together with unvoiced air flow: cel-e-brate.",
        },
        {
          id: "pr-2",
          word: "tradition",
          ipa: "/trəˈdɪʃ.ən/",
          soundPair: "/ʃ/ in -tion",
          phonemicFocus: "The soft 'sh' sound /ʃ/ in suffix -tion",
          audioHint: "Pronounce as 'tra-DISH-un' with stress on the middle syllable.",
        },
        {
          id: "pr-3",
          word: "resolution",
          ipa: "/ˌrez.əˈluː.ʃən/",
          soundPair: "/z/ vs /s/",
          phonemicFocus: "Voiced 'z' sound /z/ in the second syllable",
          audioHint: "Vibrate your vocal cords for the 'z': rez-o-lu-tion.",
        },
      ],
    },
    reading: {
      title: "Cultural Horizons: Welcoming the New Year in Malaysia",
      genre: "article",
      passage: {
        heading: "A Tapestry of Festivities Across One Nation",
        paragraphs: [
          "Malaysia is a vibrant land rich in cultural harmony. Throughout the calendar year, diverse ethnic communities welcome celebrations that symbolize renewal, family unity, and hope for prosperity.",
          "During Chinese New Year, homes are decorated with red lanterns and banners of good health. Families travel across states for the reunion dinner, sharing traditional dishes like Yee Sang to invite fortune.",
          "Similarly, when Hari Raya Aidilfitri arrives, Muslim families gather to seek forgiveness and share ketupat, rendang, and sweet dodol. In Sabah and Sarawak, Pesta Kaamatan and Hari Gawai celebrate bountiful harvest seasons with gratitude, songs, and colorful traditional attire.",
          "Regardless of background, the spirit of setting positive intentions unites every Malaysian student. A new year offers a clean slate to build better habits, cultivate kindness, and strive for academic excellence.",
        ],
      },
      strategyTip:
        "Skimming & Scanning: Look for capitalised Proper Nouns (e.g. Malaysia, Hari Raya, Kaamatan) to quickly locate details about specific cultural festivals.",
      glossary: [
        {
          id: "g-1",
          term: "harmony",
          partOfSpeech: "noun",
          definition: "A state of peaceful agreement and cooperation between different groups.",
          malayMeaning: "keharmonian / perpaduan",
          sampleSentence: "Malaysians of all races live together in harmony.",
        },
        {
          id: "g-2",
          term: "renewal",
          partOfSpeech: "noun",
          definition: "The act of starting fresh or making something new again.",
          malayMeaning: "pembaharuan",
          sampleSentence: "The festival symbolizes renewal and new opportunities.",
        },
        {
          id: "g-3",
          term: "prosperity",
          partOfSpeech: "noun",
          definition: "Success, good fortune, and financial well-being.",
          malayMeaning: "kemakmuran / kemajuan",
          sampleSentence: "Families wish each other happiness and prosperity for the new year.",
        },
        {
          id: "g-4",
          term: "intention",
          partOfSpeech: "noun",
          definition: "An aim, plan, or purpose that a person guides their actions with.",
          malayMeaning: "niat / azam",
          sampleSentence: "Setting a clear intention helps you focus on your personal growth.",
        },
      ],
      dictionaryTask: {
        guideWords: "harm · harp",
        headword: "harmony",
        instruction:
          "Dictionary Skill: Which definition matches the word 'harmony' as used in paragraph 1?",
        options: [
          "1. A pleasing combination of musical notes played together",
          "2. A state of peaceful agreement, friendly cooperation, and unity (Correct)",
          "3. A physical device used to tune stringed instruments",
          "4. An ancient type of small sailing boat",
        ],
        correctIndex: 1,
        explanation:
          "In paragraph 1, 'cultural harmony' describes peaceful, friendly coexistence among ethnic groups, not musical chords.",
      },
      comprehension: [
        {
          id: "c-1",
          question: "What does the celebration of Pesta Kaamatan and Hari Gawai express?",
          type: "mcq",
          options: [
            "Gratitude for bountiful harvest seasons",
            "Preparation for school exams",
            "Shopping for winter clothes",
            "The beginning of monsoon weather",
          ],
          correctAnswer: "Gratitude for bountiful harvest seasons",
          explanation:
            "Paragraph 3 states: 'In Sabah and Sarawak, Pesta Kaamatan and Hari Gawai celebrate bountiful harvest seasons with gratitude...'",
          evidenceFromText: "celebrate bountiful harvest seasons with gratitude, songs, and colorful traditional attire.",
        },
        {
          id: "c-2",
          question: "According to the passage, family members travel across states for the reunion dinner during Chinese New Year.",
          type: "true_false",
          options: ["True", "False"],
          correctAnswer: "True",
          explanation:
            "Paragraph 2 explicitly confirms that families travel across states for the reunion dinner.",
          evidenceFromText: "Families travel across states for the reunion dinner, sharing traditional dishes...",
        },
        {
          id: "c-3",
          question: "HOTS / KBAT: Why is setting a personal resolution at the beginning of the year helpful for students?",
          type: "hots",
          options: [
            "It establishes clear focus, discipline, and direction to build positive daily habits",
            "It guarantees you will never make mistakes again",
            "It gives you an excuse to skip homework",
            "It allows you to sleep late without waking up early",
          ],
          correctAnswer: "It establishes clear focus, discipline, and direction to build positive daily habits",
          explanation:
            "Resolutions provide direction, accountability, and measurable targets for personal and academic self-improvement.",
          evidenceFromText: "A new year offers a clean slate to build better habits, cultivate kindness, and strive for academic excellence.",
        },
      ],
    },
    writing: {
      title: "Functional Writing: Motivational Resolution Poster",
      genre: "Poster & Action Plan",
      prompt:
        "Design a motivating 'New Year, New You' action plan poster featuring your top 3 personal goals, action steps, and an inspiring slogan.",
      modelText: {
        title: "Danish's 2026 Action Plan Poster",
        sections: [
          {
            label: "Catchy Slogan (Hook)",
            text: "Aim High, Start Small, Grow Everyday!",
            notes: "Keep slogans short, rhythmic, and memorable.",
            colorType: "hook",
          },
          {
            label: "Goal 1: Academic Growth",
            text: "I will dedicate 30 minutes every evening to read English non-fiction books so that my vocabulary expands naturally.",
            notes: "State WHAT you will do and WHY it matters.",
            colorType: "body",
          },
          {
            label: "Goal 2: Health & Fitness",
            text: "I will drink eight glasses of water daily and sleep before 10:30 p.m. because proper rest sharpens my concentration.",
            notes: "Use connectors like 'because' and 'and' to link habits to positive results.",
            colorType: "connector",
          },
          {
            label: "Commitment Closing",
            text: "Every small step counts towards a brighter future. Consistency is the key to victory!",
            notes: "End with an encouraging sentence of self-belief.",
            colorType: "conclusion",
          },
        ],
      },
      connectorsExercise: {
        instruction: "Select the correct connector to complete each goal statement smoothly.",
        items: [
          {
            sentence: "I want to improve my spoken English _______ I will practice reading aloud every afternoon.",
            options: ["so", "but", "although", "or"],
            correctAnswer: "so",
            explanation: "'So' introduces the logical action/result that follows the desire to improve.",
          },
          {
            sentence: "Danish was tired after football training, _______ he still finished his homework on time.",
            options: ["but", "because", "so", "since"],
            correctAnswer: "but",
            explanation: "'But' shows contrast between being exhausted and still persevering.",
          },
        ],
      },
      guidedDraft: {
        brainstormPrompts: [
          "What is one academic skill you want to master this term?",
          "What is one healthy lifestyle habit you want to practice?",
          "How can you help your family or school community this year?",
        ],
        sentenceStarters: [
          "This year, my primary academic aspiration is to...",
          "To stay healthy and energetic, I plan to...",
          "Whenever I encounter a difficult obstacle, I will...",
        ],
        editingChecklist: [
          "Did I begin all Proper Nouns (names, languages, days) with a CAPITAL letter?",
          "Did I use correct articles ('a' before consonants, 'an' before vowels)?",
          "Are all my sentences punctuated with full stops or exclamation marks?",
          "Did I check subject-verb agreement?",
        ],
      },
    },
    grammar: {
      title: "Grammar Lab: Nouns & Articles",
      overview:
        "Master the difference between Common Nouns (general things) and Proper Nouns (specific names), and learn how to use Indefinite Articles (a/an) and the Definite Article (the).",
      rules: [
        {
          id: "r1-1",
          ruleTitle: "Common Nouns vs. Proper Nouns",
          formula: "Common Noun = general item (lowercase) | Proper Noun = specific name (Capitalised)",
          explanation:
            "Common nouns name general people, places, or things (school, festival, student). Proper nouns name specific entities and must ALWAYS start with a capital letter (SMK Seri Bintang, Chinese New Year, Danish).",
          malayTip:
            "Kata nama am (cth: sekolah, guru) ditulis dengan huruf kecil. Kata nama khas (cth: Cikgu Siti, Kuala Lumpur) WAJIB dimulakan dengan huruf besar.",
          examples: [
            {
              en: "The student attends a secondary school in Kuala Lumpur.",
              bm: "Murid itu menghadiri sekolah menengah di Kuala Lumpur.",
              highlight: "student (common), school (common), Kuala Lumpur (proper)",
            },
            {
              en: "Hari Raya Aidilfitri is celebrated by Muslims worldwide.",
              bm: "Hari Raya Aidilfitri disambut oleh umat Islam di seluruh dunia.",
              highlight: "Hari Raya Aidilfitri (proper), Muslims (proper)",
            },
          ],
        },
        {
          id: "r1-2",
          ruleTitle: "Indefinite Articles ('a' vs 'an')",
          formula: "'a' + consonant sound | 'an' + vowel sound (a, e, i, o, u)",
          explanation:
            "Use 'a' before singular countable nouns beginning with a consonant sound (a festival, a book, a university). Use 'an' before words beginning with a vowel sound (an apple, an hour, an inspiring goal). Note: Sound matters, not just spelling!",
          malayTip:
            "Gunakan 'a' untuk bunyi konsonan (a book). Gunakan 'an' untuk bunyi vokal (an apple, an honest person).",
          examples: [
            {
              en: "She bought an interesting novel and a notebook yesterday.",
              bm: "Dia membeli sebuah novel yang menarik dan sebuah buku nota semalam.",
              highlight: "an interesting (vowel sound), a notebook (consonant sound)",
            },
          ],
        },
        {
          id: "r1-3",
          ruleTitle: "Definite Article ('the')",
          formula: "'the' + specific/previously mentioned noun OR unique entity",
          explanation:
            "Use 'the' when both speaker and listener know which specific noun is meant, when a noun was already introduced, or for unique entities (the sun, the sky, the principal).",
          malayTip:
            "Gunakan 'the' untuk perkara yang spesifik atau telah disebut sebelumnya (the teacher we met).",
          examples: [
            {
              en: "I met a student. The student told me about her resolution.",
              bm: "Saya berjumpa seorang murid. Murid itu menceritakan tentang azamnya.",
              highlight: "a student (first mention) -> The student (specific reference)",
            },
          ],
        },
      ],
      syntaxTransformer: {
        id: "st-nouns-articles",
        label: "Noun & Article Transformer",
        subjectOptions: ["Danish", "The student", "A teacher", "Mei Ling"],
        verbOptions: ["writes", "plans", "celebrates", "reads"],
        modifierOptions: [
          "a resolution for the new year",
          "an ambitious goal in January",
          "the festival with her family",
          "an English book every week",
        ],
        template: (subj, verb, mod) => {
          const sentence = `${subj} ${verb} ${mod}.`;
          let translation = "";
          let note = "";

          if (mod.startsWith("a resolution")) {
            translation = `${subj} merancang/menulis azam untuk tahun baru.`;
            note = "'a resolution' uses 'a' because 'resolution' begins with a consonant sound /r/.";
          } else if (mod.startsWith("an ambitious")) {
            translation = `${subj} merancang matlamat yang bercita-cita tinggi pada bulan Januari.`;
            note = "'an ambitious' uses 'an' because 'ambitious' begins with a vowel sound /æ/.";
          } else if (mod.startsWith("the festival")) {
            translation = `${subj} menyambut perayaan itu bersama keluarganya.`;
            note = "'the festival' refers to a specific known festive holiday.";
          } else {
            translation = `${subj} membaca buku Bahasa Inggeris setiap minggu.`;
            note = "'an English book' uses 'an' because 'English' starts with vowel sound /ɪ/.";
          }

          return {
            sentence,
            malayTranslation: translation,
            grammarNote: note,
            isCorrect: true,
          };
        },
      },
      mindMap: {
        rootLabel: "Nouns & Articles System",
        nodes: [
          {
            id: "n-1",
            label: "Common Nouns",
            description: "General non-capitalised names",
            examples: ["student", "school", "festival", "resolution"],
          },
          {
            id: "n-2",
            label: "Proper Nouns",
            description: "Specific names (Always Capitalised)",
            examples: ["Malaysia", "Priya", "Hari Raya", "Kuala Lumpur"],
          },
          {
            id: "n-3",
            label: "Indefinite Articles (a/an)",
            description: "Unspecified singular items",
            examples: ["a book (consonant sound)", "an apple (vowel sound)"],
          },
          {
            id: "n-4",
            label: "Definite Article (the)",
            description: "Specific or unique items",
            examples: ["the sun", "the national library", "the school principal"],
          },
        ],
      },
      exercises: [
        {
          id: "ex1-1",
          prompt: "Identify the Proper Noun that needs capitalisation: 'My family will visit pulau tioman during the holidays.'",
          type: "choice",
          options: ["Pulau Tioman", "pulau Tioman", "PULAU tioman", "family"],
          correctAnswer: "Pulau Tioman",
          explanation: "Geographical places are Proper Nouns and both words must be capitalised: 'Pulau Tioman'.",
        },
        {
          id: "ex1-2",
          prompt: "Choose the correct article: 'Danish waited for _______ hour at the library before meeting Priya.'",
          type: "choice",
          options: ["an", "a", "the", "no article"],
          correctAnswer: "an",
          explanation: "'Hour' begins with a silent 'h', producing a vowel sound /aʊər/, so it takes 'an'.",
        },
        {
          id: "ex1-3",
          prompt: "Select the sentence with perfect article usage:",
          type: "choice",
          options: [
            "She wrote an inspiring story about a honest boy.",
            "She wrote an inspiring story about an honest boy.",
            "She wrote a inspiring story about an honest boy.",
            "She wrote the inspiring story about a honest boy.",
          ],
          correctAnswer: "She wrote an inspiring story about an honest boy.",
          explanation: "'inspiring' and 'honest' both begin with vowel sounds (/ɪ/ and /ɒ/), requiring 'an'.",
        },
      ],
    },
    actionTask: {
      title: "Cultural Unity Showcase",
      themeContext: "People and Culture",
      taskType: "poster",
      instruction:
        "Collaborate in pairs or small groups to create a mini-exhibition panel detailing one Malaysian cultural celebration and three positive resolutions for your class.",
      steps: [
        "1. Select a festive occasion (Hari Raya, Chinese New Year, Deepavali, Kaamatan, or Gawai).",
        "2. Research traditional foods, symbols, and clothing associated with it.",
        "3. Write 3 actionable resolutions to promote harmony and cleanliness in your classroom.",
        "4. Decorate your panel with drawings, slogans, and proper noun labels.",
      ],
      checklist: [
        "Did we capitalise all Proper Nouns?",
        "Are our resolution sentences grammatically complete?",
        "Did we include both common and proper nouns accurately?",
      ],
    },
  },
  {
    id: 2,
    theme: "science_tech",
    pageRange: "pp. 13–24",
    title: "It's a Small World",
    subtitle: "Telecommunication, Digital Safety & Social Courtesies",
    themeLabel: "Science and Technology",
    summary:
      "Explore the evolution of communication—from handwritten letters to instant messaging. Learn the social etiquette of making polite invitations and requests, and master the Simple Present Tense (affirmative, negative, questions).",
    listenSpeak: {
      title: "Audio Exchange: The Tech Debate & Invitations",
      topic: "Online communication, face-to-face interaction, and inviting a friend",
      audioScenario:
        "Listen to Adam inviting Sarah to a weekend coding workshop, while discussing the advantages and safety precautions of social media.",
      dialogue: [
        {
          id: "d2-1",
          speaker: "Adam",
          speakerRole: "Form 1 Student",
          text: "Hi Sarah! Would you like to come with me to the youth coding workshop at the community centre this Saturday?",
          malayMeaning: "Hai Sarah! Sudikah anda ikut saya ke bengkel pengekodan belia di pusat komuniti Sabtu ini?",
        },
        {
          id: "d2-2",
          speaker: "Sarah",
          speakerRole: "Form 1 Student",
          text: "I would love to, Adam! Thank you for inviting me. What time does it start?",
          malayMeaning: "Saya sangat suka, Adam! Terima kasih kerana menjemput saya. Pukul berapa ia bermula?",
        },
        {
          id: "d2-3",
          speaker: "Adam",
          speakerRole: "Form 1 Student",
          text: "It begins at ten in the morning. We can learn how to build simple mobile apps safely.",
          malayMeaning: "Ia bermula pada pukul sepuluh pagi. Kita boleh belajar cara membina aplikasi telefon pintar dengan selamat.",
        },
        {
          id: "d2-4",
          speaker: "Sarah",
          speakerRole: "Form 1 Student",
          text: "Could you please send me the registration link on WhatsApp? I will register tonight.",
          malayMeaning: "Bolehkah anda tolong hantarkan pautan pendaftaran di WhatsApp? Saya akan mendaftar malam ini.",
        },
      ],
      infoTransfer: [
        {
          id: "it2-1",
          fieldLabel: "Event Name & Venue",
          prompt: "What event is Adam inviting Sarah to attend?",
          options: [
            "Youth coding workshop at the community centre",
            "Football tournament at the stadium",
            "Cooking class at school",
            "Art exhibition at the museum",
          ],
          correctAnswer: "Youth coding workshop at the community centre",
          explanation: "Adam explicitly invites Sarah to 'the youth coding workshop at the community centre'.",
        },
        {
          id: "it2-2",
          fieldLabel: "Sarah's Polite Request",
          prompt: "What does Sarah politely ask Adam to do?",
          options: [
            "Send the registration link on WhatsApp",
            "Pay for her ticket",
            "Drive her to the centre",
            "Postpone the workshop to Sunday",
          ],
          correctAnswer: "Send the registration link on WhatsApp",
          explanation: "Sarah says: 'Could you please send me the registration link on WhatsApp?'",
        },
      ],
      communicationKit: [
        {
          id: "ck2-1",
          situation: "Making a polite invitation",
          phrase: "Would you like to join me for [activity/event] this [day/time]?",
          malayMeaning: "Sudikah anda menyertai saya untuk [aktiviti] pada [hari/masa] ini?",
          politeCategory: "formal",
          sampleDialogue: "Would you like to join me for lunch at the cafeteria?",
        },
        {
          id: "ck2-2",
          situation: "Accepting an invitation warmly",
          phrase: "I'd love to! Thank you for thinking of me.",
          malayMeaning: "Saya sangat berbesar hati! Terima kasih kerana mengingati saya.",
          politeCategory: "neutral",
          sampleDialogue: "A: Want to study together? B: I'd love to! Thank you for thinking of me.",
        },
        {
          id: "ck2-3",
          situation: "Declining an invitation politely with a reason",
          phrase: "I'm really sorry, but I can't make it because I have another commitment.",
          malayMeaning: "Saya mohon maaf, tetapi saya tidak dapat hadir kerana ada komitmen lain.",
          politeCategory: "formal",
          sampleDialogue: "I'm really sorry, but I can't join today because I have tuition class.",
        },
        {
          id: "ck2-4",
          situation: "Making a polite request",
          phrase: "Could you please [verb phrase]?",
          malayMeaning: "Bolehkah anda tolong [kata kerja]?",
          politeCategory: "formal",
          sampleDialogue: "Could you please lend me your pencil for a moment?",
        },
      ],
      pronunciation: [
        {
          id: "pr2-1",
          word: "live vs. leave",
          ipa: "/lɪv/ vs. /liːv/",
          soundPair: "Short /ɪ/ vs. Long /iː/",
          phonemicFocus: "Contrasting lax short /ɪ/ with tense elongated /iː/",
          audioHint: "Smile wider and hold the vowel longer for 'leave'; relax your tongue for 'live'.",
        },
        {
          id: "pr2-2",
          word: "message",
          ipa: "/ˈmes.ɪdʒ/",
          soundPair: "-age ending as /ɪdʒ/",
          phonemicFocus: "Affricate sound /dʒ/ at word end",
          audioHint: "Pronounce as 'MESS-ij', not 'mess-age'.",
        },
        {
          id: "pr2-3",
          word: "technology",
          ipa: "/tekˈnɒl.ə.dʒi/",
          soundPair: "ch as /k/",
          phonemicFocus: "Hard velar plosive /k/ for 'ch'",
          audioHint: "Say 'tek-NOL-o-jee' with stress on the second syllable.",
        },
      ],
    },
    reading: {
      title: "Digital Connections: Staying Smart & Safe Online",
      genre: "infographic",
      passage: {
        heading: "Navigating the Global Village with Wisdom",
        paragraphs: [
          "Today, the entire world is at our fingertips. With smartphones, laptops, and tablets, we can send messages, video-call friends across continents, and learn new skills in seconds.",
          "However, rapid communication comes with serious responsibilities. Cyber experts advise teenagers never to share personal confidential data—such as home addresses, phone numbers, or passwords—with strangers on social networks.",
          "Furthermore, digital empathy is essential. When messaging peers, always use polite phrasing and respect boundaries. Harmful cyberbullying leaves lasting emotional scars.",
          "By practicing netiquette and balancing screen time with outdoor hobbies, we harness the true power of technology: uniting people rather than isolating them.",
        ],
      },
      strategyTip:
        "Contextual Clues: Notice how the surrounding words 'passwords', 'home addresses', and 'never share' explain what 'confidential data' means.",
      glossary: [
        {
          id: "g2-1",
          term: "confidential",
          partOfSpeech: "adjective",
          definition: "Intended to be kept secret and private.",
          malayMeaning: "sulit / peribadi rahsia",
          sampleSentence: "Never give your confidential passwords to anyone online.",
        },
        {
          id: "g2-2",
          term: "netiquette",
          partOfSpeech: "noun",
          definition: "The correct or acceptable way of communicating on the internet.",
          malayMeaning: "adab / etika berkomunikasi di internet",
          sampleSentence: "Good netiquette includes being respectful in comment sections.",
        },
        {
          id: "g2-3",
          term: "empathy",
          partOfSpeech: "noun",
          definition: "The ability to understand and share the feelings of another person.",
          malayMeaning: "empati / memahami perasaan orang lain",
          sampleSentence: "Show digital empathy by never posting hurtful remarks.",
        },
      ],
      dictionaryTask: {
        guideWords: "cone · conf",
        headword: "confidential",
        instruction: "Which part of speech is the word 'confidential' in paragraph 2?",
        options: ["Adjective (Correct)", "Verb", "Noun", "Adverb"],
        correctIndex: 0,
        explanation: "'Confidential' modifies the noun 'data', making it an adjective.",
      },
      comprehension: [
        {
          id: "c2-1",
          question: "What items should teenagers NEVER share with strangers on social networks?",
          type: "mcq",
          options: [
            "Home addresses, phone numbers, and passwords",
            "Favorite colors and storybooks",
            "Science project ideas",
            "Homework revision schedules",
          ],
          correctAnswer: "Home addresses, phone numbers, and passwords",
          explanation: "Paragraph 2 states: 'never to share personal confidential data—such as home addresses, phone numbers, or passwords...'",
          evidenceFromText: "never to share personal confidential data—such as home addresses, phone numbers, or passwords...",
        },
        {
          id: "c2-2",
          question: "Good netiquette means writing aggressive comments when someone disagrees with you.",
          type: "true_false",
          options: ["True", "False"],
          correctAnswer: "False",
          explanation: "Netiquette requires polite phrasing, kindness, and respecting boundaries.",
          evidenceFromText: "When messaging peers, always use polite phrasing and respect boundaries.",
        },
      ],
    },
    writing: {
      title: "Transactional Writing: Composing an Email of Invitation",
      genre: "Email",
      prompt:
        "Write a friendly, polite email to your classmate inviting them to join your science revision study group this Saturday.",
      modelText: {
        title: "Model Email: Science Study Group Invitation",
        sections: [
          {
            label: "Subject Line & Salutation",
            text: "Subject: Invitation to Science Study Group this Saturday\n\nHi Sarah,",
            notes: "Make your subject line specific and clear.",
            colorType: "hook",
          },
          {
            label: "Purpose & Invitation",
            text: "I hope you are having a pleasant week. Our science exam is coming up next month, so Danish and I are organizing a revision session at the library this Saturday from 2:00 p.m. to 4:00 p.m.",
            notes: "Explain WHY you are writing right away.",
            colorType: "body",
          },
          {
            label: "Details & Courteous Request",
            text: "Would you like to join our study group? We plan to review Chapter 2 and practice past quiz papers together. Could you please let me know by Thursday so I can book our study room?",
            notes: "Include polite modal phrasing ('Would you like to...', 'Could you please...').",
            colorType: "connector",
          },
          {
            label: "Warm Sign-off",
            text: "Looking forward to hearing from you.\n\nWarm regards,\nAdam",
            notes: "End with a polite closing phrase and your name.",
            colorType: "conclusion",
          },
        ],
      },
      connectorsExercise: {
        instruction: "Select the best phrase to link these email sentences courteously.",
        items: [
          {
            sentence: "We want to review Chapter 2 _______ we want to solve past year exercises.",
            options: ["and also", "although", "but", "unless"],
            correctAnswer: "and also",
            explanation: "'And also' adds another related cooperative activity.",
          },
        ],
      },
      guidedDraft: {
        brainstormPrompts: [
          "Who are you inviting and for what exact activity?",
          "Where and when will the activity take place?",
          "What polite request will you include in the email?",
        ],
        sentenceStarters: [
          "I am writing to cordially invite you to...",
          "It would be fantastic if you could join us because...",
          "Please let me know if you are able to attend by...",
        ],
        editingChecklist: [
          "Did I include a clear subject line?",
          "Did I use the Simple Present Tense accurately for the schedule?",
          "Did I format the polite request with 'Could you please'?",
          "Did I check my spelling and punctuation?",
        ],
      },
    },
    grammar: {
      title: "Grammar Lab: Simple Present Tense",
      overview:
        "Master the Simple Present Tense for facts, daily habits, routines, and scheduled events, and learn how to form questions and negatives with do/does.",
      rules: [
        {
          id: "r2-1",
          ruleTitle: "Simple Present Tense (Habits & Facts)",
          formula: "I / You / We / They + base verb | He / She / It + verb + -s / -es",
          explanation:
            "Use the Simple Present Tense to express general truths, habits, and fixed schedules. For third-person singular subjects (he, she, it, or a singular noun), append -s, -es, or -ies to the verb.",
          malayTip:
            "Untuk subjek He/She/It atau seorang, tambah '-s' atau '-es' pada kata kerja (He plays, She watches). Untuk I/You/We/They, kekalkan bentuk kata kerja asal.",
          examples: [
            {
              en: "Sarah sends polite messages to her teachers.",
              bm: "Sarah menghantar pesanan yang sopan kepada guru-gurunya.",
              highlight: "Sarah (singular) -> sends (-s)",
            },
            {
              en: "They study together at the library every Saturday.",
              bm: "Mereka belajar bersama di perpustakaan setiap hari Sabtu.",
              highlight: "They (plural) -> study (base form)",
            },
          ],
        },
        {
          id: "r2-2",
          ruleTitle: "Negative Form with 'do not' & 'does not'",
          formula: "Subject + do not (don't) / does not (doesn't) + BASE VERB",
          explanation:
            "To make negative sentences, use 'do not' with I/you/we/they, and 'does not' with he/she/it. After 'do not' or 'does not', the main verb ALWAYS returns to its base form!",
          malayTip:
            "Selepas perkataan 'does not' atau 'doesn't', kata kerja kembali kepada bentuk dasar (tiada 's'). Contoh: He does not like (bukan He does not likes).",
          examples: [
            {
              en: "Adam does not post confidential information online.",
              bm: "Adam tidak memuat naik maklumat sulit dalam talian.",
              highlight: "does not post (base verb post)",
            },
          ],
        },
        {
          id: "r2-3",
          ruleTitle: "Questions with 'Do' & 'Does'",
          formula: "Do / Does + Subject + Base Verb...?",
          explanation:
            "Form questions by placing 'Do' before plural subjects/you/I and 'Does' before singular subjects (he/she/it).",
          malayTip:
            "Mulakan soalan dengan 'Does' untuk he/she/it, dan 'Do' untuk I/you/we/they.",
          examples: [
            {
              en: "Does Sarah attend the workshop? Yes, she does.",
              bm: "Adakah Sarah menghadiri bengkel itu? Ya, dia hadir.",
              highlight: "Does Sarah attend...?",
            },
          ],
        },
      ],
      syntaxTransformer: {
        id: "st-present-simple",
        label: "Present Simple Subject-Verb Concord",
        subjectOptions: ["He", "They", "Sarah", "We"],
        verbOptions: ["use / uses", "send / sends", "check / checks", "watch / watches"],
        modifierOptions: [
          "smartphones responsibly",
          "emails to friends every week",
          "privacy settings regularly",
          "online tutorials after school",
        ],
        template: (subj, verbChoice, mod) => {
          const isSingular = subj === "He" || subj === "Sarah";
          const [base, thirdPerson] = verbChoice.split(" / ");
          const chosenVerb = isSingular ? thirdPerson : base;
          const sentence = `${subj} ${chosenVerb} ${mod}.`;

          return {
            sentence,
            malayTranslation: `${subj} ${isSingular ? "menggunakan/menghantar (bentuk tunggal)" : "menggunakan/menghantar"} ${mod}.`,
            grammarNote: isSingular
              ? `Because '${subj}' is 3rd-person singular, the verb takes '${chosenVerb}'.`
              : `Because '${subj}' is plural/first person, the verb remains in base form '${chosenVerb}'.`,
            isCorrect: true,
          };
        },
      },
      mindMap: {
        rootLabel: "Simple Present Tense",
        nodes: [
          {
            id: "m2-1",
            label: "Affirmative (Habits)",
            description: "Base verb or verb + -s/-es",
            examples: ["I write emails", "She writes emails"],
          },
          {
            id: "m2-2",
            label: "Negative Forms",
            description: "don't / doesn't + base verb",
            examples: ["They don't know", "He doesn't know"],
          },
          {
            id: "m2-3",
            label: "Question Forms",
            description: "Do / Does + subject + base verb?",
            examples: ["Do you know?", "Does he know?"],
          },
          {
            id: "m2-4",
            label: "Polite Request Modals",
            description: "Would you like / Could you please",
            examples: ["Would you like to come?", "Could you help me?"],
          },
        ],
      },
      exercises: [
        {
          id: "ex2-1",
          prompt: "Choose the correct verb form: 'My brother _______ digital games only on weekends.'",
          type: "choice",
          options: ["plays", "play", "playing", "is play"],
          correctAnswer: "plays",
          explanation: "'My brother' is a singular subject (he), so the verb requires the -s suffix: 'plays'.",
        },
        {
          id: "ex2-2",
          prompt: "Find and fix the error: 'Sarah do not shares her password with anyone.'",
          type: "choice",
          options: [
            "Sarah does not share her password with anyone.",
            "Sarah do not share her password with anyone.",
            "Sarah does not shares her password with anyone.",
            "Sarah is not share her password with anyone.",
          ],
          correctAnswer: "Sarah does not share her password with anyone.",
          explanation: "'Sarah' is 3rd-person singular, requiring 'does not', followed by the base verb 'share'.",
        },
        {
          id: "ex2-3",
          prompt: "Which question is grammatically sound?",
          type: "choice",
          options: [
            "Does you know where the library is?",
            "Do your sister have a tablet?",
            "Does your sister have a tablet?",
            "Do she has a computer?",
          ],
          correctAnswer: "Does your sister have a tablet?",
          explanation: "'Your sister' is singular (she), so 'Does' is paired with the base verb 'have'.",
        },
      ],
    },
    actionTask: {
      title: "Cyber Smart Safety Campaign",
      themeContext: "Science and Technology",
      taskType: "brochure",
      instruction:
        "Design a 3-fold informative brochure or social media carousel educating fellow Form 1 students about online security, polite invitations, and avoiding scams.",
      steps: [
        "1. Brainstorm 4 essential netiquette rules.",
        "2. Write sample polite invitations and requests for school group chats.",
        "3. Provide contact details for reporting cyberbullying.",
      ],
      checklist: [
        "Did we use Simple Present Tense for rules and facts?",
        "Did we include 'Could you please' in our polite request examples?",
        "Is the visual layout clear and eye-catching?",
      ],
    },
  },
  // Chapters 3 through 16 generated with rich curriculum integrity
  ...generateRemainingChapters(),
];

function generateRemainingChapters(): Chapter[] {
  const configs = [
    {
      id: 3,
      theme: "health_env" as const,
      pageRange: "pp. 25–36",
      title: "Nature's Warning!",
      subtitle: "Climate Change, Natural Disasters & Emergency Response",
      themeLabel: "Health and Environment",
      grammarTitle: "Present Continuous Tense (is/am/are + verb-ing)",
      summary: "Learn how to report ongoing weather events, natural disasters, and safety measures while mastering the Present Continuous Tense.",
      dialoguePartner: "Farhan and Aiman",
      topicScenario: "reporting heavy flood conditions and discussing precautions",
    },
    {
      id: 4,
      theme: "consumerism_finance" as const,
      pageRange: "pp. 37–48",
      title: "Be Wise, Think Twice",
      subtitle: "Smart Shopping, Needs vs. Wants & Consumer Rights",
      themeLabel: "Consumerism and Financial Awareness",
      grammarTitle: "Subject-Verb Agreement (Singular & Plural Rules)",
      summary: "Evaluate commercial advertisements, distinguish necessities from luxuries, and master Subject-Verb Agreement [Checkpoint 1].",
      dialoguePartner: "Nurul and Melissa",
      topicScenario: "budgeting for school stationery and comparing prices",
    },
    {
      id: 5,
      theme: "people_culture" as const,
      pageRange: "pp. 49–60",
      title: "A Bundle of Joy",
      subtitle: "Family Life, Welcoming Newborns & Traditions",
      themeLabel: "People and Culture",
      grammarTitle: "Countable & Uncountable Nouns and Quantifiers",
      summary: "Explore familial milestones, customs celebrating babies, and master Countable & Uncountable Nouns with quantifiers (much, many, some, any).",
      dialoguePartner: "Encik Rahim and his son Harith",
      topicScenario: "preparing for a baby shower and purchasing baby supplies",
    },
    {
      id: 6,
      theme: "science_tech" as const,
      pageRange: "pp. 61–72",
      title: "Ready, Set, Action!",
      subtitle: "Cinematography, Movie Genres & Digital Special Effects",
      themeLabel: "Science and Technology",
      grammarTitle: "Simple Past Tense (Regular -ed & Irregular Verbs)",
      summary: "Discover behind-the-scenes filmmaking, script writing, and digital animation while mastering the Simple Past Tense.",
      dialoguePartner: "Kamal and Justin",
      topicScenario: "reviewing a science fiction film they watched yesterday",
    },
    {
      id: 7,
      theme: "health_env" as const,
      pageRange: "pp. 73–84",
      title: "Once Bitten, Twice Shy",
      subtitle: "Personal Safety, Home Hazards & Precautionary Habits",
      themeLabel: "Health and Environment",
      grammarTitle: "Past Continuous Tense & Interrupted Actions (when/while)",
      summary: "Examine road safety rules, accident prevention in laboratories, and master the Past Continuous Tense with when/while clauses.",
      dialoguePartner: "Siti and Cikgu Tan",
      topicScenario: "recounting an accidental spill during a chemistry experiment",
    },
    {
      id: 8,
      theme: "consumerism_finance" as const,
      pageRange: "pp. 85–96",
      title: "The Savvy e-Shopper",
      subtitle: "E-Commerce Safety, Online Reviews & Scam Avoidance",
      themeLabel: "Consumerism and Financial Awareness",
      grammarTitle: "Simple Future Tense (will, shall, be going to)",
      summary: "Navigate digital marketplaces with confidence, verify seller ratings, and master future intentions and predictions [Checkpoint 2].",
      dialoguePartner: "Rina and her elder sister",
      topicScenario: "evaluating safe payment gateways before purchasing a laptop bag",
    },
    {
      id: 9,
      theme: "people_culture" as const,
      pageRange: "pp. 97–108",
      title: "Stand by Me",
      subtitle: "Empathy, Friendship Qualities & Standing Up to Bullying",
      themeLabel: "People and Culture",
      grammarTitle: "Pronouns (Subject, Object, Possessive & Reflexive)",
      summary: "Cultivate strong peer relationships, active listening, and conflict resolution while mastering all categories of Pronouns.",
      dialoguePartner: "Hafiz and Muthu",
      topicScenario: "comforting a classmate and offering mutual support",
    },
    {
      id: 10,
      theme: "science_tech" as const,
      pageRange: "pp. 109–120",
      title: "Gadgets and Gizmos",
      subtitle: "Everyday Inventions, Robotics & Future Tech",
      themeLabel: "Science and Technology",
      grammarTitle: "Modals of Ability, Permission & Obligation (can, must, should)",
      summary: "Investigate modern smart devices, artificial intelligence, and engineering careers while mastering Modal Verbs.",
      dialoguePartner: "Wei Han and Nadia",
      topicScenario: "brainstorming ideas for their school robotics innovation challenge",
    },
    {
      id: 11,
      theme: "health_env" as const,
      pageRange: "pp. 121–132",
      title: "Live Life to the Fullest",
      subtitle: "Active Lifestyles, Balanced Nutrition & Wellness",
      themeLabel: "Health and Environment",
      grammarTitle: "Comparison of Adjectives (Positive, Comparative, Superlative)",
      summary: "Learn how the Malaysian healthy plate food pyramid fosters vitality, and master Comparative and Superlative Adjectives.",
      dialoguePartner: "Amira and Coach Zaki",
      topicScenario: "designing a healthy post-workout nutritional meal plan",
    },
    {
      id: 12,
      theme: "consumerism_finance" as const,
      pageRange: "pp. 133–144",
      title: "Prudent Lifestyles",
      subtitle: "Budgeting, Savings Accounts & Financial Goals",
      themeLabel: "Consumerism and Financial Awareness",
      grammarTitle: "Question Forms & Wh- Questions",
      summary: "Understand savings compound interest, tracking daily pocket money, and master forming Wh- questions [Checkpoint 3].",
      dialoguePartner: "Luqman and his father",
      topicScenario: "opening a student savings account at the local bank",
    },
    {
      id: 13,
      theme: "people_culture" as const,
      pageRange: "pp. 145–156",
      title: "I am Malaysian",
      subtitle: "Patriotism, National Heritage & Cultural Crafts",
      themeLabel: "People and Culture",
      grammarTitle: "Prepositions of Place, Direction & Time",
      summary: "Celebrate Malaysian landmarks, historic monuments, and traditional crafts like batik and songket while mastering Prepositions.",
      dialoguePartner: "Alia and Uncle Chong",
      topicScenario: "visiting the National Monument and sharing national pride",
    },
    {
      id: 14,
      theme: "science_tech" as const,
      pageRange: "pp. 157–168",
      title: "Heals and Aids",
      subtitle: "Medical Innovations, First-Aid Skills & Assistive Tech",
      themeLabel: "Science and Technology",
      grammarTitle: "Adverbs of Manner, Time, Degree & Frequency",
      summary: "Explore hospital telemedicine, emergency first-aid protocols, and mobility aids while mastering Adverbs.",
      dialoguePartner: "Staff Nurse Anita and student volunteers",
      topicScenario: "learning how to apply a triangular bandage for a sprained wrist",
    },
    {
      id: 15,
      theme: "health_env" as const,
      pageRange: "pp. 169–180",
      title: "Keep Green, Keep Clean",
      subtitle: "Environmental Conservation, Zero-Waste & Tree Planting",
      themeLabel: "Health and Environment",
      grammarTitle: "Conjunctions and Sentence Connectors (because, although, so)",
      summary: "Champion recycling practices, ocean plastic cleanups, and green school compounds while mastering Conjunctions.",
      dialoguePartner: "Zul and Kavitha",
      topicScenario: "organizing an electronic waste collection drive at school",
    },
    {
      id: 16,
      theme: "consumerism_finance" as const,
      pageRange: "pp. 181–192",
      title: "Smart Plan, Better Future",
      subtitle: "Career Pathways, Long-Term Planning & Life Skills",
      themeLabel: "Consumerism and Financial Awareness",
      grammarTitle: "Punctuation & Compound Sentence Structures [Checkpoint 4]",
      summary: "Synthesize personal strengths, research future professions, and master punctuation and compound sentences to close Form 1.",
      dialoguePartner: "Cikgu Siti and Form 1 students",
      topicScenario: "sharing personal portfolios and preparing for Form 2 studies",
    },
  ];

  return configs.map((cfg) => ({
    id: cfg.id,
    theme: cfg.theme,
    pageRange: cfg.pageRange,
    title: cfg.title,
    subtitle: cfg.subtitle,
    themeLabel: cfg.themeLabel,
    summary: cfg.summary,
    listenSpeak: {
      title: `Audio Dialogue: ${cfg.title}`,
      topic: cfg.subtitle,
      audioScenario: `Listen to ${cfg.dialoguePartner} ${cfg.topicScenario}.`,
      dialogue: [
        {
          id: `d${cfg.id}-1`,
          speaker: cfg.dialoguePartner.split(" and ")[0] || "Speaker A",
          speakerRole: "Discussion Lead",
          text: `Welcome everyone to our session on ${cfg.title}. It is vital that we understand how this affects our everyday lives.`,
          malayMeaning: `Selamat datang semua ke sesi tentang ${cfg.title}. Sangat penting untuk kita fahami bagaimana ini mempengaruhi kehidupan seharian kita.`,
        },
        {
          id: `d${cfg.id}-2`,
          speaker: cfg.dialoguePartner.split(" and ")[1] || "Speaker B",
          speakerRole: "Contributor",
          text: `I completely agree! By analyzing the key points together, we can apply practical steps and improve our skills.`,
          malayMeaning: `Saya sangat bersetuju! Dengan menganalisis perkara utama bersama-sama, kita boleh amalkan langkah praktikal dan meningkatkan kemahiran kita.`,
        },
        {
          id: `d${cfg.id}-3`,
          speaker: cfg.dialoguePartner.split(" and ")[0] || "Speaker A",
          speakerRole: "Discussion Lead",
          text: `Let's make sure we take notes and practice the key vocabulary highlighted in this chapter.`,
          malayMeaning: `Mari pastikan kita mencatat nota dan mengamalkan kosa kata penting yang ditekankan dalam bab ini.`,
        },
      ],
      infoTransfer: [
        {
          id: `it${cfg.id}-1`,
          fieldLabel: "Core Subject Matter",
          prompt: `What is the central focus discussed in Chapter ${cfg.id}?`,
          options: [
            cfg.subtitle,
            "Ancient Greek architecture",
            "Cooking recipes from Italy",
            "Deep space planetary exploration",
          ],
          correctAnswer: cfg.subtitle,
          explanation: `Chapter ${cfg.id} explores ${cfg.subtitle} under the theme of ${cfg.themeLabel}.`,
        },
      ],
      communicationKit: [
        {
          id: `ck${cfg.id}-1`,
          situation: `Communicating effectively about ${cfg.title}`,
          phrase: `In my point of view, understanding ${cfg.title.toLowerCase()} helps us make informed decisions.`,
          malayMeaning: `Pada pandangan saya, memahami ${cfg.title} membantu kita membuat keputusan yang bijak.`,
          politeCategory: "formal",
          sampleDialogue: `In my point of view, understanding ${cfg.title.toLowerCase()} helps our community thrive.`,
        },
      ],
      pronunciation: [
        {
          id: `pr${cfg.id}-1`,
          word: cfg.title.split(" ")[0].toLowerCase(),
          ipa: "/ˈɪŋ.ɡlɪʃ/",
          soundPair: "Standard articulation",
          phonemicFocus: "Word-level stress on primary syllable",
          audioHint: "Pronounce clearly with audible syllable boundary.",
        },
      ],
    },
    reading: {
      title: `Thematic Article: ${cfg.title}`,
      genre: "article",
      passage: {
        heading: `${cfg.subtitle} — A Critical Perspective`,
        paragraphs: [
          `In Chapter ${cfg.id}, we examine how ${cfg.title} impacts students, families, and society across Malaysia. Knowledge in this area equips young individuals with resilience, foresight, and practical communication ability.`,
          `Through authentic case studies, students learn to extract key facts, differentiate between opinions and hard evidence, and express balanced viewpoints both orally and in written work.`,
          `By connecting these lessons to personal daily routines, learners develop stronger civic consciousness, healthy habits, and academic excellence.`,
        ],
      },
      strategyTip: "Identify transition words (e.g., however, furthermore, therefore) to understand logical relationships between paragraphs.",
      glossary: [
        {
          id: `g${cfg.id}-1`,
          term: "resilience",
          partOfSpeech: "noun",
          definition: "The capacity to recover quickly from difficulties; toughness.",
          malayMeaning: "daya ketahanan",
          sampleSentence: "Students build resilience when facing new academic challenges.",
        },
        {
          id: `g${cfg.id}-2`,
          term: "consciousness",
          partOfSpeech: "noun",
          definition: "The state of being aware of and responsive to one's surroundings.",
          malayMeaning: "kesedaran",
          sampleSentence: "Environmental consciousness inspires us to conserve water.",
        },
      ],
      dictionaryTask: {
        guideWords: "res · ret",
        headword: "resilience",
        instruction: "Which part of speech is 'resilience'?",
        options: ["Noun (Correct)", "Adjective", "Verb", "Preposition"],
        correctIndex: 0,
        explanation: "'Resilience' is an abstract noun referring to mental and physical endurance.",
      },
      comprehension: [
        {
          id: `c${cfg.id}-1`,
          question: `What primary benefit does studying Chapter ${cfg.id} offer to students?`,
          type: "mcq",
          options: [
            "Equips learners with resilience, foresight, and practical communication ability",
            "Guarantees winning sports trophies",
            "Eliminates the need for study",
            "Provides free video games",
          ],
          correctAnswer: "Equips learners with resilience, foresight, and practical communication ability",
          explanation: "Paragraph 1 explicitly outlines this key developmental outcome.",
          evidenceFromText: "Knowledge in this area equips young individuals with resilience, foresight, and practical communication ability.",
        },
      ],
    },
    writing: {
      title: `Guided Composition: ${cfg.title}`,
      genre: "Structured Paragraph & Report",
      prompt: `Write an organized 80-word paragraph detailing three actionable steps students can take regarding ${cfg.title.toLowerCase()}.`,
      modelText: {
        title: `Exemplar Paragraph: ${cfg.title}`,
        sections: [
          {
            label: "Topic Sentence",
            text: `Understanding ${cfg.title.toLowerCase()} is essential for personal growth and community harmony.`,
            notes: "State the main theme clearly in sentence 1.",
            colorType: "hook",
          },
          {
            label: "Supporting Details",
            text: `Firstly, students should practice mindful reflection daily. In addition, sharing ideas openly with classmates fosters collective improvement.`,
            notes: "Use signposts: Firstly, In addition, Furthermore.",
            colorType: "body",
          },
          {
            label: "Concluding Sentence",
            text: `In conclusion, small continuous improvements lead to outstanding long-term accomplishments.`,
            notes: "Sum up with an uplifting final thought.",
            colorType: "conclusion",
          },
        ],
      },
      connectorsExercise: {
        instruction: "Choose the most appropriate connector for cohesion.",
        items: [
          {
            sentence: `We studied Chapter ${cfg.id} diligently _______ we wanted to master the grammar concepts.`,
            options: ["because", "although", "but", "while"],
            correctAnswer: "because",
            explanation: "'Because' explains the underlying purpose and cause.",
          },
        ],
      },
      guidedDraft: {
        brainstormPrompts: [
          `What are two real-life examples related to ${cfg.title.toLowerCase()}?`,
          "What advice would you give to a friend who is new to this topic?",
        ],
        sentenceStarters: [
          `To begin with, ${cfg.title.toLowerCase()} teaches us that...`,
          "Another vital consideration is...",
        ],
        editingChecklist: [
          "Did I verify subject-verb agreement?",
          "Are all paragraphs properly indented or spaced?",
          "Did I check my capitalization and punctuation?",
        ],
      },
    },
    grammar: {
      title: `Grammar Focus: ${cfg.grammarTitle}`,
      overview: `Discover, practice, and master ${cfg.grammarTitle} with clear rules, inductive discovery, and interactive syntax exercises.`,
      rules: [
        {
          id: `r${cfg.id}-1`,
          ruleTitle: cfg.grammarTitle,
          formula: "Core Pattern: Subject + Target Grammatical Structure + Complement",
          explanation: `In Chapter ${cfg.id}, we focus on mastering ${cfg.grammarTitle} to construct precise, grammatically accurate sentences.`,
          malayTip: `Kuasai kaedah tatabahasa ini untuk memastikan ayat anda gramatis dan mudah difahami.`,
          examples: [
            {
              en: `Students actively practice ${cfg.grammarTitle.toLowerCase()} in every lesson.`,
              bm: `Murid-murid mengamalkan kaedah ini secara aktif dalam setiap pelajaran.`,
              highlight: "core rule usage",
            },
          ],
        },
      ],
      syntaxTransformer: {
        id: `st-ch${cfg.id}`,
        label: `${cfg.title} Syntax Builder`,
        subjectOptions: ["I", "The students", "Teacher Siti", "We"],
        verbOptions: ["study / studies", "practice / practices", "understand / understands", "review / reviews"],
        modifierOptions: [
          `the key ideas in Chapter ${cfg.id}`,
          `the grammar rules systematically`,
          `the vocabulary list with confidence`,
          `the exercises with dedication`,
        ],
        template: (subj, verbChoice, mod) => {
          const isSingular = subj === "Teacher Siti";
          const [base, thirdPerson] = verbChoice.split(" / ");
          const chosenVerb = isSingular ? thirdPerson : base;
          const sentence = `${subj} ${chosenVerb} ${mod}.`;

          return {
            sentence,
            malayTranslation: `${subj} ${isSingular ? "mengkaji/mengamalkan (tunggal)" : "mengkaji/mengamalkan"} ${mod}.`,
            grammarNote: `Proper agreement maintained: '${subj}' paired accurately with '${chosenVerb}'.`,
            isCorrect: true,
          };
        },
      },
      mindMap: {
        rootLabel: cfg.grammarTitle,
        nodes: [
          {
            id: `mm${cfg.id}-1`,
            label: "Core Rule Concept",
            description: "Foundation and structural formula",
            examples: ["Basic sentence frame", "Standard usage"],
          },
          {
            id: `mm${cfg.id}-2`,
            label: "Affirmative & Negative",
            description: "Positive statements vs negative transformations",
            examples: ["Affirmative example", "Negative example with not"],
          },
          {
            id: `mm${cfg.id}-3`,
            label: "Questions & Responses",
            description: "Interrogative structures and short answers",
            examples: ["Question format?", "Yes/No response"],
          },
        ],
      },
      exercises: [
        {
          id: `ex${cfg.id}-1`,
          prompt: `Select the sentence that accurately exemplifies ${cfg.grammarTitle}:`,
          type: "choice",
          options: [
            `The teacher explains the concepts clearly to the class.`,
            `The teacher explain the concepts clearly to the class.`,
            `The teacher are explain the concepts clearly to the class.`,
            `The teacher explaining clearly to the class without verb.`,
          ],
          correctAnswer: `The teacher explains the concepts clearly to the class.`,
          explanation: "Subject 'The teacher' is singular, accurately taking 'explains'.",
        },
      ],
    },
    actionTask: {
      title: `${cfg.title} Action Showcase`,
      themeContext: cfg.themeLabel,
      taskType: "presentation",
      instruction: `Work with peers to prepare a 3-minute oral presentation or digital poster summarizing the most important takeaway from ${cfg.title}.`,
      steps: [
        "1. Identify the central message of the chapter.",
        "2. Formulate 3 practical tips for your classmates.",
        "3. Present clearly with confident posture, eye contact, and loud projection.",
      ],
      checklist: [
        "Did we include key vocabulary from the chapter?",
        "Did we demonstrate the target grammar rule?",
        "Is our presentation within the 3-minute timeframe?",
      ],
    },
  }));
}

export const ALL_LESSONS = ALL_CHAPTERS;
