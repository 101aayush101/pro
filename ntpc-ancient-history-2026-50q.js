/* Original NTPC Graduate 2026 Ancient History revision practice; not previous-year questions. */
(function(){'use strict';
const D=window.CGL_DATA;if(!D)return;
const ID='ntpc-ancient-history-2026-revision-50q';
if(D.catalog.some(t=>t.id===ID))return;
const questions=[
  {
    "id": "ntpc-ancient-2026-q01",
    "subject": "General Awareness",
    "topic": "Indus Valley",
    "question": "Which Harappan site is noted for a three-part city layout and an extensive reservoir system?",
    "options": [
      "Harappa",
      "Dholavira",
      "Ropar",
      "Alamgirpur"
    ],
    "answer": 1,
    "explanation": "Dholavira in Gujarat has a distinctive urban plan and sophisticated water-storage arrangements."
  },
  {
    "id": "ntpc-ancient-2026-q02",
    "subject": "General Awareness",
    "topic": "Indus Valley",
    "question": "At which Harappan site has evidence of a ploughed agricultural field been found?",
    "options": [
      "Lothal",
      "Kalibangan",
      "Chanhudaro",
      "Banawali"
    ],
    "answer": 1,
    "explanation": "Kalibangan in Rajasthan yielded evidence of a cross-furrowed ploughed field."
  },
  {
    "id": "ntpc-ancient-2026-q03",
    "subject": "General Awareness",
    "topic": "Indus Valley",
    "question": "Which of the following Harappan sites is located in present-day Haryana?",
    "options": [
      "Rakhigarhi",
      "Daimabad",
      "Sutkagendor",
      "Mohenjo-daro"
    ],
    "answer": 0,
    "explanation": "Rakhigarhi is in Hisar district, Haryana."
  },
  {
    "id": "ntpc-ancient-2026-q04",
    "subject": "General Awareness",
    "topic": "Indus Valley",
    "question": "The Great Bath is a prominent structure at which site?",
    "options": [
      "Harappa",
      "Dholavira",
      "Mohenjo-daro",
      "Lothal"
    ],
    "answer": 2,
    "explanation": "The Great Bath is part of the citadel area at Mohenjo-daro."
  },
  {
    "id": "ntpc-ancient-2026-q05",
    "subject": "General Awareness",
    "topic": "Indus Valley",
    "question": "Which material was NOT generally used to make tools in the mature Harappan civilisation?",
    "options": [
      "Copper",
      "Bronze",
      "Stone",
      "Iron"
    ],
    "answer": 3,
    "explanation": "Mature Harappan communities used copper, bronze and stone; widespread iron use came later."
  },
  {
    "id": "ntpc-ancient-2026-q06",
    "subject": "General Awareness",
    "topic": "Indus Valley",
    "question": "Which pair of Harappan site and present-day state is correctly matched?",
    "options": [
      "Lothal—Rajasthan",
      "Kalibangan—Gujarat",
      "Dholavira—Gujarat",
      "Rakhigarhi—Punjab"
    ],
    "answer": 2,
    "explanation": "Dholavira is on Khadir island in Gujarat's Kutch region."
  },
  {
    "id": "ntpc-ancient-2026-q07",
    "subject": "General Awareness",
    "topic": "Indus Valley",
    "question": "The Harappan script is best described as:",
    "options": [
      "Completely deciphered",
      "Primarily written in Brahmi",
      "Still undeciphered",
      "Written in Sanskrit"
    ],
    "answer": 2,
    "explanation": "The script found on seals and other objects remains undeciphered."
  },
  {
    "id": "ntpc-ancient-2026-q08",
    "subject": "General Awareness",
    "topic": "Vedic Age",
    "question": "Which Vedic text contains the Purusha Sukta hymn?",
    "options": [
      "Rigveda",
      "Samaveda",
      "Atharvaveda",
      "Shatapatha Brahmana"
    ],
    "answer": 0,
    "explanation": "The Purusha Sukta is Rigveda 10.90."
  },
  {
    "id": "ntpc-ancient-2026-q09",
    "subject": "General Awareness",
    "topic": "Vedic Age",
    "question": "Which two assemblies are frequently discussed in connection with early Vedic political life?",
    "options": [
      "Sabha and Samiti",
      "Gana and Sangha",
      "Ura and Nadu",
      "Mantri and Parishad"
    ],
    "answer": 0,
    "explanation": "Sabha and Samiti are assemblies mentioned in Vedic texts."
  },
  {
    "id": "ntpc-ancient-2026-q10",
    "subject": "General Awareness",
    "topic": "Vedic Age",
    "question": "The Painted Grey Ware culture is most commonly associated with which broad period in north India?",
    "options": [
      "Mature Harappan",
      "Later Vedic",
      "Early medieval",
      "Mauryan"
    ],
    "answer": 1,
    "explanation": "Painted Grey Ware sites are often associated with the later Vedic period in the upper Gangetic region."
  },
  {
    "id": "ntpc-ancient-2026-q11",
    "subject": "General Awareness",
    "topic": "Vedic Age",
    "question": "Which Veda primarily consists of melodies and chants used in rituals?",
    "options": [
      "Rigveda",
      "Samaveda",
      "Atharvaveda",
      "Yajurveda"
    ],
    "answer": 1,
    "explanation": "Samaveda arranges verses chiefly for ritual chanting and singing."
  },
  {
    "id": "ntpc-ancient-2026-q12",
    "subject": "General Awareness",
    "topic": "Vedic Age",
    "question": "In Vedic literature, 'Bali' initially referred mainly to:",
    "options": [
      "A type of weapon",
      "A voluntary offering or tribute",
      "A fortification",
      "A Buddhist monastery"
    ],
    "answer": 1,
    "explanation": "Bali was an offering or tribute; it developed into a more regular levy in later political systems."
  },
  {
    "id": "ntpc-ancient-2026-q13",
    "subject": "General Awareness",
    "topic": "Vedic Age",
    "question": "Which pair is correctly matched?",
    "options": [
      "Gargi—Vedic philosophical debates",
      "Panini—Arthashastra",
      "Patanjali—Ashtadhyayi",
      "Kautilya—Mahabhashya"
    ],
    "answer": 0,
    "explanation": "Gargi appears in the Brihadaranyaka Upanishad as a participant in philosophical discussion."
  },
  {
    "id": "ntpc-ancient-2026-q14",
    "subject": "General Awareness",
    "topic": "Buddhism and Jainism",
    "question": "The Second Buddhist Council is traditionally associated with:",
    "options": [
      "Rajagriha",
      "Vaishali",
      "Kashmir",
      "Pataliputra"
    ],
    "answer": 1,
    "explanation": "Buddhist accounts place the Second Council at Vaishali."
  },
  {
    "id": "ntpc-ancient-2026-q15",
    "subject": "General Awareness",
    "topic": "Buddhism and Jainism",
    "question": "Which Buddhist text contains dialogues between King Milinda and Nagasena?",
    "options": [
      "Digha Nikaya",
      "Milinda Panha",
      "Mahavamsa",
      "Lalitavistara"
    ],
    "answer": 1,
    "explanation": "The Milinda Panha presents questions of Menander (Milinda) and answers of Nagasena."
  },
  {
    "id": "ntpc-ancient-2026-q16",
    "subject": "General Awareness",
    "topic": "Buddhism and Jainism",
    "question": "Which of the following is NOT one of the Four Noble Truths?",
    "options": [
      "Suffering exists",
      "Craving contributes to suffering",
      "Suffering can cease",
      "Vedic sacrifice is necessary for liberation"
    ],
    "answer": 3,
    "explanation": "The Four Noble Truths concern suffering, its origin, its cessation and the path to cessation."
  },
  {
    "id": "ntpc-ancient-2026-q17",
    "subject": "General Awareness",
    "topic": "Buddhism and Jainism",
    "question": "In Jain tradition, Parshvanatha is recognised as the:",
    "options": [
      "21st Tirthankara",
      "22nd Tirthankara",
      "23rd Tirthankara",
      "24th Tirthankara"
    ],
    "answer": 2,
    "explanation": "Parshvanatha is the 23rd Tirthankara; Mahavira is the 24th."
  },
  {
    "id": "ntpc-ancient-2026-q18",
    "subject": "General Awareness",
    "topic": "Buddhism and Jainism",
    "question": "What is the correct combination of the Buddhist Three Jewels (Triratna)?",
    "options": [
      "Buddha, Dhamma, Sangha",
      "Ahimsa, Satya, Aparigraha",
      "Karma, Jnana, Bhakti",
      "Brahma, Vishnu, Shiva"
    ],
    "answer": 0,
    "explanation": "Buddhists take refuge in the Buddha, his teaching (Dhamma) and the Sangha."
  },
  {
    "id": "ntpc-ancient-2026-q19",
    "subject": "General Awareness",
    "topic": "Buddhism and Jainism",
    "question": "The Jain principle of 'anekantavada' most closely expresses:",
    "options": [
      "Absolute political sovereignty",
      "Many-sidedness of reality",
      "Worship of a single deity",
      "A monastic taxation system"
    ],
    "answer": 1,
    "explanation": "Anekantavada teaches that reality can be approached from multiple standpoints."
  },
  {
    "id": "ntpc-ancient-2026-q20",
    "subject": "General Awareness",
    "topic": "Buddhism and Jainism",
    "question": "Which site is traditionally identified with the Buddha's first sermon?",
    "options": [
      "Kushinagar",
      "Bodh Gaya",
      "Sarnath",
      "Lumbini"
    ],
    "answer": 2,
    "explanation": "The first sermon is traditionally associated with the Deer Park at Sarnath."
  },
  {
    "id": "ntpc-ancient-2026-q21",
    "subject": "General Awareness",
    "topic": "Buddhism and Jainism",
    "question": "Which Buddhist council is traditionally associated with the reign of Ashoka?",
    "options": [
      "First",
      "Second",
      "Third",
      "Fourth under Kanishka"
    ],
    "answer": 2,
    "explanation": "Theravada tradition associates the Third Buddhist Council at Pataliputra with Ashoka."
  },
  {
    "id": "ntpc-ancient-2026-q22",
    "subject": "General Awareness",
    "topic": "Mahajanapadas and Magadha",
    "question": "Which one is absent from the standard list of sixteen Mahajanapadas in the Anguttara Nikaya?",
    "options": [
      "Anga",
      "Vajji",
      "Kalinga",
      "Malla"
    ],
    "answer": 2,
    "explanation": "Kalinga is not among the sixteen listed in the Anguttara Nikaya."
  },
  {
    "id": "ntpc-ancient-2026-q23",
    "subject": "General Awareness",
    "topic": "Mahajanapadas and Magadha",
    "question": "The early capital of Magadha before Pataliputra was:",
    "options": [
      "Rajagriha",
      "Taxila",
      "Kaushambi",
      "Ujjayini"
    ],
    "answer": 0,
    "explanation": "Rajagriha (Rajgir) was Magadha's early capital."
  },
  {
    "id": "ntpc-ancient-2026-q24",
    "subject": "General Awareness",
    "topic": "Mahajanapadas and Magadha",
    "question": "Which ruler of Magadha is associated with annexing Anga?",
    "options": [
      "Bimbisara",
      "Chandragupta Maurya",
      "Ashoka",
      "Kanishka"
    ],
    "answer": 0,
    "explanation": "Bimbisara of the Haryanka dynasty is associated with the conquest of Anga."
  },
  {
    "id": "ntpc-ancient-2026-q25",
    "subject": "General Awareness",
    "topic": "Mahajanapadas and Magadha",
    "question": "Which pair of Mahajanapada and capital is correctly matched?",
    "options": [
      "Vatsa—Kaushambi",
      "Avanti—Vaishali",
      "Kosala—Ujjayini",
      "Gandhara—Rajagriha"
    ],
    "answer": 0,
    "explanation": "Kaushambi was the capital of Vatsa; Ujjayini was a centre of Avanti."
  },
  {
    "id": "ntpc-ancient-2026-q26",
    "subject": "General Awareness",
    "topic": "Mahajanapadas and Magadha",
    "question": "Alexander's troops refused to advance farther east beyond which river?",
    "options": [
      "Jhelum",
      "Chenab",
      "Beas",
      "Ravi"
    ],
    "answer": 2,
    "explanation": "In 326 BCE his troops declined to cross the Hyphasis (Beas) River."
  },
  {
    "id": "ntpc-ancient-2026-q27",
    "subject": "General Awareness",
    "topic": "Mauryan Empire",
    "question": "Which Greek ambassador is associated with a work titled Indica and the Mauryan court?",
    "options": [
      "Megasthenes",
      "Fa-Hien",
      "Strabo",
      "Ptolemy"
    ],
    "answer": 0,
    "explanation": "Megasthenes visited Chandragupta Maurya's court and is associated with Indica."
  },
  {
    "id": "ntpc-ancient-2026-q28",
    "subject": "General Awareness",
    "topic": "Mauryan Empire",
    "question": "Ashoka's remorse after the Kalinga campaign is particularly described in:",
    "options": [
      "Major Rock Edict II",
      "Major Rock Edict V",
      "Major Rock Edict XIII",
      "Pillar Edict VII"
    ],
    "answer": 2,
    "explanation": "Major Rock Edict XIII describes the conquest of Kalinga and Ashoka's remorse."
  },
  {
    "id": "ntpc-ancient-2026-q29",
    "subject": "General Awareness",
    "topic": "Mauryan Empire",
    "question": "Which pillar capital was adopted as India's State Emblem?",
    "options": [
      "Sanchi",
      "Sarnath Lion Capital",
      "Lauriya Nandangarh",
      "Rampurva Bull Capital"
    ],
    "answer": 1,
    "explanation": "India's State Emblem is adapted from the Lion Capital of Ashoka at Sarnath."
  },
  {
    "id": "ntpc-ancient-2026-q30",
    "subject": "General Awareness",
    "topic": "Mauryan Empire",
    "question": "In Ashokan inscriptions, 'Dhamma Mahamattas' were:",
    "options": [
      "Officers tasked with promoting Dhamma",
      "Naval commanders",
      "Royal goldsmiths",
      "Tax-free landholders"
    ],
    "answer": 0,
    "explanation": "Ashoka appointed Dhamma Mahamattas to help administer and promote his policy of Dhamma."
  },
  {
    "id": "ntpc-ancient-2026-q31",
    "subject": "General Awareness",
    "topic": "Mauryan Empire",
    "question": "Which Mauryan ruler is traditionally associated with Bindusara's succession?",
    "options": [
      "Chandragupta Maurya",
      "Ashoka",
      "Brihadratha",
      "Dasharatha"
    ],
    "answer": 1,
    "explanation": "Ashoka succeeded his father Bindusara as Mauryan ruler."
  },
  {
    "id": "ntpc-ancient-2026-q32",
    "subject": "General Awareness",
    "topic": "Mauryan Empire",
    "question": "Which script is used for most Ashokan inscriptions across the subcontinent?",
    "options": [
      "Kharosthi",
      "Brahmi",
      "Grantha",
      "Sharada"
    ],
    "answer": 1,
    "explanation": "Most Ashokan edicts use Brahmi; northwestern inscriptions also use Kharosthi and other scripts."
  },
  {
    "id": "ntpc-ancient-2026-q33",
    "subject": "General Awareness",
    "topic": "Mauryan Empire",
    "question": "The Barabar caves were dedicated by Ashoka to ascetics of which sect?",
    "options": [
      "Ajivikas",
      "Shaivas",
      "Vaishnavas",
      "Sufis"
    ],
    "answer": 0,
    "explanation": "Ashoka's inscriptions record donations of Barabar caves to the Ajivikas."
  },
  {
    "id": "ntpc-ancient-2026-q34",
    "subject": "General Awareness",
    "topic": "Post-Mauryan",
    "question": "The Junagadh inscription of Rudradaman I is especially significant as an early long inscription in:",
    "options": [
      "Pali",
      "Tamil",
      "Classical Sanskrit",
      "Persian"
    ],
    "answer": 2,
    "explanation": "Rudradaman's Junagadh rock inscription is an important early long Sanskrit inscription."
  },
  {
    "id": "ntpc-ancient-2026-q35",
    "subject": "General Awareness",
    "topic": "Post-Mauryan",
    "question": "The Nasik inscription of Gautami Balashri praises:",
    "options": [
      "Kharavela",
      "Gautamiputra Satakarni",
      "Kanishka",
      "Pushyamitra Shunga"
    ],
    "answer": 1,
    "explanation": "Gautami Balashri's inscription eulogises her son Gautamiputra Satakarni."
  },
  {
    "id": "ntpc-ancient-2026-q36",
    "subject": "General Awareness",
    "topic": "Post-Mauryan",
    "question": "The Hathigumpha inscription in Odisha is linked to:",
    "options": [
      "Kharavela",
      "Samudragupta",
      "Harsha",
      "Pulakeshin II"
    ],
    "answer": 0,
    "explanation": "It records the achievements of Kharavela of Kalinga."
  },
  {
    "id": "ntpc-ancient-2026-q37",
    "subject": "General Awareness",
    "topic": "Post-Mauryan",
    "question": "Which school of art shows strong Hellenistic stylistic influence in Buddhist imagery?",
    "options": [
      "Gandhara",
      "Chola bronze",
      "Pala",
      "Vijayanagara"
    ],
    "answer": 0,
    "explanation": "Gandhara sculpture developed in the northwest with Greco-Roman artistic influences."
  },
  {
    "id": "ntpc-ancient-2026-q38",
    "subject": "General Awareness",
    "topic": "Post-Mauryan",
    "question": "The era beginning in 78 CE is traditionally called the:",
    "options": [
      "Vikrama Era",
      "Shaka Era",
      "Gupta Era",
      "Harsha Era"
    ],
    "answer": 1,
    "explanation": "The Shaka era begins in 78 CE; its association with individual rulers is debated."
  },
  {
    "id": "ntpc-ancient-2026-q39",
    "subject": "General Awareness",
    "topic": "Gupta Age",
    "question": "Who composed the Prayaga Prashasti praising Samudragupta?",
    "options": [
      "Harisena",
      "Kalidasa",
      "Banabhatta",
      "Ravikirti"
    ],
    "answer": 0,
    "explanation": "Harisena authored Samudragupta's eulogy on the Allahabad Pillar."
  },
  {
    "id": "ntpc-ancient-2026-q40",
    "subject": "General Awareness",
    "topic": "Gupta Age",
    "question": "The Chinese traveller Faxian visited India during the reign of:",
    "options": [
      "Chandragupta I",
      "Chandragupta II",
      "Kumaragupta I",
      "Skandagupta"
    ],
    "answer": 1,
    "explanation": "Faxian's visit in the early fifth century overlaps the reign of Chandragupta II."
  },
  {
    "id": "ntpc-ancient-2026-q41",
    "subject": "General Awareness",
    "topic": "Gupta Age",
    "question": "The Gupta gold coins showing a ruler playing a veena are associated with:",
    "options": [
      "Samudragupta",
      "Skandagupta",
      "Kumaragupta I",
      "Chandragupta I"
    ],
    "answer": 0,
    "explanation": "Samudragupta issued the celebrated lyrist-type gold coins."
  },
  {
    "id": "ntpc-ancient-2026-q42",
    "subject": "General Awareness",
    "topic": "Gupta Age",
    "question": "Which mathematician-astronomer wrote the Aryabhatiya?",
    "options": [
      "Varahamihira",
      "Brahmagupta",
      "Aryabhata",
      "Bhaskara II"
    ],
    "answer": 2,
    "explanation": "Aryabhata composed Aryabhatiya in 499 CE."
  },
  {
    "id": "ntpc-ancient-2026-q43",
    "subject": "General Awareness",
    "topic": "Gupta Age",
    "question": "Nalanda's early royal patronage is especially associated with which Gupta ruler?",
    "options": [
      "Kumaragupta I",
      "Samudragupta",
      "Chandragupta I",
      "Vishnugupta"
    ],
    "answer": 0,
    "explanation": "Nalanda's foundation is traditionally linked with Kumaragupta I, although its beginnings are debated."
  },
  {
    "id": "ntpc-ancient-2026-q44",
    "subject": "General Awareness",
    "topic": "Gupta Age",
    "question": "Which Gupta ruler is credited with the defeat of the Western Kshatrapas?",
    "options": [
      "Chandragupta II",
      "Samudragupta",
      "Skandagupta",
      "Sri Gupta"
    ],
    "answer": 0,
    "explanation": "Chandragupta II expanded Gupta rule westward by defeating the Western Kshatrapas."
  },
  {
    "id": "ntpc-ancient-2026-q45",
    "subject": "General Awareness",
    "topic": "Sangam, Art and Literature",
    "question": "Which early Tamil text is primarily a work on grammar and poetics?",
    "options": [
      "Manimekalai",
      "Tolkappiyam",
      "Silappadikaram",
      "Purananuru"
    ],
    "answer": 1,
    "explanation": "Tolkappiyam is an early work on Tamil grammar and poetics."
  },
  {
    "id": "ntpc-ancient-2026-q46",
    "subject": "General Awareness",
    "topic": "Sangam, Art and Literature",
    "question": "Which pair of Tamil epic and traditional author is correctly matched?",
    "options": [
      "Silappadikaram—Ilango Adigal",
      "Manimekalai—Kalidasa",
      "Tolkappiyam—Banabhatta",
      "Silappadikaram—Sattanar"
    ],
    "answer": 0,
    "explanation": "Silappadikaram is traditionally attributed to Ilango Adigal; Manimekalai to Sattanar."
  },
  {
    "id": "ntpc-ancient-2026-q47",
    "subject": "General Awareness",
    "topic": "Sangam, Art and Literature",
    "question": "Which Sangam-era dynasty was associated with the emblem of the fish?",
    "options": [
      "Chola",
      "Chera",
      "Pandya",
      "Pallava"
    ],
    "answer": 2,
    "explanation": "The fish emblem is traditionally associated with the Pandyas."
  },
  {
    "id": "ntpc-ancient-2026-q48",
    "subject": "General Awareness",
    "topic": "Sangam, Art and Literature",
    "question": "The fifth-century Ajanta paintings are particularly linked with patronage under:",
    "options": [
      "Vakatakas",
      "Rashtrakutas",
      "Palas",
      "Hoysalas"
    ],
    "answer": 0,
    "explanation": "Major fifth-century phases at Ajanta are associated with Vakataka rule."
  },
  {
    "id": "ntpc-ancient-2026-q49",
    "subject": "General Awareness",
    "topic": "Sangam, Art and Literature",
    "question": "The curved tower (shikhara) with an amalaka is characteristic of which north Indian temple style?",
    "options": [
      "Dravida",
      "Nagara",
      "Vesara only",
      "Indo-Islamic"
    ],
    "answer": 1,
    "explanation": "A curvilinear shikhara crowned by an amalaka is a characteristic feature of the Nagara tradition."
  },
  {
    "id": "ntpc-ancient-2026-q50",
    "subject": "General Awareness",
    "topic": "Sangam, Art and Literature",
    "question": "Arrange the periods in chronological order, earliest to latest: 1. Gupta imperial age; 2. Mahajanapada age; 3. Kushana age; 4. Mauryan age.",
    "options": [
      "2, 4, 3, 1",
      "4, 2, 1, 3",
      "2, 3, 4, 1",
      "3, 2, 4, 1"
    ],
    "answer": 0,
    "explanation": "The broad sequence is Mahajanapadas, Mauryas, Kushanas and Guptas."
  }
];
const test={id:ID,name:'RRB NTPC Graduate 2026 · Ancient History Revision (50Q)',type:'section',subject:'General Awareness',subjectIndex:1,level:'Moderate–Hard · 7/10',minutes:20,marks:50,questionCount:50,pointsPerCorrect:1,penaltyPerWrong:1/3,isRevision:true,isFeaturedPrep:true,topic:'Ancient Indian History',practiceSource:'original-ntpc-2026-revision',sourceNote:'Original exam-oriented revision questions, not official RRB NTPC previous-year questions. Marking uses +1 correct, −1/3 incorrect, and 0 unanswered.'};
const previous=D.getQuestions;
D.getQuestions=t=>t?.id===ID?questions.map(q=>({...q,options:[...q.options]})):previous(t);
D.catalog.unshift(test);
})();
