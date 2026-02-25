/**
 * mindMapTopicData.ts
 * All topic data trees for the multi-page Parmar SSC-style Mind Map PDF.
 * Each page: one central node, branches left & right.
 * Data sourced from Parmar SSC History Notes (28 pages)
 */

export interface RawNode {
    label: string;
    children?: RawNode[];
}

export interface TopicPage {
    /** Short label shown in BIG text inside the central box */
    centerLabel: string;
    /** Subtitle shown in the dark band at bottom of central box */
    centerSub: string;
    /** Branches placed on the RIGHT side */
    right: RawNode[];
    /** Branches placed on the LEFT side */
    left: RawNode[];
}

// ─────────────────────────────────────────────────────────────
// PAGE 1 — Stone Age
// ─────────────────────────────────────────────────────────────
export const PAGE_STONE_AGE: TopicPage = {
    centerLabel: 'Stone Age',
    centerSub: 'Prehistoric India',
    right: [
        {
            label: 'Paleolithic (5lakh - 10k BC)',
            children: [
                {
                    label: 'Lower / Early Paleolithic (5lakh - 50k BC)',
                    children: [
                        { label: 'Soan/Sohan - Punjab' },
                        { label: 'Belan Valley - Uttar Pradesh (Cave / Rock Shelter)' },
                        { label: 'Didwana - Rajasthan' },
                        { label: 'Nevasa - Maharashtra' },
                        { label: 'Hunasagi/Hungsi - Karnataka' },
                        { label: 'Pahalagam - Kashmir' },
                        { label: 'Patne - Maharashtra (1st time Ostrich evidence)' },
                    ],
                },
                {
                    label: 'Middle Paleolithic (50k - 40k BC)',
                    children: [
                        { label: 'FLAKE technology' },
                        { label: 'Hunting & Gathering food' },
                    ],
                },
                {
                    label: 'Upper Paleolithic (40k - 10k BC)',
                    children: [
                        { label: 'Last Phase of Pleistocene' },
                        { label: 'Appearance of Homosapiens' },
                        { label: 'Use Flint stone' },
                        {
                            label: 'Sites',
                            children: [
                                { label: 'Inamgaon & Nevasa - Maharashtra' },
                                { label: 'Didwana - Rajasthan' },
                                { label: 'Bhimbetka - Madhya Pradesh (Cave/Rock shelter)' },
                            ],
                        },
                        { label: 'Skull of Homo Erectus - Hathnora (MP near Narmada)' },
                        { label: 'V. S. Wakankar discovered Bhimbetka rock caves in 1957' },
                        { label: 'Archibald Campbell - first to identify/discover few rock paintings in India' },
                    ],
                },
            ],
        },
        {
            label: 'Mesolithic (12K - 10k BC)',
            children: [
                { label: 'Late stone age / Microlithic Period' },
                { label: 'Warm climate; increased flora & fauna' },
                { label: 'Use Fire & Small stone tools' },
                { label: 'Sites: Langhnaj - Mehsana, Gujarat' },
                { label: 'Sandanakallu - Karnataka' },
                { label: 'Bhimbetka - Bhopal, Madhya Pradesh' },
                { label: 'Chopani Mando - Allahabad, Uttar Pradesh' },
                { label: 'Birbhanpur - Burdwan, West Bengal' },
                { label: 'Bagor - Rajasthan (Earliest evidence domestication of Animals)' },
                { label: 'Tuticorin - Southern Tamil Nadu' },
                { label: 'Adamgadh - Madhya Pradesh' },
            ],
        },
    ],
    left: [
        {
            label: 'Neolithic (7k - 1k BC)',
            children: [
                { label: 'Become food Producer' },
                { label: 'People owned Property' },
                { label: 'Bhimbetka - MP (45km of Bhopal) - Art' },
                { label: 'Black & Red in colour Pottery' },
                { label: 'Evidences of houses & crops - Mehrgarh (Baluchistan)' },
                {
                    label: 'Kashmir Valley',
                    children: [
                        { label: 'Burzahom - 16km West from Srinagar, means burial' },
                        { label: 'Domestic dog were buried with his masters' },
                        { label: 'Human lived in lake side in Pit' },
                        { label: 'Gufkral - 41km South-west of Srinagar, means Cave of potter' },
                        { label: 'Weapons of bones' },
                    ],
                },
                { label: 'Bihar - Chirand (Weapon of bones)' },
                {
                    label: 'Karnataka (Millet cultivation)',
                    children: [
                        { label: 'Sangankallu' },
                        { label: 'Brahmagiri' },
                        { label: 'Maski' },
                        { label: 'Piklihal' },
                        { label: 'Hallur' },
                    ],
                },
                { label: 'Koldihwa (Rice Cultivation) - Uttar Pradesh, Allahabad' },
                { label: 'Andhra Pradesh: Budihal, Utnur (earliest site), Nagarjunakonda' },
                { label: 'Around Bhima, Krishna & Tungbadra rivers' },
                { label: 'Tamil Nadu - Paiyampalli & Kaveri' },
                { label: 'Belan valley - Koldihwa & Mahagara' },
                { label: 'Meghalaya - Garo hills' },
                { label: 'Jedeite Stone - Doajali Heading, Assam' },
                { label: '1st human Proto city - Catal Huyuk - in Turkiye' },
            ],
        },
        {
            label: 'Chalcolithics (3.5k - 1k BC)',
            children: [
                {
                    label: 'Facts',
                    children: [
                        { label: '1st metal discovered by human - Copper' },
                        { label: 'Rural Community' },
                        { label: 'Practice URN Burial' },
                        { label: "Didn't know Horse & Burned bricks" },
                    ],
                },
                {
                    label: 'Sites',
                    children: [
                        {
                            label: 'Western Maharashtra (Jorwe civilization)',
                            children: [
                                { label: 'Jorwe' },
                                { label: 'Nevasa' },
                                { label: 'Daimabad' },
                                { label: 'Chandoli' },
                                { label: 'Inamgaon' },
                                { label: 'Nasik' },
                                { label: 'Navdatoli' },
                            ],
                        },
                        {
                            label: 'South-East Rajasthan',
                            children: [
                                { label: 'Ahar (earliest)' },
                                { label: 'Gilund' },
                                { label: 'Banas Valley' },
                            ],
                        },
                        {
                            label: 'West Madhya Pradesh',
                            children: [
                                { label: 'Malwa' },
                                { label: 'Kayatha' },
                                { label: 'Eran' },
                            ],
                        },
                        {
                            label: 'Eastern India',
                            children: [
                                { label: 'Chirand (Bihar)' },
                                { label: 'Burdwan (West Bengal)' },
                                { label: 'Midnapore (West Bengal)' },
                            ],
                        },
                    ],
                },
                {
                    label: 'Pottery',
                    children: [
                        { label: 'Black & Red colored' },
                        { label: 'Ochre Colored' },
                    ],
                },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 2 — Indus Valley Civilization
// ─────────────────────────────────────────────────────────────
export const PAGE_IVC: TopicPage = {
    centerLabel: 'Indus Valley',
    centerSub: 'Civilization (2500-1750 BC)',
    right: [
        {
            label: 'Civilization Timeline',
            children: [
                { label: 'Early Harappan phase - 3000-2600 BC' },
                { label: 'Mature Harappan phase - 2600-1900 BC' },
                { label: 'Late Harappan phase - 1900-1700 BC' },
                { label: 'Named by - John Marshall, Director of ASI' },
                { label: 'Near Indus / Sindhu river' },
            ],
        },
        {
            label: 'Spread',
            children: [
                { label: 'India - Punjab, Haryana, Rajasthan & Western UP' },
                { label: 'Pakistan - Punjab, Sindh & Baluchistan' },
                { label: 'North - Manda (J&K)' },
                { label: 'East - Alamgirpur (UP)' },
                { label: 'West - Sutkagendor (Baluchistan)' },
                { label: 'South - Daimabad (Maharashtra)' },
            ],
        },
        {
            label: 'Town Planning',
            children: [
                { label: 'Town in 2 parts: Citadel / Acropolis & Lower town' },
                { label: 'Grid System' },
                { label: 'Drainage system made with Burnt Bricks' },
                { label: 'Sump/Cesspit - made between drains to clean solid waste' },
                { label: 'Limestone was used for the cover' },
                { label: 'Gabarband / Nala - to store water in Baluchistan' },
                { label: '1st to produce Cotton / Sindon' },
            ],
        },
        {
            label: 'Technology & Craft',
            children: [
                { label: 'Bronze tool found' },
                { label: 'Unaware of Iron' },
                { label: 'Occupation - Textile, Brick layering, Boat making, Bead / Jewellary making' },
                { label: 'Jadeite stone - Daojali Hading (Assam)' },
                { label: 'Gold Ornaments - brought from Karnataka' },
                { label: 'Pottery & Potter wheel found' },
                {
                    label: 'Pashupati Seal',
                    children: [
                        { label: 'Animals: Buffalo, Elephant, Tiger, Deer & Rino/Unicorn (One horned animal)' },
                    ],
                },
            ],
        },
        {
            label: 'Trade',
            children: [
                { label: 'Through evidences of Seals' },
                { label: 'Made of - Steatite & Terracotta' },
                { label: 'Trade with Mesopotamia (Iraq)' },
                { label: 'Evidence - Harappan seals found there' },
                { label: 'Weight measuring - found in 16 multiple' },
                { label: 'Barter system used' },
                { label: 'Also trade Lapis Lazuli (blue stone)' },
                { label: 'Magan (Oman) - Copper' },
                { label: 'Dilmun - Island of Bahrain' },
                { label: 'Meluha - they were Harappan people' },
                { label: 'Rectangular - Harappa; Cylindrical - Mesopotamia; Circular - Bahrain' },
            ],
        },
    ],
    left: [
        {
            label: 'Sites',
            children: [
                {
                    label: 'Harappa',
                    children: [
                        { label: 'Punjab, River: Ravi' },
                        { label: 'Discovered 1921 by Dayaram Sahani' },
                        { label: '6 granaries in each row' },
                        { label: 'Coffin Burial' },
                    ],
                },
                {
                    label: 'Chanhudaro',
                    children: [
                        { label: 'Sindh, River: Indus' },
                        { label: 'Discovered by Gopal Mahamdar' },
                        { label: 'City without Citadel' },
                    ],
                },
                {
                    label: 'Mohenjodaro',
                    children: [
                        { label: 'Sindh, River: Indus' },
                        { label: 'Discovered by R.D. Banerjee' },
                        { label: 'Bronze dancing girl (10.5cm) - Tribhanga Mudra (dance form)' },
                        { label: 'Steatite Bearded man (17.5cm)' },
                        { label: 'Clay figure of Mother goddess' },
                        { label: 'Great Bath & Great Granary' },
                    ],
                },
                {
                    label: 'Lothal',
                    children: [
                        { label: 'Gujarat, River: Bhogava' },
                        { label: 'Ancient port & Dockyard' },
                        { label: 'Terracotta ships' },
                        { label: 'Fire altar' },
                        { label: 'Joint/Double burial' },
                    ],
                },
                {
                    label: 'Kalibanga',
                    children: [
                        { label: 'Rajasthan, River: Ghaggar' },
                        { label: 'Black bangles' },
                        { label: 'Ploughshare, Ploughed field' },
                        { label: 'Each house has own well' },
                        { label: '7 fire alters' },
                    ],
                },
                {
                    label: 'Surkagendor / Sirkotada',
                    children: [
                        { label: 'Coastal areas' },
                        { label: 'One single bone of horse' },
                    ],
                },
                {
                    label: 'Dholavira',
                    children: [
                        { label: 'Gujarat (Kutch)' },
                        { label: 'Divided in 3 Parts' },
                        { label: 'Giant water reservoirs' },
                    ],
                },
                {
                    label: 'Rakhigarhi',
                    children: [
                        { label: 'Haryana, River: Ghaggar' },
                        { label: 'Largest site in India' },
                        { label: 'Terracotta wheels & toys' },
                    ],
                },
                { label: 'Bhirrana - Haryana (Oldest IVC sites)' },
                {
                    label: 'Banawali',
                    children: [
                        { label: 'Haryana, River: Ghaggar' },
                        { label: 'Discovered by R.S. Bisht' },
                        { label: 'Lack of grid Pattern' },
                    ],
                },
                {
                    label: 'Ropar',
                    children: [
                        { label: 'River: Sutlej' },
                        { label: 'Burial with dog' },
                        { label: 'Oval burial pit' },
                    ],
                },
                { label: 'Sanauli - Uttar Pradesh (Extended burial)' },
            ],
        },
        {
            label: 'Script',
            children: [
                { label: 'Script was Pictographic (in drawing form)' },
                { label: 'Boustrophedon script - right to left' },
            ],
        },
        {
            label: 'Religious Practices',
            children: [
                { label: 'Phallus - Male genital organ' },
                { label: 'Yoni - Female genital organ' },
                { label: 'Pashupati, Trees, Animals & Mother Earth' },
                { label: 'Believe in ghosts' },
            ],
        },
        {
            label: 'Domestication of Animals',
            children: [
                { label: 'Aware of Elephants' },
                { label: 'Oxen - Used for ploughing' },
                { label: 'Sheep, Goat, Buffalo, Pig, Bull, Asses & Camel' },
                { label: 'Bones of Boar, Gharial, Deer, Fish & Fowl also found' },
                { label: 'Unaware of Cow & Horse' },
            ],
        },
        {
            label: 'Polity',
            children: [
                { label: 'No temple' },
                { label: 'Trading community dominate' },
                { label: 'May be ruled by Merchant class' },
            ],
        },
        {
            label: 'Pottery',
            children: [
                { label: 'Ochre coloured pottery' },
                { label: 'Black-Red ware pottery' },
                { label: 'Painted-Grey ware pottery' },
            ],
        },
        {
            label: 'Decline',
            children: [
                { label: 'Climate Change' },
                { label: 'Deforestation' },
                { label: 'Excessive Floods' },
                { label: 'Shifting or Drying up of Rivers' },
                { label: 'Foreign invasion' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 3 — Vedic Age
// ─────────────────────────────────────────────────────────────
export const PAGE_VEDIC: TopicPage = {
    centerLabel: 'Vedic Age',
    centerSub: '1500-600 BC',
    right: [
        {
            label: 'Vedas',
            children: [
                { label: 'Oldest text' },
                { label: 'It is Apaurasheya - gifted by God' },
                {
                    label: 'Subdivisions',
                    children: [
                        { label: 'Samhita - collection of Hymns (para Versus)' },
                        { label: 'Brahmanas (end of Vedas) - sacrifices & rituals' },
                        { label: 'Aranyakas - Hermits (live in jungle)' },
                        { label: 'Upanishads / Vedanta - Knowledge gain; total-108; main-10' },
                    ],
                },
                {
                    label: 'Rig Veda',
                    children: [
                        { label: 'Oldest & Largest' },
                        { label: '10 Mandals (2nd-7th made originally)' },
                        { label: '1028 Hymns (recited by Hotri)' },
                        { label: '10600 Verses' },
                        { label: 'Deities - Indra, Vishnu, Varuna' },
                        { label: 'Gayatri Mantra - in 3rd mandal' },
                        { label: 'Lord Soma - in 9th mandal (Lord of Planet)' },
                        { label: 'Somras - energy drink' },
                        { label: 'Dasarajana yuddha - 7th Mandal (Bharat VS 10 kings)' },
                        { label: 'Purush Sukta - in 10th mandal' },
                        { label: 'Brahmans from Mouth; Kshatriya from Arms; Vaishya from Thighs; Shudra from Feet' },
                    ],
                },
                {
                    label: 'Sama Veda',
                    children: [
                        { label: 'Contains Chanting Melodies' },
                        { label: 'Upanishad: Chandogya, Kena' },
                    ],
                },
                {
                    label: 'Yajur Veda',
                    children: [
                        { label: 'In 2 section: Shukla (contains Satapatha) & Krishna - Brahmana (largest)' },
                        { label: 'Upanishad: Brihadaranyaka (oldest), Katha (story of Nachiketa)' },
                    ],
                },
                {
                    label: 'Atharva Veda',
                    children: [
                        { label: 'Veda of magic formulaes' },
                        { label: '20 Khandas' },
                        { label: 'Upanishad: Manduka (Satyameva jayate is taken)' },
                        { label: 'Maha Upanishad - Vasudeva Kutumbkam (whole world is a family)' },
                    ],
                },
            ],
        },
        {
            label: 'Vedangas',
            children: [
                { label: 'Siksha - Study of phonetics' },
                { label: 'Kalpa - Study of practices' },
                { label: 'Vyankaran - Study of grammar' },
                { label: 'Nirukta - Study of etymology' },
                { label: 'Jyoti - Study of light' },
                { label: 'Chhanda - Study of poetic matters' },
            ],
        },
        {
            label: 'School of Philosophy',
            children: [
                { label: 'Samakhya - Kalpna (Oldest)' },
                { label: 'Nyaya - Gautam (Scientific approach)' },
                { label: 'Vaisheshika - Kannada (Atom)' },
                { label: 'Yoga - Patanjali' },
                { label: 'Uttar Mimansa - Badrayana' },
                { label: 'Purva Mimansa - Jamini' },
            ],
        },
    ],
    left: [
        {
            label: 'Early Vedic / Rig Vedic Age (1500-1000 BC)',
            children: [
                {
                    label: 'Old Names',
                    children: [
                        { label: 'Himvanta - Himalaya' },
                        { label: 'Amunjavat - Hindu Kush' },
                        { label: 'Rivers: Indus=Sindhu, Jhelum=Vitasta, Chenab=Askini, Ravi=Purushini, Beas=Bipasha, Sutlej=Shutudri, Saraswati' },
                    ],
                },
                {
                    label: 'Society',
                    children: [
                        { label: '4 Varnas - Brahman, Kshatriya, Vaishya & Shudra (based on Profession)' },
                        { label: 'NO child marriage' },
                        { label: 'Widow remarriage - Niyogya (not allowed)' },
                        { label: 'Patriarchal society' },
                        { label: 'Cow (Aghanya) - Wealth decider (Gomat - wealthy people)' },
                        { label: 'Battle for cow - Gavishthi' },
                    ],
                },
                {
                    label: 'Polity',
                    children: [
                        { label: 'Elective Monarchy - Hereditary' },
                        { label: 'Sabha - Community of privileged' },
                        { label: 'Samiti - Community of common people' },
                        { label: 'Vidhata - Community for religious purpose' },
                        { label: 'Purohit - Priest; Senani - Army Chief; Gramani - Village head' },
                    ],
                },
                {
                    label: 'Religion',
                    children: [
                        { label: 'Worship - Nature: Indra, Pritvi, Agni, Soma, Vayu' },
                        { label: 'Rudra - God of Animals' },
                        { label: 'Aditi - Mother of Gods' },
                        { label: 'Savatri - Gayatri Mantra dedicated to it' },
                        { label: 'No animal worship' },
                    ],
                },
                { label: 'Pottery: Ochre coloured pottery' },
            ],
        },
        {
            label: 'Later Vedic Age (1000-600 BC)',
            children: [
                { label: 'Aryan expanded from Punjab to West UP & Bihar' },
                { label: 'Expansion possible - due to Iron weapon & Horses' },
                {
                    label: 'Agriculture',
                    children: [
                        { label: 'Chief means of livelihood' },
                        { label: 'Virhi - rice' },
                        { label: 'Wooden Ploughshare (rural)' },
                    ],
                },
                {
                    label: 'Polity',
                    children: [
                        { label: 'Start Centralizing' },
                        { label: 'Sabha - Women no longer allowed' },
                        { label: 'Samiti (remained)' },
                        { label: 'Vidatha - Ended' },
                        { label: 'Bali - Voluntary offering to King' },
                    ],
                },
                {
                    label: 'Society (Varna System)',
                    children: [
                        { label: 'Brahmanas - Performed rituals/sacrifices' },
                        { label: 'Kshatriya - Participated in war and protected people' },
                        { label: 'Vaishya - Conduct trade' },
                        { label: 'Shudra - They were servants' },
                        { label: 'Women deteriorated' },
                        { label: 'Gotra (clan) system emerged' },
                    ],
                },
                {
                    label: 'Marriage (8 types)',
                    children: [
                        { label: 'Anulom vivah - boy is from higher caste + girl is from lower caste' },
                        { label: 'Pratiloma vivah - girl is from higher caste + boy is from lower caste' },
                        { label: 'Brahma Vivah - Marriage with same Varna either Vedic rituals' },
                        { label: 'Gandharva Vivah - Love marriage' },
                        { label: 'Daiva Vivah - Father donates his daughter to priest as Dakshina' },
                        { label: 'Arsha Vivah - Token bride price of a cow and Bull were given' },
                        { label: 'Prajapati Vivah - Marriage without dowry' },
                        { label: 'Asur Vivah - Marriage by purchase' },
                        { label: 'Rakshasa Vivah - Marriage by abduction' },
                        { label: 'Paishacha Vivah - forcibly married off' },
                    ],
                },
                { label: 'Pottery: Gray colored Pottery' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 4 — Jainism
// ─────────────────────────────────────────────────────────────
export const PAGE_JAINISM: TopicPage = {
    centerLabel: 'Jainism',
    centerSub: 'Philosophy & Architecture',
    right: [
        {
            label: 'Tirthankara',
            children: [
                { label: 'Total - 24' },
                {
                    label: '1st - Rishabhdeva',
                    children: [
                        { label: 'Founder of Jainism' },
                        { label: 'Birth - Ayodhya' },
                        { label: 'Symbol - Bull' },
                        { label: 'Mentioned in Vedas' },
                    ],
                },
                { label: '22nd - Arishtanevi - Mentioned in Vedas' },
                {
                    label: '23rd - Parshavnath',
                    children: [
                        { label: 'Birth - Varanasi' },
                        { label: 'Symbol - Serpent' },
                    ],
                },
                {
                    label: '24th - Vardhaman Mahavir',
                    children: [
                        { label: 'Main/Real founder' },
                        { label: 'Symbol - Lion' },
                        { label: 'Birth - 540 BC, Kundgram, Vashali, Bihar' },
                        { label: 'Death / Moksh - 468 BC, Pawapuri, Biharsharif, Bihar' },
                        { label: 'Father - Siddhartha, Janatakria clan (Kshatirya)' },
                        { label: 'Mother - Trishla' },
                        { label: 'Wife - Yoshoda' },
                        { label: 'Daughter - Anonja Priadarshni' },
                        { label: '1st Deciple - Jamali (Son-in-law)' },
                        { label: 'Left home - at 30 years old' },
                        { label: 'Makkhali Gosali (Ajivika sect)' },
                        { label: 'Enlightenment / Kaivalya - at 42 years old' },
                        { label: 'Under a Sal tree, Jambikagram, Rijjupalika river' },
                        { label: '1st Sermon - Pava' },
                        { label: 'Also called - Jitendriya & Kevalin (perfectly learned)' },
                    ],
                },
                { label: 'Basadis - Jain Monastery' },
            ],
        },
        {
            label: 'Jain Philosophy',
            children: [
                { label: 'Literature - in Prakrit language' },
                {
                    label: 'Moksh - 3 principles (Triratna)',
                    children: [
                        { label: 'Right Knowledge - Samyaka Jnana' },
                        { label: 'Right Faith - Samyaka Darsana' },
                        { label: 'Right Conduct - Samyaka Charitra' },
                    ],
                },
                {
                    label: '5 Principles of living Vows (Anuvratas)',
                    children: [
                        { label: 'Ahinsa - No violence' },
                        { label: 'Satya - Only speak the truth' },
                        { label: 'Asteya - Do not steal' },
                        { label: 'BrahmaCharya - Sexually monogamous' },
                        { label: 'Aparigraha - Detach from material things, people & place' },
                    ],
                },
            ],
        },
        {
            label: 'Patrons',
            children: [
                { label: 'Chandragupta Maurya' },
                { label: 'Bindusara' },
                { label: 'Bimbisara (Contemporary of Mahavir & Buddha)' },
                { label: 'Ajatsatru' },
            ],
        },
    ],
    left: [
        {
            label: 'Division',
            children: [
                {
                    label: 'Digambar',
                    children: [
                        { label: 'Wear no cloth' },
                        { label: 'Chandragupta Maurya & Bhadrabahu went to Shravanbelgola, Karnataka' },
                        { label: 'Sallekhana - death by fasting' },
                    ],
                },
                {
                    label: 'Shwetambar',
                    children: [
                        { label: 'Wear white cloth' },
                        { label: 'Led by Sthulbhadra' },
                        { label: 'Reason - Famine in Magadha (303BC)' },
                    ],
                },
            ],
        },
        {
            label: 'Council',
            children: [
                {
                    label: '1st - 298 BC',
                    children: [
                        { label: 'Patronised by Bindusar' },
                        { label: '12 Anga compiled' },
                        { label: 'Presided by Sthulbhadra' },
                        { label: 'Digambara boycotted' },
                    ],
                },
                { label: '2nd - 512 AD, Vallabhi, Gujarat' },
            ],
        },
        {
            label: 'Jaina Architecture',
            children: [
                { label: 'Statue of Gomteshwar Bahubali - Shravanbelgola, Karnataka' },
                {
                    label: 'Rock cut Cave Temple',
                    children: [
                        { label: 'Hanthigumpha cave - Kharavela, Odisha' },
                        { label: 'Udaygiri & Khandgiri - Odisha' },
                    ],
                },
                { label: 'Dilwara Jain Temple - Rajasthan (Mt. Abu)' },
                { label: 'Built by - Vastupala brother' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 5 — Buddhism
// ─────────────────────────────────────────────────────────────
export const PAGE_BUDDHISM: TopicPage = {
    centerLabel: 'Buddhism',
    centerSub: 'Life of Gautama Buddha',
    right: [
        {
            label: 'Gautama Buddha',
            children: [
                { label: 'Birth - 563 BC, Lumbini, Nepal' },
                { label: 'Death - 483BC, Kushinagar' },
                { label: 'Father - Suddhodhana (Sakya clan)' },
                { label: 'Mother - Mahamaya (Koliya tribe)' },
                { label: 'Step mother - Mahaprajapati gautmi (1st bhikkuni)' },
                { label: 'Wife - Yasodhara' },
                { label: 'Son - Rahul' },
                { label: 'Left house - at 29 years old' },
                { label: 'Teacher 1st - Alara kalama; 2nd - Udraka ramputre' },
                { label: 'Enlightenment - Uruvella, Bodh Gaya, under Bodhi tree, Niranajna river' },
                { label: '1st Sermon - Sarnath, Varanasi' },
                {
                    label: 'Symbols',
                    children: [
                        { label: 'Lotus - Birth / Janma' },
                        { label: 'Horse - House abandon / Mahabhinishkramana' },
                        { label: 'Bodhi tree - Enlightenment / Nirvana' },
                        { label: 'Wheel - 1st Sermon / Dharmachakrapravartana' },
                        { label: 'Stupa - Death / Mahaparinirvana' },
                    ],
                },
            ],
        },
        {
            label: 'Philosophy',
            children: [
                { label: 'The Truth of Suffering - World is full of suffering' },
                { label: 'The Truth of the Cause of Suffering is Desire' },
                {
                    label: 'The Truth of the End of Suffering - 8 fold Path / Ashtangika Marga',
                    children: [
                        { label: 'Right View, Right Intention, Right Speech, Right Action' },
                        { label: 'Right Livelihood, Right Effort, Right Concentration, Right Mindfulness' },
                    ],
                },
                { label: 'The Truth of the Path leading to the End of Suffering - Follow' },
                { label: 'Triratna - Buddha, Dhamma, Sangha' },
            ],
        },
        {
            label: 'Text in Pali (Tripitaka)',
            children: [
                { label: 'Sutta pitaka - Teaching' },
                { label: 'Vinaya pitaka - Monastic rules & codes' },
                { label: 'Abhidarma pitaka - Interpretation of Sutta pitaka' },
                { label: 'Millindpanho - Milinda & Nagasena' },
            ],
        },
        {
            label: 'Text in Sanskrit',
            children: [
                { label: 'Budhacharitrea - by Asvaghosha' },
                { label: 'Jataka tales - previous birth of Buddha' },
            ],
        },
    ],
    left: [
        {
            label: 'Council',
            children: [
                { label: '1st - Rajgriha, 480BC, Ajatshatru, Mahakashyapa' },
                { label: '2nd - Vaishali, 383BC, Kalasoka, Sabakami' },
                { label: '3rd - Patliputra, 250BC, Ashoka, Moggliputta Tissa' },
                { label: '4th - Kashmir, 72AD, Kanishka, Vasumitra' },
                { label: 'Buddhism divided into Mahayana & Hinayana (4th council)' },
            ],
        },
        {
            label: 'Sects',
            children: [
                {
                    label: 'Hinayana',
                    children: [
                        { label: 'No idol worship' },
                        { label: 'Use Pali language' },
                    ],
                },
                {
                    label: 'Mahayana',
                    children: [
                        { label: 'Idol worship' },
                        { label: 'Believe in Buddha rebirth' },
                        { label: 'Use Sanskrit language' },
                        { label: 'Bodhisattvas' },
                    ],
                },
                { label: 'Tantric Buddhism - Vajrayana' },
            ],
        },
        {
            label: 'Terms',
            children: [
                { label: 'Chaitya - Prayer place' },
                { label: 'Vihara - Reside place' },
                { label: 'Dhamma - Dharma' },
                { label: 'Stupa - Mound of Buddha\'s relics' },
            ],
        },
        {
            label: 'Stupa',
            children: [
                { label: 'Anda - hemisphere dome; Harmika - on top; Chhatra - 3 chakra on top' },
                { label: 'Torana - gateway; Medhi - anda boundary; Vedhika - outer boundary' },
                { label: 'Pradakshina path - round path' },
                { label: 'Kesariya - Bihar (largest)' },
                { label: 'Dhamek - Sarnath, UP (cylindrical)' },
                { label: 'Ramabhar - Kushinagara, UP' },
                { label: 'Sanchi & Bharhut Stupa - Madhya Pradesh' },
                { label: 'Shanti Stupa (white colour) - Ladakh' },
                { label: 'Chir Tope (Dharmarajika Stupa) - Taxila' },
                { label: 'Piprahwa Stupa - UP (1st built by Sakya & later by Ashoka)' },
                { label: 'Borobudur - Indonesia' },
            ],
        },
        {
            label: 'University',
            children: [
                { label: 'Nalanda - Kumar Gupta I (Bihar)' },
                { label: 'Vikramsila - Dharamapala (Bihar)' },
                { label: 'Odantpuri - Gopala' },
            ],
        },
        {
            label: 'Holy Place',
            children: [
                { label: 'Lumbini, Bodh Gaya, Sarnath, Kushinagara' },
                { label: 'Rajgir, Vaishali, Shravasti, Sankasia' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 6 — Mahajanpadas
// ─────────────────────────────────────────────────────────────
export const PAGE_MAHAJANPADAS: TopicPage = {
    centerLabel: 'Mahajanpadas',
    centerSub: '16 Great Kingdoms',
    right: [
        {
            label: 'Mention',
            children: [
                { label: 'Ashtdhayayi - by Panini (Sanskrit) - mention of 40 Janpadh' },
                { label: 'Buddhist literature: Angutaranikaye (16 Mahajanpadas); Dighanikaya (12 Mahajanpadas)' },
                { label: 'Jain literature - Bhagawati Sutra' },
                { label: 'Total - 16' },
                { label: 'Either Monarchial or Republic (Multiple decision maker)' },
                { label: 'Republic Janpadh - Kuru, Kambija, Vajji, Malla, Assaka' },
            ],
        },
        {
            label: 'Facts',
            children: [
                { label: 'Anga - Karna (Angaraja)' },
                { label: 'Varanasi - Varuna + Assi (rivers)' },
                { label: 'Ujjain - Kshipra river' },
                { label: 'Vajji - combination of 8 Clans (e.g. - jnatrika, Videha, Lichchavi)' },
            ],
        },
        {
            label: 'Janpadh (16 Kingdoms)',
            children: [
                { label: 'Anga - Champa - Munger & Bhagalpur' },
                { label: 'Magadha - Rajagir/Patliputra - Gaya & Patna' },
                { label: 'Kasi - Varanasi - Banaras' },
                { label: 'Vatsa - Kausambi - Allahabad' },
                { label: 'Kosala - Sravasti/Ayodhya - Eastern Uttar Pradesh' },
                { label: 'Surasena - Mathura - Mahtura' },
                { label: 'Panchala - Ahichchatra & Kampilya - Western UP' },
                { label: 'Kuru - Indraprastha - Meerut & S.E. Haryana' },
                { label: 'Matsya - Viratnagar - Jaipur' },
                { label: 'Chedi/Chetiya - Sothivati/Banda - Bundelkhand' },
                { label: 'Aavanti - Ujjain/Mahismati - Madhya Pradesh & Malwa' },
                { label: 'Gandhar - Taxila - Rawalpindi' },
                { label: 'Kamboj - Pooncha - Rajori & Hajra (Kashmir)' },
                { label: 'Asmaka - Pratistha/Paithan/Potana - Bank of Godawari' },
                { label: 'Vajji - Vaishali - Vaishali' },
                { label: 'Malla - Kusinara - Deoria & Uttar Pradesh' },
            ],
        },
    ],
    left: [
        {
            label: 'Dynasties in Magadha',
            children: [
                {
                    label: 'Harayanka Dynasty',
                    children: [
                        {
                            label: 'Bimbisara (544-492 BC)',
                            children: [
                                { label: 'Defeated Anga' },
                                { label: 'Diplomatically - 3 wives: Sister of Prasenjit (Kaushal), Chellana (Lichchavi), Madra Clan (Punjab)' },
                                { label: 'Sent physician Jivaka to Ujjain (Pradyot king - Jaundice)' },
                            ],
                        },
                        {
                            label: 'Ajatashatru (son of Chellana)',
                            children: [
                                { label: 'Defeated Lichchavi & Koshala' },
                                { label: 'Patronised 1st Buddhist council (483BC)' },
                                { label: 'Killed his father' },
                                { label: 'Defeated Vaishali using war engine/Catapults' },
                            ],
                        },
                        { label: 'Udayin - Shifted capital from Rajgriha to Patliputra' },
                    ],
                },
                {
                    label: 'Shishunaga Dynasty',
                    children: [
                        { label: 'Shishunaga - defeated Avanti & merged with Magadha' },
                        { label: 'Kalashoka - Patronized 2nd Buddhist council (350BC)' },
                    ],
                },
                {
                    label: 'Nanda Dynasty',
                    children: [
                        { label: 'Mahapadmananda - title Ekrath (empire builder), uprooter of kshatriya' },
                        { label: 'Dhanananda - Alexander invaded India (326BC), Battle of Hydapses (Alexander & Porous)' },
                    ],
                },
                { label: 'Mauryan Dynasty - Chandragupta Maurya (founder)' },
            ],
        },
        {
            label: 'Society in Magadha',
            children: [
                { label: 'Pottery: Northern Black Polished Ware (NBPW)' },
                { label: 'Punched mark silver coin - Nishka / Karshapana' },
                { label: 'Artisans & merchants - Guilds / Shrenis' },
                { label: 'Crafts was hereditary' },
                { label: 'Iron Ploughshare - Agriculture surplus' },
                { label: '2nd Urbanisation after Harappa' },
                { label: 'Bali - Voluntary Offering to king' },
                { label: 'Rich Peasants / Householder - Gahapatis' },
                { label: 'Peasants - Pay tax 1/6th of their Produce' },
                { label: 'Village headman - Bhojaka / Gramini' },
                { label: 'Toll tax collector - Shaulkika / Shulkadhyaksha' },
            ],
        },
        {
            label: 'Reason for expansion of Magadha Empire',
            children: [
                { label: 'Advantageous Position' },
                { label: 'Capital: Rajgriha (surrounded by 5 hills)' },
                { label: 'Patliputra (situated at the confluence of Ganga & Son)' },
                { label: 'Availability of large no. of Elephant' },
                { label: 'Great Leaders' },
                { label: 'Iron Mines (in Jharkhand Region)' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 7 — Mauryan Empire
// ─────────────────────────────────────────────────────────────
export const PAGE_MAURYA: TopicPage = {
    centerLabel: 'Mauryan Empire',
    centerSub: '322 BC - 185 BC',
    right: [
        {
            label: 'Sources',
            children: [
                { label: 'Arthashastra - Kautaliya/Chanakya/Vishnugupta' },
                { label: 'Mudra rakshasa - Vishakhadatta (Gupta Period)' },
                { label: 'Indica - Megasthanese (Greek Traveler)' },
                { label: 'Buddhist literature - Jataka, Dipavamsa/Mahavamsa, Divyadama' },
            ],
        },
        {
            label: 'Origin',
            children: [
                { label: 'Mudra rakshasa - Vrishal/Kulhina (lower clan)' },
                { label: 'Puranas - Shudras' },
                { label: 'Junagarh Rock inscription - Vaishyas' },
            ],
        },
        {
            label: 'Rulers',
            children: [
                {
                    label: 'Chandragupta Maurya (founder)',
                    children: [
                        { label: 'Defeated Dhanananda with the help of Kautilya (322BC)' },
                        { label: 'Defeated Seleucus Nicator (Selucicl empire)' },
                        { label: 'Married Helena (daughter of Seleucus)' },
                    ],
                },
                {
                    label: 'Bindusara',
                    children: [
                        { label: 'Known as - Amitrochates by the Greeks' },
                        { label: 'Asked for sweet wine, dry figs and philosopher from ANTIOCHUS I of Syria' },
                        { label: 'Conquered land between two seas' },
                        { label: 'Patronized Ajivikas' },
                        { label: 'Traveller - Deimachus' },
                    ],
                },
                {
                    label: 'Ashoka',
                    children: [
                        { label: 'Ascended throne with the help of Radhagupta' },
                        { label: 'Ruled for 268 BC - 232 BC' },
                        { label: 'Conquered Kalinga (261BC)' },
                        { label: '12 years in war then Adopted Buddhism' },
                        { label: 'Replaced Berighosha (Physical Conquest) with Dhammagosha (Cultural Conquest)' },
                        { label: 'Son - Mahendra & Daughter - Sanghamitra sent to Ceylon (Sri Lanka) to spread Buddhism' },
                    ],
                },
                { label: 'Last ruler - Brihadratha (defeated by Pushyamitra Sunga)' },
            ],
        },
        {
            label: 'Ashokan Edicts',
            children: [
                {
                    label: '10 Rocks',
                    children: [
                        { label: 'Major - 14 (lines); James Princep deciphered in 1837 & published in 1838' },
                        { label: '3 Languages & 4 Scripts' },
                        { label: 'Prakrit language - Brahmi & Kharoshthi script' },
                        { label: 'Greek language - Greek script' },
                        { label: 'Aramaic language - Aramaic script' },
                        { label: 'Devanami Piyadashi - Ashoka (devon ka priya)' },
                    ],
                },
                {
                    label: 'Minor - 15 (lines)',
                    children: [
                        { label: 'Maski - Karnataka (Ashoka mentioned)' },
                        { label: 'Gujjara - Madhya Pradesh' },
                        { label: 'Brahmagiri & Nittur - Karnataka' },
                    ],
                },
                {
                    label: 'Pillars (total - 7)',
                    children: [
                        { label: 'Prakrita language - Brahmi script' },
                        { label: 'Delhi-Topra Pillar edict - only with 7 edict' },
                        { label: 'Lauriya Aaraj (Bihar)' },
                        { label: 'Lauriya Nandagarh (Bihar)' },
                        { label: 'Capital: Bull (rampurva) - Parliament; Elephant; Lion - Vaishali' },
                        { label: 'Barabar hill caves - Bihar (by Ashoka for Buddhist)' },
                        { label: 'Lomas Rishi cave - Bihar' },
                        { label: 'Nagarjuni cave - Bihar (by Dasrtha Marya)' },
                        { label: 'Nigali Sagar Inscription (Nepal)' },
                        { label: 'Rummindei/Lumbini Pillar Inscription (Nepal)' },
                    ],
                },
            ],
        },
    ],
    left: [
        {
            label: 'Administration',
            children: [
                {
                    label: 'Saptanga Theory (7 elements to rule - by Kautilya)',
                    children: [
                        { label: 'King - Raja; Secretaries - Amatya; Territory - Janpada' },
                        { label: 'Fort - Durga; Treasure - Kosha; Army - Sena; Friends - Mitra' },
                    ],
                },
                {
                    label: 'Provinces',
                    children: [
                        { label: 'Prachyapatha (East) - Tosali' },
                        { label: 'Avantiratha (West) - Ujjain' },
                        { label: 'Uttarapatha (North) - Taxila' },
                        { label: 'Dakshinapatha (South) - Suvarnagiri' },
                        { label: 'Prachi - Patliputra' },
                    ],
                },
                {
                    label: '2 Types of Court',
                    children: [
                        { label: 'Civil - Dharmasthiya nyayalya (Vyavaharika)' },
                        { label: 'Criminal - Kantakashodhan Nayayalaya (Pradestha)' },
                    ],
                },
            ],
        },
        {
            label: 'Officers',
            children: [
                { label: 'Sannidhata - Chief Treasury officer' },
                { label: 'Samharata - Collector general of Revenue' },
                { label: 'Gopa - responsible for Account' },
                { label: 'Akshpatala - Accountant General' },
                { label: 'Nagarka - responsible for city administration' },
                { label: 'Sitadhakhsha - responsible for Agriculture' },
                { label: 'Samshthadhyaksha - responsible for Market' },
                { label: 'Navadhyksha - responsible for Ships' },
                { label: 'Ashvaapdhyaksha - officer of the cavalry' },
                { label: 'Shulkadhayaksha - responsible for Toll tax' },
                { label: 'Dhamma Mahametra - to check Dhamma is being followed or not (by Ashoka)' },
            ],
        },
        {
            label: 'Society',
            children: [
                { label: '4 varnas' },
                { label: 'Indica - 7 classes, no slavery & marriage - 8 types' },
                { label: 'Women occupied high Position in Army' },
                { label: 'According to Megasthenese: 7 classes - Philosophers(P), Cultivators/Farmers(C), Hunters and Shepherd(S), Traders(T), Warriors(W), Overseer/spy(O), Councillor(C)' },
            ],
        },
        {
            label: 'Economics',
            children: [
                { label: 'Tax paid in gold: Hiranya' },
                { label: 'Emergency tax: Pranaya' },
                { label: 'Taxes paid in kind by villages: Pindakara' },
                { label: 'Army Maintenance tax: Senabhaktam' },
                { label: 'Surcharge (extra tax): Parsvam' },
                { label: 'Bali - no to Lumbani People' },
                { label: 'Bhoga - tax of Agriculture' },
                { label: 'Ports: Western - Bharuch, Supara; East - Tamralipti' },
            ],
        },
        {
            label: 'According to Megasthenese',
            children: [
                { label: 'Municipal administration - 6 committee, 5 member each' },
                { label: 'Army - 6 committee, 5 member each' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 8 — Post Mauryan Empire
// ─────────────────────────────────────────────────────────────
export const PAGE_POST_MAURYA: TopicPage = {
    centerLabel: 'Post Mauryan',
    centerSub: 'Empire (185 BC - 3rd C AD)',
    right: [
        {
            label: 'Sunga Dynasty (185BC - 73BC)',
            children: [
                { label: 'Pushyamitra Sunga (founder)' },
                { label: 'Capital - Vidisha (Madhya Pradesh)' },
                { label: 'Follow Hinduism' },
                { label: 'Patronized Buddhism - Barhut stupa (Madhya Pradesh)' },
                { label: 'Son - Agnimitra' },
                { label: 'Malvikagnimitra - (by Kalidas) - story of love of Agnimitra & Malvika' },
                { label: 'Mahabhasya - (by Patanjali)' },
                { label: 'Pushyamitra performed two Ashwamedha Yagya' },
                { label: 'Patanjali was contemporary to Pushyamitra' },
                { label: 'Devbhuti (last ruler) killed by - Vasudev' },
            ],
        },
        {
            label: 'Kanva Dynasty (73BC - 28BC)',
            children: [
                { label: 'Vasudeva (founder)' },
                { label: 'Known as - Shungabhritya (servants of Shungas)' },
                { label: 'Capital - Patliputra' },
            ],
        },
        {
            label: 'Satvahana Dynasty (60BC - 225AD)',
            children: [
                { label: 'Present day - Maharashtra' },
                { label: 'Capital - Paithan / Pratisthan' },
                { label: 'Known as - Adhra / Andhrabhritya' },
                { label: 'Simuka Satvahana (founder)' },
                {
                    label: 'GautmiPutra Satkarni (106AD - 130AD)',
                    children: [
                        { label: 'Greatest ruler' },
                        { label: 'Title - Ekbhraman' },
                        { label: 'Defeated Ksatrap Nahapina (ruler of Saka)' },
                        { label: 'Found in Nasik Inscription' },
                        { label: 'Embraced Brahmanism' },
                        { label: 'Society - Patriarchal (Varna & kingship) & Matrilineal (name)' },
                        { label: 'Started the Practice to donating the land (to Brahmans & Buddhist monks)' },
                        { label: 'Introduced Lead coin' },
                    ],
                },
                { label: 'Rudradaman I (Saka ruler) defeated Vasishthiputra Pulumavi (satvahana ruler)' },
                { label: 'Many Chaityas, Viharas were cut out from rock - e.g.: Nasik, Kanheri caves & Karle chaitya' },
                { label: 'Built - Ajanta caves' },
                { label: 'Stupa - Amravati & Nagarjunakonda (Andhra Pradesh)' },
                { label: 'Prakrit language used' },
            ],
        },
        {
            label: 'Chedi Dynasty (1st century BC)',
            children: [
                { label: 'Ruled over the Parts of Kalinga' },
                { label: 'Greatest ruler - Kharavela (Jainism)' },
                { label: 'Hathigumpha inscription (Bhubaneshwar)' },
            ],
        },
    ],
    left: [
        {
            label: 'Invasions from Central Asia (100BC - 200BC)',
            children: [
                {
                    label: 'Indo-Greeks',
                    children: [
                        { label: '1st to cross Hindu Kush' },
                        { label: 'Most famous ruler - Meander/Milinda' },
                        { label: 'Milindapanho - question by Nagasena to Buddhist monk' },
                        { label: 'Converted to Buddhism' },
                        { label: '1st to introduced gold coin' },
                        { label: 'Coins attributed to king' },
                        { label: 'Hellinistic art - Gandhara art (North western)' },
                    ],
                },
                {
                    label: 'Sakas Dynasty (Seythians)',
                    children: [
                        { label: '5 Branches' },
                        { label: 'One branch settled over western part of India (until 4th century AD)' },
                        { label: 'Introduced Satrapi system' },
                        {
                            label: 'Vikramaditya Parmar',
                            children: [
                                { label: 'Defeated Saka in 57 BC' },
                                { label: 'Started Vikram Samvat (Hindus Calendar)' },
                                { label: 'Capital - Ujjain' },
                            ],
                        },
                        {
                            label: 'Rudradaman I (130AD - 150AD)',
                            children: [
                                { label: 'Junagarh Rock Inscription (Sanskrit) known as Girnar (Gujarat)' },
                                { label: 'Repaired Sudarshan lake - constructed by Pushayagupta Vaisya (during Maurya)' },
                            ],
                        },
                    ],
                },
                { label: 'Parthiyan (after Saka) - St. Thomas visited during Gondapherenes' },
                {
                    label: 'Kushana Dynasty (1st-3rd century AD)',
                    children: [
                        { label: 'Also called - Yuezhis / Tocharians' },
                        { label: 'Capital - Peshawar then Mathura' },
                        { label: 'Devaputra - sons of gods, king of kings' },
                        { label: 'Kadphises - 1st ruler' },
                        {
                            label: 'Kanishka (2nd Ashoka)',
                            children: [
                                { label: 'Most powerful ruler' },
                                { label: 'Patronised 4th Buddhism council' },
                                { label: 'Rabatak Inscriptions - Afghanistan (about Kanishka, 2nd century CE)' },
                                { label: 'Controlled Silk Route' },
                                { label: 'Purest form of gold coins' },
                                { label: 'Saka Samvat (followed by Govt. of India)' },
                                { label: 'Introduced Dinar' },
                            ],
                        },
                        { label: 'Vasudeva I' },
                        { label: 'Impact: Pottery - Red Ware; Introduced Horseman technique, Turban, Sherwani' },
                    ],
                },
            ],
        },
        {
            label: 'Polity (Kushana)',
            children: [
                { label: 'Satrap system - Military General (strategos by greeks)' },
                { label: 'Worship Shiva & Buddha' },
            ],
        },
        {
            label: 'Literature (Kushana)',
            children: [
                { label: 'Buddhacharitra - Ashvaghosha' },
                { label: 'Mahavetre & Divyadana' },
                { label: 'Kamasutra - Vatsayana' },
            ],
        },
        {
            label: 'Science (Kushana)',
            children: [
                { label: 'Medicine - Chanaksamhita (by Charak)' },
                { label: 'Sushruta - father of Surgery' },
            ],
        },
        {
            label: 'Gandara School of Art',
            children: [
                { label: 'Developed by Greeks' },
                { label: 'Mainly on Buddhism' },
                { label: 'Halo (ring behind buddha) - not well developed' },
                { label: 'Gray sandstone' },
            ],
        },
        {
            label: 'Mathura School of Art',
            children: [
                { label: 'Developed by Kushanas (Indigenous)' },
                { label: 'On Hinduism, Buddhism & Jainism' },
                { label: 'Halo (ring behind buddha) - was well developed' },
                { label: 'Red sandstone' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 9 — Sangam Age
// ─────────────────────────────────────────────────────────────
export const PAGE_SANGAM: TopicPage = {
    centerLabel: 'Sangam Age',
    centerSub: '300BC - 300AD',
    right: [
        {
            label: 'Sangam',
            children: [
                { label: 'Total - 3 sangam' },
                { label: 'Patronised by Pandyas' },
                { label: 'Held at - Muchangam (Tamil region)' },
                { label: '1st - Madurai - (Agastasya)' },
                { label: '2nd - Kapadapuram (Tolkappiyar) - Grammatical Tamil text: Tolkappiyam' },
                { label: '3rd - Madurai - (Nakkirar)' },
            ],
        },
        {
            label: 'Literature',
            children: [
                {
                    label: 'Narrative (story) - collectively called Melkannakku',
                    children: [{ label: '8 major work' }],
                },
                {
                    label: 'Didactic (poetic) - collectively called Kilkanakku',
                    children: [{ label: '18 minor work - about Akam (love) & Puram (war)' }],
                },
                {
                    label: 'Silapathikam (by Ilango Adigal)',
                    children: [
                        { label: 'Story of Kovalam, Kannagi (wife) & Madhavi (dasi & lover)' },
                        { label: 'Kannagi - goddess of Purity & Chastity (in Kerala)' },
                    ],
                },
                {
                    label: 'Manimegalai (by Sattanar)',
                    children: [{ label: 'About the daughter of Kavalam & Madhavi' }],
                },
            ],
        },
        {
            label: 'Geography',
            children: [
                {
                    label: 'Thinais - Geographical Area (Total - 5)',
                    children: [
                        { label: 'Kurinci thinai - did hunting and gathering' },
                        { label: 'Palai thinai - cattle lifters and plundering' },
                        { label: 'Mullai thinai - did animal husbandry' },
                        { label: 'Marutam thinai - did agriculture' },
                        { label: 'Neytal thinai - fishing and salt collection' },
                        { label: 'Each has chief - Muvendar' },
                    ],
                },
                { label: 'Bindusara - conqueror of land between 2 seas' },
                { label: 'Ashoka inscription - KaralaPutras (Chera), Satyaputras, Chola, Pandya, Tamraparni (People of Sri lanka)' },
            ],
        },
    ],
    left: [
        {
            label: 'Chera',
            children: [
                { label: 'Ruling in - Kerala, Tamil Nadu' },
                { label: 'Capital - Vanjji / Vanchi / Karur' },
                { label: 'Port - Muzris & Tondi' },
                { label: 'Augustus temple - Muzris' },
                { label: 'Connection with Romans' },
                { label: 'Emblem - Bow & Arrow' },
                { label: 'Greatest chera - Senguttuvan (Red chera)' },
                { label: 'Worship - Kannagi (goddess of Chastity)' },
            ],
        },
        {
            label: 'Chola',
            children: [
                { label: 'Known as Cholmandalam' },
                { label: 'Between Pennar & Velar river' },
                { label: 'North-East to Pandayas' },
                { label: 'Capital - Uraiyur & Puhar (known as Kaveripattanam) (Port city)' },
                { label: 'Traded in Cotton cloth' },
                { label: 'Maintained an efficient Navy' },
                { label: 'Earliest ruler - Elara' },
                { label: 'Greatest ruler - Karikala (Battle of Vanni)' },
                { label: 'Emblem - Tiger' },
            ],
        },
        {
            label: 'Pandaya',
            children: [
                { label: 'Ruling in - Tamil Nadu' },
                { label: 'Capital - Madurai (bank of Vaigai)' },
                { label: 'Emblem - Fish' },
                { label: '1st mention - Megasthenese\'s book' },
                { label: 'Famous for trading Pearls' },
                { label: 'Traded with Romans' },
                { label: 'Ports - Korkai' },
            ],
        },
        {
            label: 'Society',
            children: [
                { label: 'Ruling class: Arasar' },
                { label: 'Vaishiyar: Traders' },
                { label: 'Rich class: Vellalar (rich landlords)' },
                { label: 'Lower class: Kadaisiyar' },
            ],
        },
        {
            label: 'History of South India',
            children: [
                { label: 'Megalithic age (1500-600 BC) - No bronze age, directly Iron age' },
                { label: 'Pottery: Black & Red ware' },
                { label: 'Community: Pastoral community' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 10 — Gupta Era
// ─────────────────────────────────────────────────────────────
export const PAGE_GUPTA: TopicPage = {
    centerLabel: 'Gupta Era',
    centerSub: '310AD - 540AD',
    right: [
        {
            label: 'Rulers',
            children: [
                {
                    label: 'Gupta / Sri Gupta (founder)',
                    children: [{ label: 'Ghatotkach (son)' }],
                },
                {
                    label: 'Chandragupta 1 (319AD - 334AD)',
                    children: [
                        { label: 'Title - Maharajadhiraja' },
                        { label: 'Wife - Kumaradevi (Lichhvi princess)' },
                        { label: 'Started Gupta era (320AD)' },
                        { label: 'Gold coins - Dinars (most no. of coins)' },
                    ],
                },
                {
                    label: 'Samudragupta (335AD - 380AD)',
                    children: [
                        { label: 'Greatest king of dynasty' },
                        { label: 'Never defeated' },
                        { label: 'Prayaga Prasasti - Allahabad Pillar inscription (by Harisena)' },
                        { label: 'Napoleon of India (by V A Smith)' },
                        { label: 'Title - Kaviraja, Param Bhagvat, Lichhaviduhitr' },
                        { label: 'Sarva-raj-ochchetta (uprooter of all kings)' },
                        { label: 'Playing Veena on coin' },
                        { label: 'Performed Ashwamedha Yajna' },
                    ],
                },
                {
                    label: 'Chandragupta 2 (380AD - 414AD)',
                    children: [
                        { label: 'Ramgupta (brother) - 1st to introduce copper coin' },
                        { label: 'Married Dhruvadevi (brother\'s wife)' },
                        { label: 'Killed Saka Invader' },
                        { label: 'Highest Watermark (ruled largest territory)' },
                        { label: 'Formed matrimonial alliance - married Prabhavati Gupta (daughter) with Rudrasena 2 (Vakataka Prince)' },
                        { label: '1st to start silver coin (after defeating Sakas)' },
                        { label: 'Mehrauli (Iron pillar inscription)' },
                        { label: 'Title - Vikramaditya' },
                        { label: 'Fa-Hein (1st Chinese traveller)' },
                        { label: 'Mricichatika (by Sudraka) - love story of Chardatta & Vasantasena, known as The little clay art' },
                        {
                            label: 'Navratnas',
                            children: [
                                { label: 'Amarsimha - Lexicographer' },
                                { label: 'Dhanvantri - Physician' },
                                { label: 'Harisena - Court poet' },
                                { label: 'Kalidas (Shakespeare of India)' },
                                { label: 'Kahapanaka - Mathematician' },
                                { label: 'Sanku - Astronomer' },
                                { label: 'Varahamihira - Grammarian' },
                                { label: 'Vararuchi - Magician' },
                                { label: 'Vetalbhatta - Astrologer' },
                            ],
                        },
                        {
                            label: 'Books of Kalidas',
                            children: [
                                { label: 'Abhijyan Shakuntalam, Malvukagnimitra, Raghuvamsa' },
                                { label: 'Meghaduta, Kumar Sambhavam, Ritusamjara' },
                            ],
                        },
                    ],
                },
                {
                    label: 'Kumargupta 1 (415AD - 455AD)',
                    children: [
                        { label: 'Attacks by Hunas (from central Asia)' },
                        { label: 'Built Nalanda University' },
                    ],
                },
                {
                    label: 'Skandagupta (455AD - 461AD)',
                    children: [
                        { label: 'Successfully resisted Hunas' },
                        { label: 'Move capital to Saketa & named Ayodhya' },
                        { label: 'Repaired Sudarshan lake' },
                    ],
                },
            ],
        },
        {
            label: 'Vakataka (250-500 AD)',
            children: [
                { label: 'Feudatories of Satvahannas' },
                { label: 'Contemporaries of Gupta' },
                { label: 'Followed Brahamanism but also patronised Buddhism' },
                { label: 'Ruled in Central and Southern Part of India' },
                { label: 'Mentioned In Puranas as - Vindhyakas' },
                { label: 'Founder - Vindhyashakti' },
                { label: 'Last Prominent Ruler - Prabhavatigupta' },
                { label: 'Rock-cut Buddhist Viharas & Chaityas of Ajanta Caves were built under Harishena' },
            ],
        },
    ],
    left: [
        {
            label: 'Administration (Decentralized)',
            children: [
                { label: 'Bhuktis - under the charge of Uparika (divided into districts)' },
                { label: 'Vishayas - under the charge of Vishayapati' },
                { label: 'Vithis - under the charge of Nagarpati' },
                { label: 'Villages - under the charge of Gramika' },
                { label: 'Kumarmatya - provincial officer (Most imp.)' },
                { label: 'Mahadanda Nayaka - officer responsible for punishment' },
                { label: 'Sandhivigrahika - officer of War & Justice' },
                { label: 'Nagara Shresthi - chief banker (not held by Harisena)' },
                { label: 'Senabhaktam - villagers have to feed Army passing through that village' },
                { label: 'Issued large no. of gold coins' },
            ],
        },
        {
            label: 'Taxes',
            children: [
                { label: 'Bhaga - 1/6th of the production' },
                { label: 'Bhoga - supplies of fruits, flowers to king' },
                { label: 'Bali - oppressive' },
                { label: 'Uparikara - extra tax' },
                { label: 'Vishti - form of forced labour' },
                { label: 'Halivarika - paid by one who owned plough' },
                { label: 'Udakabhaga - on water' },
                { label: 'Hiranya - for Special purpose' },
            ],
        },
        {
            label: 'Culture',
            children: [
                { label: 'Idol of Varah (protecting Goddess Earth) in Udaygiri, Vidisha, MP' },
                { label: 'Varah - Avatar of Lord Vishnu (a great boar) - Built by Chandragupta 2' },
                { label: 'Bagh caves (painting) - in MP' },
                { label: 'Dasavatara Temple (Deogarh) - in Lalitpur, UP' },
                { label: 'Bhitargaon Temple (Kanpur, UP) - dedicated to Lord Krishna, known as Oldest Brick Temple' },
                { label: 'Eran pillar inscription - in MP (evidence of Sati, 5th century)' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 11 — Post Gupta Era
// ─────────────────────────────────────────────────────────────
export const PAGE_POST_GUPTA: TopicPage = {
    centerLabel: 'Post Gupta Era',
    centerSub: '606 AD - 982 AD',
    right: [
        {
            label: 'Pushyabhuti / Vardhana Dynasty',
            children: [
                { label: 'Pushyabhuti (founder) in Thaneswar, Haryana' },
                { label: 'Prabhakar Vardhan (son of Pushyabhuti) - Rajyashri (daughter), Rajyavardhana (eldest son) & Harshvardhana (youngest son)' },
                {
                    label: 'Harshavardhana (606AD - 647AD)',
                    children: [
                        { label: 'Capital - Kannauj' },
                        { label: 'Defeated Dhruvasena II (ruler of Vallabhi, Gujarat)' },
                        { label: 'Traveller - Hiuen-Tsang / Xuang-Zang (1400yrs ago)' },
                        { label: 'Defeated Pulkasin 2 (Chalukyan king) on bank of Narmada river' },
                        { label: 'Was a Shaivite' },
                        { label: 'Patronized Buddhist religion' },
                        { label: 'Kannauj assembly - to honour Hiuen-Tsang' },
                        { label: 'Prayag - organised every 3yrs (confluence of Ganga, Yamuna, Saraswati)' },
                        { label: 'Title - Sakalottarapathanatha (land of North India) (by Chalukyan inscription)' },
                        { label: 'Married his daughter to Dhruvasena (Maitraka)' },
                        { label: 'Books: Ratnavali, Nagananda, Priyadardhika' },
                        { label: 'Harshacharitra (biography) by Banabhatta; Kadambari by Banabhatta' },
                    ],
                },
            ],
        },
        {
            label: 'Maukhari',
            children: [
                { label: 'Capital - Kannauj' },
                { label: 'Grahvarman married to Rajyashree' },
                { label: 'Ishanvarman (title - Maharajadhiraj)' },
            ],
        },
        {
            label: 'Chalukyas',
            children: [
                {
                    label: 'Badami Chalukya',
                    children: [
                        { label: 'Jayasimha (founder)' },
                        { label: 'Capital - Vatapi' },
                        {
                            label: 'Pulkeshin I (543AD - 566AD)',
                            children: [
                                { label: 'Most powerful ruler' },
                                { label: 'Elder son - Kirtivarman (died)' },
                                { label: 'Younger son - Pulkeshin II killed Mangalesh (brother of Kirtivarman I)' },
                            ],
                        },
                        {
                            label: 'Pulkeshin II (610AD - 642AD)',
                            children: [
                                { label: 'Greatest of his dynasty' },
                                { label: 'Defeated Harshavardhana & Mahendravarman I (Pallava ruler)' },
                                { label: 'Was defeated by Narasimhavarman I (son of Mahendravarman)' },
                                { label: 'Aihore Pillar inscription - about Pulakeshin II (by Ravikriti)' },
                            ],
                        },
                    ],
                },
                { label: 'Western Chalukya (later Chalukya) Capital - Kalyani' },
                { label: 'Eastern Chalukya Capital - Vengi' },
                { label: 'Feudatory of Kadamba of Banvasi / Vakataka' },
                {
                    label: 'Chalukyan Architecture (Vesara style - Nagara + Dravida)',
                    children: [
                        { label: 'Aihole: Ravana phadi caves, Ladh khan temple, Durga temple (Apsidal Plane), Huchimaligudi temple' },
                        { label: 'Pattadakal temple (total 10 temple): 4 Nagara (Galaganatha temple); 6 Dravida (Virupaksha temple by Queen Lakmahadevi, Sangameshwar temple)' },
                    ],
                },
            ],
        },
    ],
    left: [
        {
            label: 'Pallavas',
            children: [
                { label: 'Simha Vishnu (founder)' },
                { label: 'Capital - Kanchipuram' },
                { label: 'Feudatories of Kalabharas' },
                { label: 'Greatest ruler - Mahendravarman I' },
                {
                    label: 'Naramsimhavarman I (630AD - 668AD)',
                    children: [
                        { label: 'Son of Mahendravarman I' },
                        { label: 'Defeated Pulkeshin II' },
                        { label: 'Title - Vatapoikonda, Mahamalla' },
                        { label: 'Founded Mahabalipuram' },
                    ],
                },
                {
                    label: 'Architecture',
                    children: [
                        { label: 'Shore temple, Mahabalipuram' },
                        { label: 'Kailasanathar Temple' },
                        { label: 'Seven Rath temple' },
                    ],
                },
            ],
        },
        {
            label: 'Rashtrakutas (753-982 AD)',
            children: [
                { label: 'Dantidurga (founder)' },
                { label: 'Capital - Manyakheta' },
                { label: 'Krishna 1 (son of Dantidurga) - Built Kailasha temple at Ellora (monolithic stone temple)' },
                { label: 'Amoghavarsha (814AD - 878AD) - convert to Jainism, defeated Pratihara' },
                { label: 'Indra III' },
                { label: 'Ellora Elephanta cave' },
                { label: 'Dashavatara Temple - Dedicated to Lord Vishnu' },
            ],
        },
        {
            label: 'Hoysalas',
            children: [
                { label: 'Feudatory to Chalukyas of Kalyani' },
                { label: 'Capital: Dwarasamudra (Halebidu)' },
                { label: 'Founder: Nripa Kama II' },
                { label: 'Chennakeshava Temple - Star-shaped temple - Built by King Vishnuvardhana - Dedicated to Lord Vishnu' },
                { label: 'Hoysalaswara Temple - Dedicated to Lord Vishnu' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 12 — Early Medieval (Chola Empire)
// ─────────────────────────────────────────────────────────────
export const PAGE_CHOLA: TopicPage = {
    centerLabel: 'Early Medieval',
    centerSub: 'Chola Empire & Tripartite Struggle',
    right: [
        {
            label: 'Chola Empire',
            children: [
                {
                    label: 'Vijayalaya (founder)',
                    children: [
                        { label: 'Feudatory to Pallavas' },
                        { label: 'Captured Tanjore / Thanjavur from Muttaraiyar' },
                        { label: 'Built temple for Goddess Nishumbhasudevi' },
                    ],
                },
                {
                    label: 'Prantaka I (873-955 AD)',
                    children: [
                        { label: 'Defeated Pandyas at Vellore' },
                        { label: 'Lost to Rashtrakuta King Krishna III' },
                    ],
                },
                {
                    label: 'Raja Raja I (985-1014AD)',
                    children: [
                        { label: 'Defeated Cheras at Trivandrum' },
                        { label: 'Defeated Pandavas & Conquered Madurai' },
                        { label: 'Invaded Sri Lanka & conquered Maldives' },
                    ],
                },
                {
                    label: 'Rajendra I (1012-1044AD)',
                    children: [
                        { label: 'Contemporary to Mahmud Ghazni' },
                        { label: 'Known as - Napoleon of South India' },
                        { label: 'Completely conquered Sri Lanka (Anirodhapura)' },
                        { label: 'Completely over ran Cheras & Pandyas' },
                        { label: 'Crossed Ganga & defeated 2 local kings of Bengal' },
                        { label: 'Title - Gangaikondachola' },
                        { label: 'Built new city Gangaikondacholapuram' },
                        { label: 'Carried Naval Expedition against Sri Vihaya Empire & Sailendry Dynasty' },
                    ],
                },
                { label: 'Chola fought against Chalukyas of Kalyani' },
                { label: 'Chola empire declined during early part of 13th Century' },
                { label: 'Place of Cholas was taken by Pandayas & Hoysalas' },
                { label: 'Place of later Chalukyas taken by Yadavas & Kakatiyas' },
            ],
        },
        {
            label: 'Government (Chola)',
            children: [
                { label: 'Known for Local / Village government' },
                { label: 'Ur - (common people); Sabha - (Learned Brahmins)' },
                { label: 'Affairs of Village were managed by executive committee' },
                { label: 'Election held; every member of committee appointed for 3 yrs' },
                { label: 'Only people with property / land can take part in election' },
            ],
        },
        {
            label: 'Tax',
            children: [
                { label: 'Vetti - (forced labour)' },
                { label: 'Kadamai - (land revenue)' },
            ],
        },
        {
            label: 'Land Donations (Chola)',
            children: [
                { label: 'Brahmadeya - (to Brahmans)' },
                { label: 'Vellanvagi - (to non-Brahmans)' },
                { label: 'Devadana - (to temples)' },
                { label: 'Pallichchhandam - (to Jain community)' },
                { label: 'Sahalabhog - (to school)' },
            ],
        },
        {
            label: 'Temples',
            children: [
                { label: 'Brihadeshvara temple / Rajarajeshwara temple at Tanjore (by Raja Raja I)' },
                { label: 'At Gangaikondacholapuram (by Rajandra I)' },
                { label: 'Airavatesvara temple - at Kumbakonam (by Raja Raja II)' },
                { label: 'Kandariya Mahadeva Temple - at MP (by Chandela Dynasty)' },
                { label: 'Dancing figure of Shiva - Natraj - Performing Tandava - made of Bronze - using lost wax technique' },
            ],
        },
    ],
    left: [
        {
            label: 'Tripartite Struggle (790AD)',
            children: [
                {
                    label: 'Palas - Eastern India',
                    children: [
                        { label: 'Gopala (founder) - founder of Odantapur' },
                        { label: 'Ruled over Bengal region & followers of Buddhism' },
                        { label: 'Dharmapala (son of Gopala) - founder of Vikramshila, defeated Indrayudh' },
                    ],
                },
                {
                    label: 'Gurjara Pratiharas - Western India',
                    children: [
                        { label: 'Nagabhata I (founder)' },
                        { label: 'Capital: Kannauj/Bhinmal' },
                    ],
                },
                { label: 'Rastrakutas - Southern India' },
            ],
        },
        {
            label: 'Temple Architecture',
            children: [
                {
                    label: 'Nagara',
                    children: [
                        { label: 'Have Shikhara, Kalasha' },
                        { label: 'Nandi inside the temple' },
                        { label: 'Follow Panchayatan style' },
                    ],
                },
                {
                    label: 'Dravida',
                    children: [
                        { label: 'Have Vimana, Stupi, Gopuram' },
                        { label: 'Nandi outside the temple' },
                    ],
                },
                { label: 'Vesara = Nagara + Dravida' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 13 — Delhi Sultanate (Part 1)
// ─────────────────────────────────────────────────────────────
export const PAGE_DELHI_SULTANATE_1: TopicPage = {
    centerLabel: 'Delhi Sultanate',
    centerSub: '1206-1526 AD (Part 1)',
    right: [
        {
            label: 'Foreign Invasions',
            children: [
                {
                    label: '1st Muslim Invasion - Mohammad Bin Qasim (712AD)',
                    children: [
                        { label: 'Arab Invader' },
                        { label: 'In Sindh part of India' },
                        { label: 'Killed Raja Dahir (Brahmin)' },
                    ],
                },
                {
                    label: '1st Turk invasion - Mohmud Ghanznavi (998-1030AD)',
                    children: [
                        { label: 'Country - Turkmenistan' },
                        { label: 'Reason - Loot & Revenge (for Subuktigin\'s (his father) death)' },
                        { label: 'Attack 17 times' },
                        { label: '1st attack - Battle of Peshawar on Jaypala (1001AD)' },
                        { label: '16th attack - temple (1025AD)' },
                        { label: '17th attack - (last attack) 1027AD' },
                        { label: 'Shahnama - by Firdausi' },
                        { label: 'Tahquiq-E-Hind (Kitab al-Hind) - by Al Baruni' },
                    ],
                },
                {
                    label: '2nd Turk invasion - Mohammad Ghori (1175-1206AD)',
                    children: [
                        { label: 'Known as - Muizuddin Muhammad' },
                        { label: '1st attack - in Multan (1175AD)' },
                        { label: '2nd attack - in Gujarat, defeated by Bhima II (1178AD)' },
                        { label: '1st battle of Tarain in 1191 - Prithviraj Chauhan won' },
                        { label: '2nd battle of Tarain in 1192 - Ghori won' },
                        { label: 'Prithviraj Raso - (by Chandra Bardai)' },
                        { label: 'Prithviraj Queen (Someshwara) - (by Karpura Devi)' },
                        { label: 'Battle of Chandawer (1194AD) - between Ghori & Jai Chand' },
                    ],
                },
                {
                    label: 'Slaves of Ghori',
                    children: [
                        { label: 'Qutubuddin Aibak - (commander of Ghori) helped in Battle of Tarain' },
                        { label: 'Yalduz' },
                        { label: 'Qubacha' },
                        { label: 'Bhaktiyar Khilji - (Destroyed Nalanda University)' },
                    ],
                },
            ],
        },
        {
            label: 'Slave Dynasty (1206-1290 AD)',
            children: [
                { label: 'Known as Mamluk Dynasty' },
                { label: 'Rulers belonged to Ilbari tribe / Shamshi Tribe' },
                {
                    label: 'Qutubuddin Aibak (1206-1210 AD)',
                    children: [
                        { label: 'Capital - Lahore' },
                        { label: 'Title - Lakh Baksh (giver of Lakhs)' },
                        { label: 'Died - 1210, (while playing Polo/Chaugan)' },
                        { label: 'Mosques: Quwat-Ul-Islam (Delhi); Adhai din ka Jhopra (Ajmer)' },
                        { label: 'Begun the construction of Qutub Minar (honour of Sufi Saint Khwaja Qutubuddin Bhaktiyar Kaki)' },
                        { label: 'Taj-Ul-Massir - by Hasan-Un-Nazami' },
                        { label: 'Fakhruddin - (by Tarikh-I-Mubarak Shahi)' },
                    ],
                },
                {
                    label: 'Shamsuddin Iltutmish (1211-1236 AD)',
                    children: [
                        { label: 'Son-in-law of Qutubuddin Aibak' },
                        { label: 'Capital - Delhi (from Lahore)' },
                        { label: 'Saved Delhi Sultanate from the wrath of Chengiz Khan (Mongol) (died in - 1227AD)' },
                        { label: 'Wazir (PM) - Nizam-Ul-Mulk' },
                        { label: 'Coin: Tanka - Silver coin; Jital - Copper coin' },
                        { label: 'Iqta system - Piece of Land; Iqtadar - Muqti / wali' },
                        { label: 'Chahalgani Chalisa - group of 40 slaves' },
                    ],
                },
                {
                    label: 'Razia Sultana (1236-1240 AD)',
                    children: [
                        { label: 'Daughter of Iltutmish' },
                        { label: 'First & only muslim lady who ever ruled India' },
                        { label: '(1240 AD), Razia was killed by Khokhar Tribe, (near Kaithal (Haryana))' },
                        { label: 'Tabakat-E-Nasiri - by Minhaj al Siraj' },
                    ],
                },
                {
                    label: 'Ghiyassuddin Balban (1266-1287 AD)',
                    children: [
                        { label: 'Original name - Ulugh Khan' },
                        { label: 'Naib under Nasiruddin mahmud' },
                        { label: 'Broke the power of Chalisa & restored the prestige of Crown' },
                        { label: 'Established - Diwan-i-Arz (military department)' },
                        { label: 'Title - Zil-i-Ilahi (shadow of allah / Descendants of Afrasiyab)' },
                        { label: 'Started Blood and Iron policy' },
                        { label: 'Sijda - (prostration before the monarch)' },
                        { label: 'Paibos - (kissing the feet of monarch)' },
                        { label: 'Started Nawruz festival in Delhi' },
                    ],
                },
                { label: 'Khaiqubad - (last ruler) 1287-1290 AD' },
            ],
        },
    ],
    left: [
        {
            label: 'Important Officers',
            children: [
                { label: 'Wazir - Prime Minister (looks after the finance dept.)' },
                { label: 'Amil - Collects revenue' },
                { label: 'Amir - Governor of Pargana' },
                { label: 'Naib - Incharge of all other dept. except finance' },
                { label: 'Muqti/Wali/Iqtedar - They hold iqta' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 14 — Delhi Sultanate (Part 2)
// ─────────────────────────────────────────────────────────────
export const PAGE_DELHI_SULTANATE_2: TopicPage = {
    centerLabel: 'Delhi Sultanate',
    centerSub: '1290-1526 AD (Part 2)',
    right: [
        {
            label: 'Khilji Dynasty (1290-1320AD)',
            children: [
                {
                    label: 'Jalaluddin Khilji (1290-1296AD)',
                    children: [
                        { label: 'Original name - Malike firoz' },
                        { label: 'Founder of Khilji dynasty' },
                    ],
                },
                {
                    label: 'Alauddin Khilji (1296-1316AD)',
                    children: [
                        { label: 'Nephew of Jalauddin; Original name - Ali Gurshasp' },
                        { label: 'Annexed: Gujarat-1298AD, Ranthambore-1301AD (1st time Johar), Mewar-1303AD (capital Chittor), Malwa-1305AD, Jalor-1311AD' },
                        { label: 'Malik Kafur (Eunuch) - led army in Deccan & defeated Ram Chandra (1308AD), Pratap Rudradeva (1311AD), Vir Ballal III (1309AD), Vir Pandya (1311AD)' },
                        { label: 'Title: Sikandar-E-Saini (after Deccan expedition); Sultan-E-Jahan (by Aamir Khusrau)' },
                        {
                            label: 'Administrative reforms',
                            children: [
                                { label: 'Dagh - (branding of horse)' },
                                { label: 'Chehra - (descriptive roll of soldiers)' },
                                { label: 'Mustakharaj - (Collects the revenue)' },
                            ],
                        },
                        {
                            label: 'Tax imposed 3 types',
                            children: [
                                { label: 'Jaziya - to Non-Muslims (1st by Md. Bin Quasim)' },
                                { label: 'Zakat - on Rich Muslims' },
                                { label: 'Gharai - House tax; Charai - Pastoral tax; Kharaj - Tax on Land' },
                            ],
                        },
                        {
                            label: '3 markets at Delhi',
                            children: [
                                { label: '1st for food grains; 2nd for costly cloth; 3rd for horses, slaves & cattle' },
                                { label: 'Shahna - control each market (maintain register of merchants and strictly controlled shopkeepers and prices)' },
                                { label: 'Diwan-i-Riyasat & Shahna-i-Mandi - check market' },
                                { label: 'Sara-i-Adal - All goods for sale were brought to this open market (cloth market)' },
                                { label: 'Munhiyans & Barid - Spies' },
                            ],
                        },
                        { label: 'Built: Alai fort, Alai Darwaja (entrance gate of Qutub Minar), Hazar Sutun (Palace of thousand Pillars), Hauz Khas - tank' },
                        { label: 'Established the 2nd city of Delhi - Siri' },
                        { label: 'Patron of Art and Learning; Court poet - Amir Khusrau (Title - Tuti-E-Hind, Started Quawwali in India)' },
                    ],
                },
                { label: 'Mubarak Khan - (1316-1320AD)' },
                { label: 'Khusrau Khan - 1320AD (last ruler)' },
            ],
        },
        {
            label: 'Tughlaq Dynasty (1320-1414AD)',
            children: [
                {
                    label: 'Ghiyasuddin Tughlaq (1320-1325AD)',
                    children: [
                        { label: 'Khusrau Khan was killed by Ghazi Malik & took the title of Ghiyasudding Tughlaq' },
                        { label: 'Built the city of Tughlaqabad & also Tughlaqabad fort' },
                        { label: 'His son Jauna (Ulugh Khan) succeeded him under the title of Mohammad bin Tughlaq' },
                    ],
                },
                {
                    label: 'Mohammad Bin Tughlaq (1325-1351AD)',
                    children: [
                        { label: 'Largest kingdom of all' },
                        { label: 'Known as - Wisest fool (by Kafi khan)' },
                        { label: 'Traveller - Ibn Battuta (from Morocco)' },
                        { label: 'Rihal - (by Ibn Battuta); Tarikh-I-Feroz shahi & Tarikh-I-Jahandari (by Zaiuddin Barani)' },
                        { label: 'Taxation in the Doab - (1326AD)' },
                        { label: 'Capital - Delhi to Daulatabad (Devgiri) (in 1327AD)' },
                        { label: 'Khurasan Expedition - (1329AD)' },
                        { label: 'Qarachil Expedition - (1330AD)' },
                        { label: 'Token Currency - Bronze currency with high value (1329AD)' },
                    ],
                },
                {
                    label: 'Firoz Shah Tughlaq (1351-1388AD)',
                    children: [
                        { label: 'Vajeha - soldiers were not paid in cash but by assignments on land revenue of villages' },
                        { label: 'Jizya became a separate tax' },
                        { label: 'Imposed 4 kinds of taxes by Quran: Kharaj (1/10 produce), Zakat (2% property), Jizya (non-Muslims), Khams (1/5 booty)' },
                        { label: 'Imposed Haque-i-Sharb / Hasil-i-Sharb - water tax' },
                        { label: 'Built - Fatehabad, Hisar, Jaunpur & Firozabad' },
                        { label: 'Dar-ul-Shifa - a hospital in Delhi' },
                        { label: 'New department of Diwan-i-Khairat - (for the marriage of poor girls)' },
                        { label: 'His PM - Khan-I-Jahan Maqbul' },
                        { label: 'Ekta system made hereditory' },
                    ],
                },
                { label: 'Taimur Invasion (1398AD) - Taimur was Mangoloid; during this time last ruler - Muhammad Shah Tuglaq' },
            ],
        },
    ],
    left: [
        {
            label: 'Sayyid Dynasty (1414-1450AD)',
            children: [
                { label: 'Founder - Khizr Khan (1414-1421AD)' },
                { label: 'Known as - Kulah-Daran' },
                { label: 'Mubarak Shah (1421-1434AD)' },
                { label: 'Muhammad Shah (1434-1443AD)' },
                { label: 'Alam Shah (1443-1451AD)' },
            ],
        },
        {
            label: 'Lodi Dynasty (1451-1526AD)',
            children: [
                {
                    label: 'Bahlol Lodi (1451-1488AD)',
                    children: [
                        { label: 'Founder; He was Afghan Sardars' },
                        { label: 'Established himself in Punjab' },
                    ],
                },
                {
                    label: 'Sikandar Lodi (1489-1517AD)',
                    children: [
                        { label: 'Capital - Delhi to Agra' },
                        { label: 'Gaz-i-Sikandari (Sikandar\'s yard) - of 32 digits for measuring cultivated fields' },
                        { label: 'He was a poet; composed poems in Persian with the pen name Gulrukhi' },
                        { label: 'Built Moth ki Masjid' },
                    ],
                },
                {
                    label: 'Ibrahim Lodi (1517-1526AD)',
                    children: [
                        { label: 'Fought Battle of Panipat with Babur (in 1526)' },
                    ],
                },
            ],
        },
        {
            label: 'Central Administration',
            children: [
                { label: 'Diwan-i-Wizarat - Department of Finance' },
                { label: 'Diwan-i-Ariz - Military Department (Balban)' },
                { label: 'Diwan-i-Insha - Department of Correspondence' },
                { label: 'Diwan-i-Risalat - Department of Appeals' },
                { label: 'Diwan-i-Mustakharaj - Department of Arrears (Aauddin Khilji)' },
                { label: 'Diwan-i-Riyasat - Department of Commerce' },
                { label: 'Diwan-i-Kohi - Department of Agriculture (Md. Bin Tuglaq)' },
                { label: 'Diwan-i-Bandgan - Department of Slaves (Firoz Shah Tuglaq)' },
                { label: 'Diwan-i-Khairat - Department of Charity (Firoz Shah Tuglaq)' },
                { label: 'Diwan-i-Isthiaq - Department of Pensions' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 15 — Vijayanagara
// ─────────────────────────────────────────────────────────────
export const PAGE_VIJAYANAGARA: TopicPage = {
    centerLabel: 'Vijayanagara',
    centerSub: '1336-1650 AD',
    right: [
        {
            label: 'About',
            children: [
                { label: 'Meaning - City of victory' },
                { label: 'Ruins at Humpi - by Colin Mackenzie (in 1800)' },
                { label: 'Capital - Humpi (name of goddess Pampadevi)' },
                { label: 'Known as - Karnataka Samrajyamu / Narapati (by Contemporaries)' },
                { label: 'Early rulers called themselves - Hindu Suratrana' },
                { label: 'Kudirai Chettis - Local communities of Merchants' },
                { label: 'Contemporary rulers - Ashvapati rulers (Sultans of the Deccan) & Gajapati rulers (Orissa)' },
                { label: 'Founder - Sangama: Harihar & Bukka' },
                { label: 'Feudatories of Kakatiyas' },
                { label: 'Vijayanagar kingdom lay in Deccan to south of the Bahmani kingdom' },
            ],
        },
        {
            label: 'Sangama Dynasty (1336-1485AD)',
            children: [
                { label: 'Harihara & Bukka (1336-56AD) - traveler: Ibn Battuta (Morocco); Harihara\'s title: Karnataka vidya vilas; Bukka rename Vidyanagar to Vijayanagara' },
                { label: 'Deva Raya I - Traveller: Nicolo de conti (Italy); Built various dams, tanks & Canals' },
                { label: 'Deva Raya II (1423-46AD) - Traveller: Abdur Razaqq (Parsia)' },
            ],
        },
        {
            label: 'Saluva Dynasty (1486-1505AD)',
            children: [
                { label: 'Saluva Narsimha (1486-1491AD) - Founder' },
            ],
        },
        {
            label: 'Tuluva Dynasty (1505-1570AD)',
            children: [
                { label: 'Vira Narsimha (1505-1509AD) - Founder (Narasa Nayaka)' },
                {
                    label: 'Krishna Deva Raya (1509-1529AD)',
                    children: [
                        { label: 'SaluvaTimma (chief minister of Vira Narsimha) placed him on the throne' },
                        { label: 'Built: Vijaya Mahal (House of Victory), Hazara Rama temple, Vithal Swami temple' },
                        { label: 'Title: Yavanaraja Sthapnachrya, Abhinava Bhoja, Andhra Bhoj, Andhra Pitamaha' },
                        { label: 'Founded Nagalapuram after (his mother\'s name)' },
                        { label: 'Scholar in both Telugu & Sanskrit' },
                        { label: 'Telugu work on polity - Amuktamalyada' },
                        { label: 'Sanskrit drama - Jambavati Kalyanam' },
                        { label: 'Amaranayaka - military commanders' },
                        { label: 'Traveller - Duarte Barbosa & Dominigo Paes (Portuguese)' },
                        { label: 'Ashtadiggajas (in his court) - Tenalirama' },
                        { label: 'Permitted Albuquerque (Portuguese) to built Fort of Bhatkal (port)' },
                    ],
                },
                { label: 'Achyuta Deva Raya - Traveller: Fernao Nuniz (French)' },
            ],
        },
        {
            label: 'Araividdu Dynasty (1570-1650AD)',
            children: [
                { label: 'Battle of Rakshasi Tangdi / Battle of Talikota - (1565AD) - before establishment of Araividdu' },
                { label: 'Aliya Rama Raya - interfering in internal matters of Deccan' },
                { label: 'Later vijayanagara shifted to Penukonda then to chandragiri' },
                { label: 'Administration: Amara Nayakas - Nayaka (Military chief) under Raya (Ruler)' },
                { label: 'Ayangar system - 12 membered village committee' },
                { label: 'Sri Ranga III (1678AD) - last ruler' },
            ],
        },
    ],
    left: [
        {
            label: 'Architecture',
            children: [
                {
                    label: 'Royal Centre',
                    children: [
                        { label: 'Lotus Mahal' },
                        { label: 'Elephant Stable (11 elephants)' },
                        { label: 'Hazara Rama Temple' },
                        { label: 'Mahanavami Dibba (across- 11,000 sq. ft. & 40 ft. long)' },
                    ],
                },
                {
                    label: 'Sacred Centre',
                    children: [
                        { label: 'Vitthal swamy Temple (by KDR)' },
                        { label: 'Virupaksha temple (Hampi) (by lakkan Dandesha under Deva Raya II)' },
                        { label: 'Gopuram of Virupaksha (Hampi) (by KDR)' },
                    ],
                },
                { label: 'Fortification (7 level) - by Abdul Razaq' },
                { label: 'Kamalapuram Tank (Stepped tank) (by KDR)' },
                { label: 'Anantaraj Sagar Tank & Hiriya canal were built' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 16 — Bahmanis Kingdom
// ─────────────────────────────────────────────────────────────
export const PAGE_BAHMANIS: TopicPage = {
    centerLabel: 'Bahmanis',
    centerSub: 'Kingdom (1347-1527 AD)',
    right: [
        {
            label: 'Alauddin Hasan Bahman Shah (1347-1358AD)',
            children: [
                { label: 'Known as HasanGangu' },
                { label: 'Founded Bahmani kingdom' },
                { label: 'Capital - Galbarga (First capital)' },
                { label: 'Defeated Kakatiyas (of Warangal)' },
            ],
        },
        {
            label: 'Tajuddin Firoz Shah (1397-1422AD)',
            children: [
                { label: 'Defeated Deva Raya I & married his daughter' },
                { label: 'Got defeated in Subsequent Battle' },
            ],
        },
        {
            label: 'Ahmad Shah Wali (1422-1435AD)',
            children: [
                { label: 'Capital from Gulbarga to Bidar' },
                { label: 'Taraf - 4 province of Bahamani kingdom: Gulbarga, Bidar, Berar & Daulatabad' },
                { label: 'Tarafdar - who govern the province' },
            ],
        },
        {
            label: 'Mahmud Gawan',
            children: [
                { label: 'Peswa during Bahamani Kingdom' },
                { label: 'Title - Malik-ut-Tujjar (chief of merchants) by Humayun Shah' },
                { label: 'Amirs (trader) Title - KHWAJU-I-JAHAN' },
            ],
        },
        {
            label: 'Amirs (trader)',
            children: [
                { label: 'Afaqui/Pardesi - Sunni muslims from Iran, Iraq' },
                { label: 'Deccani - Local Shia muslims' },
            ],
        },
    ],
    left: [
        {
            label: 'Break up of Bahmani Empire',
            children: [
                { label: 'Berar - 1484AD - Fataullah Imad Shahi (Imad Shahi)' },
                { label: 'Bijapur - 1489AD - Yusuf Adil Shah (Adil Shah)' },
                { label: 'Ahmadnagar - 1490AD - Malik Ahmad (Niazam Shahi)' },
                { label: 'Golconda - 1518AD - Quli Qutub Shah (Qutub Shahi)' },
                { label: 'Bidar - 1526-27AD - Amir Ali Barid (Barid Shahi)' },
            ],
        },
        {
            label: 'Ibrahim Adil Shah',
            children: [
                { label: 'Dakhini as court language' },
                { label: 'Gol Gumbaj - famous for Whispering Gallery' },
                { label: 'Architect by - Yakut of Dabul' },
            ],
        },
        {
            label: 'Muhammad Quli Qutub Shah',
            children: [
                { label: 'Greatest ruler of Qutub Shahi dynasty' },
                { label: 'Built Golconda Fort & Charminar' },
                { label: 'Founded - Hyderabad (original name - Bhagyanagar)' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 17 — Mughal Empire (Part 1)
// ─────────────────────────────────────────────────────────────
export const PAGE_MUGHAL_1: TopicPage = {
    centerLabel: 'Mughal Empire',
    centerSub: '1526-1605 AD (Part 1)',
    right: [
        {
            label: 'Babur (1526-1530)',
            children: [
                { label: 'Zahir ud-Din Muhammad (original name)' },
                { label: '1st usage of gun power in Battle of Panipat' },
                { label: 'Daulat Khan Lodi invited him to India' },
                { label: 'Called themselves - Uzbek' },
                { label: 'Assumed the title of Padshah' },
                { label: '(1526) - defeated Ibrahim Lodi in Battle of Panipat' },
                { label: '(1527) - defeated Rana Sanga of Mewar at Khanwa' },
                { label: '(1528) - defeated Medini Rai of Chanderi at Chanderi' },
                { label: '(1529) - defeated Afghans in Battle of Ghagra' },
                { label: '(1530) - died in Agra, buried in Kabul' },
                { label: 'Autobiography - Tuzuk-i-Baburi (in Turkish)' },
                { label: 'Translated (in Persian) by Abdur Rahim KhaneKhana, Name - Baburnama' },
                { label: 'Translated (in English) by Madam Bevridge' },
            ],
        },
        {
            label: 'Humayun (1530-40 & 1555-56)',
            children: [
                { label: 'Eldest Son of Babur; Ascended throne in 1530' },
                { label: 'Brothers - Kamran, Hindal, Askari' },
                { label: 'Battles against Shershah: Chausa (1539), Kannauj/Bilgram (1540) - Shershah won both battle' },
                { label: 'Humayunama - his biography by Gulbadan Begum (his sister)' },
                { label: 'Built - Din Panah (at Delhi) as his second capital' },
                { label: 'After Shershah\'s death, invaded Eastern India (in 1555) & defeated Afghans' },
                { label: 'Death - in 1556 (falling from library\'s stairs) & buried in Delhi' },
            ],
        },
        {
            label: 'Sher Shah (1540-1545)',
            children: [
                { label: 'Son of Hasan Khan (Jagirdar of Sasaram)' },
                { label: 'Title - Sher Shah (In 1539) after defeating Humayun' },
                { label: 'Annexed Kannauj (In 1540) after defeating Humayun' },
                { label: 'Conquested: Malwa (1542), Ranthambhor (1542), Raisin (1543), Chittor (1544), Kalinjar (1545)' },
                { label: 'Died - (in 1545) while conquesting Kalinjar' },
                { label: 'Coin - Rupiyah' },
                { label: 'Fixed standard weights and measures all over the empire' },
                { label: 'Built - Grand Trunk Road (G.T. Road) (from Calcutta to Peshawar)' },
                { label: 'Sarai - Shelter for travelers for resting' },
                { label: 'Land was measured and 1/3rd of the average was fixed as land tax' },
                { label: 'The peasant was given patta (title deed) & qabuliyat (deed of agreement)' },
                { label: 'Zamindar were removed & the taxes were directly collected' },
            ],
        },
    ],
    left: [
        {
            label: 'Akbar (1556-1605)',
            children: [
                { label: 'Eldest son of Humayun' },
                { label: 'Ascended the throne at the age of 13 (at Kalanaur, Punjab)' },
                { label: 'Title - Jalaluddin Muhammad Akbar Badshah Ghazi' },
                { label: 'Bairam Khan (his tutor) was appointed as the regent' },
                { label: '2nd Battle of Panipat - (5 Nov, 1556) between Hemu/Hemchandra (defeated) & Bairam Khan' },
                { label: 'Akbar tried to win over the Rajputas; Married Harakha Bai/Jodha Bai Katchhwaha Princess (1562) (daughter of Bharmal)' },
                { label: 'Battle of Haldighati (in 1576) - between Rana Pratap (of Mewar) and Mughal army led by Man Singh (of Amer); Rana Pratap defeated but didn\'t submit' },
                { label: 'Din-i-Ilahi - (in 1581) - new religion' },
                { label: 'Built: Agra Fort, Lahore Fort & Allahabad Fort' },
                { label: 'Built: Humayun\'s Tomb (at Delhi), Fatehpur Sikri (honour of Salim Chisti), Buland Darwaza' },
                { label: 'Capital: 1571 - Sikri; 1585 - Lahore; 1598 - Agra' },
                { label: 'Land revenue - Dahsala (10 years estimates)' },
                { label: 'Land types: Polaj, Parauti, Chachar, Banjar' },
                { label: 'Abolished Zaziya' },
                { label: 'Won Aseergarh Fort in 1601 AD' },
                { label: 'Died - (in 1605) & buried at Sikandara, Agra' },
                {
                    label: 'Administration',
                    children: [
                        { label: 'Started Mansabdari - Mansab (rank) decided on basis of Zat (sipahi)' },
                        { label: 'Highest rank reached - 7000, by Marza Aziz Koka & Raja Man Singh' },
                        { label: 'Payment on basis of Cash (Nagdi) & Jagir (Revenue rights for land)' },
                    ],
                },
                {
                    label: 'Navaratna (nine jewels of Akbar)',
                    children: [
                        { label: 'Birbal (administrator)' },
                        { label: 'Abul Fazl (scholar and statesman)' },
                        { label: 'Faizi (scholar and statesman) brother of Abul Fazl' },
                        { label: 'Todarmal (Finance Minister, Dahsala Bandobast/Jabti)' },
                        { label: 'Bhagwandas (Mansabdar) son of Bharmal' },
                        { label: 'Man Singh (Mansabdar) Grandson of Bharmal' },
                        { label: 'Tansen (Musician) - Gharana: Rewa/Gwalior; Original name: Ramtanu Pande; Title: Miya (by Akbar)' },
                        { label: 'Abdur Rahim Khanekhana (Statesman, Hindi poet)' },
                        { label: 'Mulla Do Pyaja' },
                    ],
                },
                { label: 'Akbarnama (by Abul Fazl) - 1st about ancestors, 2nd about reign, 3rd Ain-e-Akbari (administration of Akbar)' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 18 — Mughal Empire (Part 2)
// ─────────────────────────────────────────────────────────────
export const PAGE_MUGHAL_2: TopicPage = {
    centerLabel: 'Mughal Empire',
    centerSub: '1605-1857 AD (Part 2)',
    right: [
        {
            label: 'Jahangir (1605-1627)',
            children: [
                { label: 'Nur-ud-Din Muhammad Salim (original name)' },
                { label: 'Son of Akbar' },
                { label: 'Zanjir-i-Adal - Chain of Justice (at Agra Fort)' },
                { label: 'Married - Mihar-un-nisa / Nur Jahan (20th wife) (In 1611); also Manmati/jagat Gosai (Rathore princess)' },
                { label: 'Nur jahan - took title Badshah Begum; widow of Sher Afghan; exercised tremendous influence over the state affairs' },
                { label: 'Captain William Hawkins (representative of East India Company) - mansab of 400 (In 1608)' },
                { label: 'Sir Thomas Roe (ambassador of king James I of England) (In 1615)' },
                { label: 'Granted permission to the English to establish a trading port at Surat' },
                { label: 'Captured Ahmadnagar, Malik Amber (abyssinian); ceded territory of Balaghat' },
                { label: 'Killed (5th Sikh guru) Arjun Dev' },
                { label: 'Prince Khurram (Shahjahan) & Mahavat Khan revolted against him' },
                { label: 'Wrote - Tuzuk-i-Jahangiri (in Persian)' },
                { label: 'Buried in Lahore' },
            ],
        },
        {
            label: 'Shahjahan (1628-1658)',
            children: [
                { label: 'Mother - Jagat Gosai' },
                { label: 'Known for his Deccan & Foreign Policies' },
                { label: 'Built - Diwan-i-Aam & Diwan-i-Khas (Peacock throne)' },
                { label: 'Defeated Portuguese (in 1632)' },
                { label: 'Annexed Ahmadnagar (in 1637)' },
                { label: 'Bijapur & Golconda accepted his Suzereinity' },
                { label: 'Traveler - Nicoli Manucci (Italian); Bernier & Tavernier (French)' },
                { label: 'Travel in India (book) - by Tavernier (visited India 6 times)' },
                { label: 'Peter Mundi - (described the famine) that occurred during his time' },
                { label: 'Known for Promotion of art, culture & architecture' },
                { label: 'Built - Red Fort, Jama Masjid & Taj Mahal' },
                { label: 'His failing health set off the war of succession among his four sons (in 1657)' },
                { label: 'Aurangzeb (victor) - crowned himself in July 1658' },
                { label: 'Book - Padshahnama/Badshahnama by Abdul Hamid Lahori' },
                { label: 'Died in 1666, buried at Taj, Agra' },
            ],
        },
        {
            label: 'Aurangzeb (1658-1707)',
            children: [
                { label: 'Defeated Dara at Dharmat, Samugarh & Deorai (in 1658)' },
                { label: 'Title - Alamgir' },
                { label: 'Captured Guru Teg Bahadur (9th Guru of Sikhs) (in 1675) and executed him when he refused to embrace Islam' },
                { label: 'During the first 23 years of the rule 1658-81 concentrated on North India' },
                { label: 'Annexed Bijapur (in 1686)' },
                { label: 'Annexed Golconda (in 1686)' },
                { label: 'Appointed Muhtasibs (Religious officers)' },
                { label: 'Fatwa-i-Alamgiri - digest of Muslim laws' },
                { label: 'Re-introduced Jaziya' },
                { label: 'Died in 1707, buried at Khuldabed Daulatabad' },
                { label: 'Called Zinda Pir (living saint)' },
            ],
        },
    ],
    left: [
        {
            label: 'Later Mughal Rulers',
            children: [
                { label: 'Bahadur Shah I (1707-1712) - Original name: Shah Alam I' },
                { label: 'Jahandar Shah (1712-1713) - abolished Jaziya; became king - help of Zulfikar Khan' },
                { label: 'Farrukh Siyar (1713-1719) - became king - help of Sayyid Brother; Sayyid Brother killed him with the help of Marathas; known to issue "Golden Farman" to British East India Company' },
                { label: 'Muhammad Shah (1719-1748) - Invasion of Nadir Shah (1739); Known as - Rangeela; killed Sayyid brother' },
                { label: 'Ahmed Shah (1748-1754)' },
                { label: 'Alamgir II (1754-1759)' },
                { label: 'Shah Alam II (1759-1806)' },
                { label: 'Akbar II (1806-1837)' },
                { label: 'Bahadur Shah II (1837-1857)' },
            ],
        },
        {
            label: 'Administration',
            children: [
                { label: 'Suba (Province) - Suvedar / Nizam' },
                { label: 'Sarkar (District) - Fauzdar, Amalguzar (Revenue collector)' },
                { label: 'Pargana (Taluka) - Siqdar, Quanago (Revenue collector)' },
                { label: 'Gram (Village) - Muquaddam (headman)' },
            ],
        },
        {
            label: 'Important Officers',
            children: [
                { label: 'Mir Saman - In Charge of Royal Household' },
                { label: 'Mir Bakshi - General Intelligence/Military appointments' },
                { label: 'Diwan - Revenue Administration' },
                { label: 'Fauzdar - Maintaining Law and Order' },
                { label: 'Amalguzar - Responsible for assessment & collection of Land Revenue' },
                { label: 'Sadr - Managing Judicial affairs' },
                { label: 'Shiqdar - Police chief at Pargana level' },
                { label: 'Amin - Collecting Revenue' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 19 — Advent of Europeans
// ─────────────────────────────────────────────────────────────
export const PAGE_EUROPEANS: TopicPage = {
    centerLabel: 'Europeans',
    centerSub: 'Advent (1498)',
    right: [
        {
            label: 'Portuguese',
            children: [
                { label: '1498 - Vasco da Gama came at Calicut' },
                { label: 'Welcomed by Zamorin (Calicut ruler)' },
                { label: 'Discover sea route to India' },
                { label: '1505 - Francisco de Almeida (1st Portuguese Viceroy) - Bring Blue Water Policy (Cartaz System)' },
                { label: '1509 - Alfonso de Albuquerque - abolished Sati & Captured Goa (in 1510)' },
            ],
        },
        {
            label: 'Dutch',
            children: [
                { label: 'People of Netherlands' },
                { label: '1st Factory - Masulipatnam (in 1605) (now Andhra Pradesh)' },
            ],
        },
        {
            label: 'French',
            children: [
                { label: '1st factory - Surat in 1668' },
            ],
        },
        {
            label: 'Britisher',
            children: [
                { label: '1599 - East India company established' },
                { label: '1600 - received Royal Charter from Queen Elizabeth I' },
                { label: '1608 - William Hawkins appeared in Jahangir\'s court' },
                { label: '1611 - 1st temporary factory at Masulipatnam' },
                { label: '1613 - 1st factory at Surat' },
                { label: '1615 - Thomas Roe visited Jahangir\'s court' },
            ],
        },
        {
            label: 'Battle of Swalley',
            children: [
                { label: 'Defeated Portuguese in Surat (in 1612)' },
                { label: 'Known as - Battle of Suvali' },
            ],
        },
        {
            label: 'Battle of Chinsurah',
            children: [
                { label: 'Defeated Dutch (in 1759)' },
                { label: 'Known as - Battle of Biderra / Hoogly' },
            ],
        },
    ],
    left: [
        {
            label: 'Carnatic Wars (Britishers vs French)',
            children: [
                { label: '1st - 1744-1748 - end with Treaty of Aix-la-chapelle' },
                { label: '2nd - 1749-1754 - end with Treaty of Pondicherry; known as Battle of Ambur' },
                { label: '3rd - 1756-1763 - known as Battle of Wandiwash (1760); defeated French & Captured Pondicherry; end with Treaty of Paris' },
                { label: 'British forces led by - Eyre Coote; French forces led by - Comte de Lally' },
            ],
        },
        {
            label: 'In Bengal',
            children: [
                { label: 'Murshid Quli Khan - 1st Nawab' },
                { label: 'Golden Farman - by Farrukhsiyar' },
                { label: 'Black Hole Tragedy in Fort William' },
                { label: 'Battle of Plassey in 1757 - Shuja-ud-Aulah V/S Britishers' },
                { label: 'Battle of Buxar in 1764 (Britishers won) - Mir Qasim, Shah Alam II & Shuja-ud-Aulah V/S Britishers (Hector Munro)' },
                { label: 'Shah Alam II & Shuja-ud-Daulah signed Allahabad Treaty - 1765' },
            ],
        },
        {
            label: 'In Mysore',
            children: [
                { label: 'Dynasty - Wodeyar dynasty; Ruler - Hyder Ali' },
                { label: '1st war - 1767-1769 - Mysore won; end with Treaty of Madras' },
                { label: '2nd war - 1780-1784 - Tipu Sultan - king; end with Treaty of Manglore' },
                { label: '3rd war - 1790-1792 - defeated of Tipu Sultan; Treaty of Seringapatam (1792)' },
                { label: '4th war - 1798-1799 - Death of Tipu Sultan' },
                { label: 'Subsidiary Alliance by Wellesley (in 1798): Hyderabad-1798, Mysore-1799, Tanjore-1799, Awadh-1801, Peshawar-1802' },
            ],
        },
        {
            label: 'In Marathas',
            children: [
                { label: '1st War - 1775-1782' },
                { label: '2nd War - 1803-1806' },
                { label: '3rd War - 1817-1818' },
            ],
        },
        {
            label: 'In Punjab',
            children: [
                { label: 'Treaty of Amritsar (in 1809) between Britishers & Maharaja Ranjeet Singh' },
                { label: '1st war - 1845: Treaty of Lahore, Treaty of Bhairowal, Battle of Aliwal (1846)' },
                { label: '2nd war - 1848' },
            ],
        },
        {
            label: 'Afghans',
            children: [
                { label: '1st War - 1839-1842 (John Lawrence governor general)' },
                { label: '2nd War - 1879-1880 (Treaty of Gandamak signed)' },
                { label: '3rd War - 1919' },
            ],
        },
        { label: 'Sindh - acquired in 1843' },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 20 — Marathas
// ─────────────────────────────────────────────────────────────
export const PAGE_MARATHAS: TopicPage = {
    centerLabel: 'Marathas',
    centerSub: '1674-1818 AD',
    right: [
        {
            label: 'Shivaji (1674-1680)',
            children: [
                { label: 'Born - at Shivneri Fort (in 1630)' },
                { label: 'Father - Shahji Bhonsle; Mother - Jija Bai; Teacher - Samarth Ramdas' },
                { label: 'Shaista Khan (governor of Deccan) - was Deputed by Aurangzeb (in 1660)' },
                { label: 'Raja Jai Singh of Amber - appointed by Aurangzeb to put down Shivaji 1665' },
                { label: 'In 1674 Shivaji was coronated at capital Raigarh and assumed the title of Chhatrapati / Haindava Dharmodharak (Protector of Hinduism)' },
                { label: 'Ashtapradhan (eight minister) in his Court' },
                { label: 'Chauth - 1/4th (25%) of the land revenue paid to the Marathas' },
                { label: 'Sardeshmukhi - additional levy of 10% on those lands of Maharashtra' },
            ],
        },
        {
            label: 'Sambhaji (1680-1689)',
            children: [
                { label: 'Elder son of Shivaji from Saibai' },
                { label: 'Defeated Rajaram (younger son of Shivaji)' },
                { label: 'Provided protection and support to Akbar II (rebellious son of Aurangzeb)' },
            ],
        },
        {
            label: 'Rajaram (1689-1700)',
            children: [
                { label: 'Succeeded the throne with the help of the ministers at Raigad' },
                { label: 'Died at Satara' },
                { label: 'New post - Pratinidhi, total number of minister to nine' },
                { label: 'Son of Shivaji and Soyaraba (2nd wife)' },
            ],
        },
        {
            label: 'Tarabai (1700-1707)',
            children: [
                { label: 'Wife of Rajaram' },
                { label: 'Son - Shivaji II' },
            ],
        },
        {
            label: 'Shahuji (1707-1749)',
            children: [
                { label: 'Released by (Mughal Emperor) Bahadur Shah' },
                { label: 'Defeated Tarabai in Battle of Khed 1707' },
            ],
        },
    ],
    left: [
        {
            label: 'Balaji Viswanath (1713-1720)',
            children: [
                { label: 'The First Peshwa (PM of Marathas)' },
                { label: 'Title - Sena Karte (marker of the army) by Shahu in 1708' },
                { label: 'Peshwa (in 1713) and made the post powerful as well as hereditary' },
                { label: 'Syed Brothers (King Maker) - (1719) - Farrukh Siyar ascended the throne' },
                { label: 'Muhammad Shah (Rangila) killed Syed Brothers with the help of Balaji Viswanath' },
            ],
        },
        {
            label: 'Baji Rao I (1720-1740)',
            children: [
                { label: 'Eldest son of Balaji Viswanath' },
                { label: 'Defeated Nizam-ul-mulk (1st nizam of Hyderabad) & signed treaty of Doraha Sarai' },
                { label: 'Raided Delhi (on 1737)' },
                { label: 'Captured Bassein from Portuguese (in 1739)' },
                {
                    label: 'Various Maratha Confederacies came into Prominence',
                    children: [
                        { label: 'Peshwas of Pune' },
                        { label: 'Gaikwads of Baroda' },
                        { label: 'Bhonsle of Nagpur' },
                        { label: 'Holkars of Indore' },
                        { label: 'Scindias of Gwalior' },
                    ],
                },
            ],
        },
        {
            label: 'Balaji Baji Rao (1740-1761)',
            children: [
                { label: 'Known as Nana Saheb' },
                { label: '3rd Battle of Panipat - (in 1761) between Marathas (lost) & Afghans' },
                { label: 'Sadashivrao Bhau Peshwa (led Maratha) & Ahmad Shah Abdali (led Afghan)' },
            ],
        },
        {
            label: 'Anglo Maratha War',
            children: [
                {
                    label: '1st Anglo Maratha War (1775-1782)',
                    children: [
                        { label: 'Due to internal conflict' },
                        { label: 'Nana Fadnavis (won) against Britishers' },
                        { label: 'Treaty of Wadgaon signed; Treaty of Salbai in 1782' },
                    ],
                },
                {
                    label: '2nd Anglo Maratha War',
                    children: [
                        { label: 'Baji Rao II (lost)' },
                        { label: 'Treaty of Bassein (in 1802)' },
                        { label: 'Subsidiary Alliance (in 1803)' },
                        { label: 'Treaty of Rajghat - With Holkars' },
                        { label: 'Treaty of Deogaon - with Bhonsle' },
                    ],
                },
                {
                    label: '3rd Anglo Maratha War (1817-1818)',
                    children: [
                        { label: 'Regarded as Pindari War' },
                        { label: 'Baji Rao II captured & sent to Bithoor' },
                    ],
                },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 21 — Socio-Religious Movements
// ─────────────────────────────────────────────────────────────
export const PAGE_SOCIO_RELIGIOUS: TopicPage = {
    centerLabel: 'Socio-Religious',
    centerSub: 'Movements (1814-1930)',
    right: [
        {
            label: 'Social Reforms',
            children: [
                { label: 'Abolition of Sati - Act was passed in 1829 by William Bentinck; by the efforts of Raja Ram Mohan Roy' },
                { label: 'Widow Remarriage - D. K. Karve associated; Widow Remarriage Act 1856 passed by Dalhousie; by efforts of Ishwar Chandra Vidhyasagar' },
                { label: 'Vishu Shastri Pandit in 1850 - Vidhva Vivaha Uttejaka Mandala; M. G. Ranade in 1861; Weekly name Satya Prakash by Karsondas Mulji' },
                { label: 'Child Marriage: B. M. Malabari associated; 1891 - Age of Consent Act passed; Sarda Act 1930 (Boys-18 & Girls-14)' },
            ],
        },
        {
            label: 'Education',
            children: [
                { label: 'Macaulay\'s Minute 1835 - To promote English language - During William Bentinck (Father of English Education in India)' },
                { label: 'Wood\'s Dispatch 1854 - Abrogate the Downward Filtration Theory; Known as Magna Carta of Indian Education; Focus on Vernaculars (local language) at lower level' },
                { label: '1st university for Indian Women (SNDT) by Dr Dhondo keshav karve (1916)' },
            ],
        },
        {
            label: 'Women\'s Organisation',
            children: [
                { label: 'Bharat Stree Mahamandal - Sarla Devi Chaudharani' },
                { label: 'Ladies Social Conference - Ramabai Ranade' },
                { label: 'All India Women\'s Conference - Margaret Cousins (1927)' },
                { label: 'Arya Mahila Samaj - Pandita Ramabai Saraswati' },
            ],
        },
        {
            label: 'Against Chaturvarna System',
            children: [
                { label: 'Mahad Satyagraha - in 1927; By B. R Ambedkar; Burnt Manusmriti' },
                { label: 'Bahistkrit Hitkarni - in 1924; By B. R Ambedkar; At Bombay' },
                { label: 'Self Respect Movement - By E V Ramaswamy Naicker (also known as Periyar)' },
                { label: 'In Kerala - Narayan Guru' },
                { label: 'In Maharashtra - Jyotibha Phule' },
            ],
        },
    ],
    left: [
        {
            label: 'Raja Rammohan Roy',
            children: [
                { label: 'Atmiya Sabha in 1814' },
                { label: 'Brahmo Samaj in 1828' },
                { label: 'Title of Raja to him by: Akbar II' },
                { label: '1791 - 1st Hindu college (Banaras) by Jonathan Ouncan' },
                { label: 'Writings - Gift to Monotheism, The Percepts of Jesus, Samvad Kaumudi, Mirat-ul-Akbar (in Persian)' },
                { label: 'Debendranath Tagore - Tattvabodhini Sabha in 1839' },
                { label: 'Brahmo Samaj division: Brahmo Samaj of India in 1866; Adi Brahmo Samaj in 1866' },
            ],
        },
        {
            label: 'Reform Movements',
            children: [
                { label: 'Dharma Sabha - in 1830; by Radhakant Deb (Revivalist Movement - against RRR)' },
                { label: 'Veda Samaj / Brahmo Samaj of South India - in 1864; at Madras; by Kesab Chandra Sen & K Sridharalu Naidu' },
                { label: 'Paramhansa Mandali - 1849; by Dadaba Pandurang & Mehtaji Durgaram at Maharashtra' },
                { label: 'Prarthana Samaj - in 1867; by Atmaram Pndurnag at Maharashtra; Joined by M G Ranade' },
                { label: 'Satyosadhak Samaj - in 1873; by Jyotirao Phule at Maharashtra; opened Girl College with his wife Savitribai Phule (1st female teacher of India); books - Gulamgiri, Sarvajanik Satyadharma' },
                { label: 'Singh Sabha Movement - in 1870; at Amritsar; against Christianity, Hinduism & Islam' },
                { label: 'Arya Samaj - in 1875; by Swamy Dayanand Saraswati; 1st unit Bombay & later in Lahore; DAV college in 1886 at Lahore; divided in 1893; Sudhi Movement' },
                { label: 'Ramkrishna Mission - in 1897; by Swami Vivekananda; HQ - Belur Math; Howrah (WB); original name Narendranath Dutta; Book - Raja Yoga & karma yoga; 1893 - Speech in conference in Chicago' },
                { label: 'Servant of India Society - in 1905; by G K Gokhale' },
                { label: 'Social Service League - in 1920; at Bombay; by Narayana Malhar Joshi; Also started All India Trade Union Congress in 1920' },
                { label: 'Seva Sadan - in 1908; by B M Malabari' },
                { label: 'Dev Samaj - by S N Agnihotri at Lahore' },
                { label: 'Self Respect movement - in 1925; in Tamil Nadu; by E V Ramaswamy Naicker (Periyar)' },
                { label: 'Shree Narayana Guru Dharma Paripalana (SNDP) Movement - by Shree Narayan Guru Swami; for the upliftment of Ezhavas Community of Kerala; known as Aruvippuram Movement' },
                { label: 'Justice Movement - in 1917; by C N Mudaliar, T M Nair, P Tyagaraja' },
                { label: 'Temple Entry Movement: North - in 1927 by B R Ambedkar; 1930, Kalaram Temple, Nasik; South - In 1924 by T K Madhavan; in 1924; Vaikom satyagraha by K P Keshava' },
                { label: 'Satnami Movement - in 1820; in Chattisgarh region; by Guru Ghaidas (satnami sect.); worked with leatherworkers' },
                { label: 'Indian National Social Conference - in 1887; in Madras; by M G Ranade & Roghunath Rao; Pledge movement (against Child marriage)' },
                { label: 'Theosophical Society - in 1875; by H P Blavatsky & M S Olcott; HQ - New York, USA & later in Adyas, Madras (shifted in 1882)' },
                { label: 'Young Bengal Movement - In 1829; by Henry Vivian Derozia; Hindu college teacher' },
                { label: 'Aligarh movement - in 1875; by Syed Ahmed Khan; wrote - Tahdibul Aklaq; established Mohammaden Anglo Oriental College (in 1875) later called AMU (in 1920)' },
                { label: 'Faraizi Movement - in 1818; by Hazi Shariatullah' },
                { label: 'Deoband Movement - in 1868; by Nanotovi & Gangohi' },
                { label: 'Wahabi Movement - by Syyed Ahmed Barelvi' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 22 — 1857 Revolt
// ─────────────────────────────────────────────────────────────
export const PAGE_REVOLT_1857: TopicPage = {
    centerLabel: '1857 Revolt',
    centerSub: 'First War of Independence',
    right: [
        {
            label: 'Cause',
            children: [
                {
                    label: 'British Policies',
                    children: [
                        { label: 'General Service established Act by Canning' },
                        {
                            label: 'Doctrine of Lapse - in 1848; by Dalhousie',
                            children: [
                                { label: '1st - 1848; Satara' },
                                { label: '2nd - 1849; Sambalpur & Jaitpur' },
                                { label: '3rd - 1854; Jhansi' },
                            ],
                        },
                    ],
                },
                {
                    label: 'Immediate Cause',
                    children: [
                        { label: 'Greesed Cartridge Using Pork & Beef' },
                        { label: 'Mangal Pandey - Hanged on 8th April (34th Native Infantry soldier)' },
                        { label: '24th April - 3rd Native Cavalry refused to use' },
                        { label: '10th May 1857 - revolt Started' },
                    ],
                },
            ],
        },
        {
            label: 'Hotspot & Leaders',
            children: [
                { label: 'In Delhi - Bahadur Shah Zafar (actual ruler - General Bhakt Khan)' },
                { label: 'Bagum Hazrat Mahal - Lucknow' },
                { label: 'Nana Saheb / Tanti Tope - Kanpur' },
                { label: 'Kunwar Singh - Bihar' },
                { label: 'Rani Lakshmi Bai - Jhansi' },
                { label: 'Khan Bahadur Khan - Bareily' },
                { label: 'Maulvi Ahmadullah - Faizabad' },
                { label: 'Shah Mal - Uttar Pradesh' },
            ],
        },
        {
            label: 'Reason of Failure',
            children: [
                { label: 'Limited Territorial & Social Base' },
                { label: 'Lack of Coordination & Leadership' },
                { label: 'Lack of Political Perspective' },
            ],
        },
        {
            label: 'Suppressors',
            children: [
                { label: 'John Nicholson - Delhi' },
                { label: 'Henry Lawrence - Lucknow' },
                { label: 'Colin Campbell - Kanpur' },
                { label: 'Hugh Rose - Jhansi, Gwalior' },
                { label: 'Successfully suppressed on 20th June 1858' },
            ],
        },
        {
            label: 'GoI Act 1858',
            children: [
                { label: 'East India Company abolished' },
                { label: 'Queen\'s Proclamation - Crown rule' },
                { label: 'Minimum Indians in Army' },
                { label: 'Governor General become Viceroy' },
                { label: 'Secretary of General (15 membered council)' },
            ],
        },
        { label: 'V D Savarkar - 1st War of Independence (Comments)' },
    ],
    left: [
        {
            label: 'Land Reform',
            children: [
                { label: 'Permanent Settlement - in 1793; by Cornwallis; known as Zamindari System; in Bengal, Bihar, UP & MP' },
                { label: 'Ryotwari system - in 1820; by Munro & Reed; in South India / Ryotwari; for Peasants' },
                { label: 'Mahalwari System - in 1822; by William Bantick at Punjab; by Holt Macknzie - in N-W Bengal; for Village Headman' },
            ],
        },
        {
            label: 'Other Revolts & Uprisings',
            children: [
                { label: 'Sanyasi Revolt - in 1764; at Bihar & Bengal; leader - Majnu Shah, Bhawani Pathak & Devi Chaudharani; mentioned in Anandmath by Bankim Chandra Chatterjee' },
                { label: 'Paika Rebellion - in 1817; at Odisha; leader - Bakshi Jagbandhu Bidyadhar (Military Commander of Khurda kingdom)' },
                { label: 'Ahom revolt - in 1828; at Assam; leader - Gomdhar Kunwar' },
                { label: 'Pagal Panthis - in 1825; at Bengal; leader - Karam Shah & Tipu' },
                { label: 'Moplah uprising - in 1836; at Malabar' },
                { label: 'Kol Mutiny - in 1831; leader - Budho Bhagat' },
                { label: 'Ho & Munda Uprising - in 1899; Ranchi, Singhbum; leader - Birsha Munda; Revolting against Dikus (Outsider); Khuntkatti system (Collective Ownership)' },
                { label: 'Santhal Rebellion - in 1855; at Rajmahal Hills; leader - Sidhu & Kanhu Murmu; Damini-i-koh - large area of land demarched for Santhal (in 1832)' },
                { label: 'Indigo Revolt - in 1859; at Nadia, WB; leader - Digambar & Bishnu Biswas; Nil Darpan by Dinbandhu Mithra' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 23 — Indian National Congress
// ─────────────────────────────────────────────────────────────
export const PAGE_INC: TopicPage = {
    centerLabel: 'INC',
    centerSub: 'Indian National Congress (1885)',
    right: [
        {
            label: 'Formation',
            children: [
                { label: 'In 1885; by Allen Octovian Hume' },
                { label: 'Gokuldas Tejpal Sanskrit college, Bombay' },
                { label: '1st session - Gokuldas Tejpal Sanskrit College, at Bombay (with 72 Delegates)' },
            ],
        },
        {
            label: 'Ilbert Bill',
            children: [
                { label: 'In 1884; by Sir Courtenay Pergine Ilbert' },
                { label: 'Introduced by Viceroy Ripon' },
                { label: 'Receive huge backlash' },
            ],
        },
        {
            label: 'Different Theories',
            children: [
                { label: 'Safety Valve Theory - by Lala Lajpat Rai' },
                { label: 'Conspiracy Theory - by R P Dutt' },
                { label: 'Lightning Conductor Theory - by G K Gokhale' },
                { label: 'Factory of Sedition - by Dufferin' },
            ],
        },
        {
            label: 'Important Sessions',
            children: [
                { label: '1st - in 1885 by W C Banerjee; at Bombay' },
                { label: '2nd - in 1886 by Dadabhi Naoroji; at Calcutta (434 delegates)' },
                { label: '3rd - in 1887 by Badrudin Tyabji; at Madras (1st Muslim president of congress)' },
                { label: '4th - in 1888 by George Yule; at Allahabad (1st British president of congress)' },
                { label: '1896 - Calcutta - 1st time National Song (Vande Matram) sung by Tagore (Written by - Bankim Chatterjee)' },
                { label: '1901 - Calcutta - 1st time Gandhi appeared' },
                { label: '1905 - Benaras by Gopal Krishna Gokhale - Swadeshi Movement formally adopted' },
                { label: '1906 - Calcutta by Dadabhi Naoroji - 4 resolutions: Swaraj, Swadeshi, Boycott & National Education' },
                { label: '1907 - Surat by Ras Bihari Ghosh - Congress Split: Extremist & Moderate' },
                { label: '1911 - Calcutta - 1st time National Anthem (Jana Gana Mana) Sung (Written by Rabindranath Tagore)' },
                { label: '1916 - Lucknow by Ambika Charan Mazumdar - Merger of Congress & Lucknow Pact' },
                { label: '1917 - Calcutta by Annie Besant - 1st Women president of congress' },
                { label: '1924 - Belgaum by Mahatma Gandhi' },
                { label: '1925 - Kanpur by Sarojni Naidu - 1st Indian Women president of congress' },
                { label: '1929 - Lahore by Jawharlal Nehru - January 26th, 1930 - 1st Independence day; 31 Dec. 1930 - hosted flag on bank of Ravi' },
                { label: '1931 - Karachi by Sardar Patel' },
                { label: '1937 - Faizpur by Jawharlal Nehru - 1st session held in village' },
                { label: '1938 - Haripura by Subash Chandra Bose' },
                { label: '1939 - Tripuri by Rajendra Prasad' },
                { label: 'Last - in 1946 by J B Kriplani; at Meerut' },
            ],
        },
    ],
    left: [
        {
            label: 'Governor Generals',
            children: [
                { label: 'Warren Hasting (1773-1785) - Regulating Act 1773, Fitts India Act 1784, 1st Anglo Maratha War (1775-82), 2nd Anglo-Mysore War (1780-84), Asiatic Society of Bengal (1784), 1st newspaper Bengal Gazette by Hickey (1780)' },
                { label: 'Cornwallis (1786-1793) - 3rd Mysore War (1790-92), Treaty of Seringpatnam, Permanent Settlement (1793), Death - India (Tomb in Ghazipur), father of Indian Civil Services' },
                { label: 'Wellesley (1798-1805) - 2nd Maratha war (1803-05), 4th Mysore War (1799), Treaty of Bassein (1802) signed with Baji Rao II' },
                { label: 'Minto (1807-1813) - Treaty of Amritsar (1809) signed with Ranjit Singh' },
                { label: 'Hasting (1813-1823) - 3rd Maratha War (1817-19), Treaty of Sagauli Anglo-Nepal War (1814-16), Ryotwari System (1820) by Munro and Reed' },
                { label: 'William Bantick (1828-1835) - 1st Governor General of India; 1829 - Abolition of Sati; Suppression of Thug; Abolished Circuit Courts; Father of Modern Education - Macaulay\'s Minute (1835)' },
                { label: 'Metcalfe (1835-1836) - known as liberator of Indian Press' },
                { label: 'Auckland (1836-1842) - 1st Afghan War (1838-42)' },
                { label: 'Hardinge I (1844-1848) - Treaty of Lahore; 1st Anglo-Sikh War (1845-46)' },
                { label: 'Dalhousie (1848-1856) - Doctrine of Lapse (1848); 1st railway line (1853) Bombay-Thane (34 km); Widow Remarriage Act (1856); Postal Act, Telegraph lines; Wood\'s Dispatch (1854); founded PWD; 2nd Anglo-Sikh War (1848-49)' },
            ],
        },
        {
            label: 'Viceroys',
            children: [
                { label: 'Canning (1856-1857) - became 1st Viceroy of India; 1857 Revolt & EIC abolished' },
                { label: 'Mayo (1869-1872) - 1st Census in 1872 (incomplete & Unsynchronised); established Statistical Survey of India' },
                { label: 'Lytton (1876-1880) - Arms Act (1878); Vernacular Press Act (1878); 1st Delhi Durbar (1877) for Queen Victoria; age for Civil Services from 21 to 19 yrs' },
                { label: 'Ripon (1880-1884) - Ilbert Bill Controversy; repealed Vernacular Press Act; 1st synchronised & complete Census (1881); Father of Local Self Government; Hunter Commission (1882); Factory Act (1881); Formation of Congress' },
                { label: 'Dufferin (1884-1888) - Formation of Congress' },
                { label: 'Curzon (1899-1905) - Partition of Bengal; Indian University Act; Calcutta Corporation Act; Curzon-Kitchner controversy; Young husband mission (to Tibet)' },
                { label: 'Minto II (1905-1910) - Muslim League formed (1906) (by Aga Khan); Surat split' },
                { label: 'Hardinge II (1901-1916) - 3rd Delhi Durbar for King George V; Capital shifted from Calcutta to Delhi' },
                { label: 'Chelmsford (1916-1921) - Government of India Act, 1919; Rowlat Act; Jallianwala Bagh' },
            ],
        },
        {
            label: 'Associations formed before Congress',
            children: [
                { label: 'Bangabhasha Prakashka Sabha - in 1836; by Raja Rammohan Roy' },
                { label: 'East India Association - in 1866; by Dadabhai Naoroji' },
                { label: 'Poona Sarvajanik Sabha - in 1870; by M G Ranade' },
                { label: 'Indian league - in 1875; by Sisir Kumar Ghosh; Newspaper: Amrita Bazar Patrika (in Bengali)' },
                { label: 'Indian National Association - in 1876; by Surendranath Banerjee & Anand Mohan Bose' },
                { label: 'Bombay Presidency Association - in 1885; by Phirozshah Mehta, K T Telang & Badruddin Tyabji' },
                { label: 'Madras Mahajan Sabha - in 1884; By M. Viraraghavachari, G. Subramanian Iyer & P. Ananda Charlu' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 24 — Bengal Partition
// ─────────────────────────────────────────────────────────────
export const PAGE_BENGAL_PARTITION: TopicPage = {
    centerLabel: 'Bengal Partition',
    centerSub: '1905 & Nationalist Response',
    right: [
        {
            label: 'Reactionary Policies of Curzon',
            children: [
                { label: 'Calcutta Corp. Act - 1899' },
                { label: 'Official Secrets Act - 1904' },
                { label: 'Indian University Act - 1904' },
                { label: 'Bengal Partition - 1905' },
            ],
        },
        {
            label: 'Partition of Bengal',
            children: [
                { label: 'Given reason - Administrative Convenience' },
                { label: 'Originally to weaken the Bengal' },
                { label: 'Announced - July, 1905' },
                { label: 'Enforced - Oct, 1905' },
            ],
        },
        {
            label: 'Congress Sessions Response',
            children: [
                { label: '1905 - Banaras session by G K Gokhale - Approved Anti Partition / Swadeshi Movement' },
                { label: '1906 - Calcutta Session by Dadabhai Naoroji - 4 resolution: Swaraj, Swadeshi, Boycott & National Education' },
                { label: '1907 - Surat Session by Rash Behari Ghosh - divided into Extremist & Moderates' },
            ],
        },
        {
            label: 'Newspaper',
            children: [
                { label: 'Hitabadi - by Dwijendranath Tagore' },
                { label: 'Sanjibani - by Krishna Kumar Mitra' },
                { label: 'Bengalee - by Surendranath Banerjee / Girish Chandra Ghosh' },
                { label: 'Maratha (in english) & Kesari (in marathi) - by Bal Gangadhar Tilak' },
            ],
        },
        {
            label: 'Leaders',
            children: [
                { label: 'Bal Gangadhar Tilak - Poona/Bombay; Organised Ganpati, Shivaji festivals; father of Indian unrest (by Valentine)' },
                { label: 'Syed Hyeder Raza - Delhi' },
                { label: 'Chidambaram Pillai - Madras' },
                { label: 'Lala Lajpat Roy - Punjab' },
            ],
        },
        {
            label: 'Morley-Minto Reform - Indian Councils Act 1909',
            children: [
                { label: 'Separate Electorate for Muslims' },
                { label: 'One Indian in Viceroy Executive Council & the 1st Indian - Satyendraprasad Sinha' },
            ],
        },
        {
            label: 'Annulment of Partition',
            children: [
                { label: 'Capital shifted Calcutta to Delhi (1912)' },
                { label: '3 Delhi Darbar - 1877, 1903 & 1911' },
                { label: '3rd Delhi Durbar (1911) - by Hardinge II; Coronation of King George V 1879' },
            ],
        },
    ],
    left: [
        {
            label: 'Revolutionary Movements Timeline',
            children: [
                { label: '1879 - Ramosi Peasant Force in Maharashtra by Vasudev Balwant Phadke' },
                { label: '1890 - Shivaji & Ganpati festival organised' },
                { label: '1897 - Chapekar Brothers (Damodar & Balkrishna) killed W C Rand (Plague Commissioner)' },
                { label: '1899 - Mitra Mela in Poona by Savarkar Brothers' },
                { label: '1902 - Anushilan Samiti in Bengal by Satish chandra Bashu, Jatindranath Banerjee, Barindra Kumar Ghosh; In Patna by Sachin Sanyal' },
                { label: '1904 - Mitra Mela was merged with Abhinav Bahrat Society - by V D Savarkar' },
                { label: '1905 - Indian Home Rule and Indian House by Shyamji Krishna Verma' },
                { label: '1907 - Madam Bhikaji Cama hoisted Indian flag in Stuttgart, Germany' },
                { label: '1908 - Alipur Bomb / Manichtolla bomb Conspiracy by Prafulla Chake, Khudiram Bose, Kanailal Dutta, Aurobindo Ghosh' },
                { label: '1909 - Madan Lal Dhingra killed Curzon Wyllie; AMT jackson killed by Anant Lakshman Kanhere' },
                { label: '1913 - Ghadra Party in San Francisco, USA by Lala Hardayal, Sokan Singh Bhakna, Barkatullah, Parmanand & Kartar singh' },
                { label: '1914 - Komagata Maru Event (Japanese ship) - Sailed form Japan & then Hong Kong - Singapore - Canada; 1st world war started' },
                { label: '1915 - Berlin Committee formed by Virendranath Chattopadhyaya (Indian Independence Committee)' },
                { label: '1916 - Home Rule League started by Bal Gangadhar Tilak (Poona) & Annie Besant (Madras)' },
                { label: '1916 - Lucknow Pact between INC & Muslim League' },
                { label: '1917 - Champaran Satyagraha (Gandhi’s first satyagraha in India)' },
                { label: '1918 - Kheda Satyagraha (Gujarat)' },
                { label: '1918 - Ahmedabad Mill Strike' },
                { label: '1919 - Rowlatt Act passed' },
                { label: '1919 - Jallianwala Bagh Massacre (13 April)' },
                { label: '1919 - Khilafat Movement begins' },
                { label: '1920 - Non Cooperation Movement launched' },
                { label: '1922 - Chauri Chaura Incident' },
            ],
        },
    ]
}




// ─────────────────────────────────────────────────────────────
// PAGE 25 — Emergence of Gandhi
// ─────────────────────────────────────────────────────────────
export const PAGE_GANDHI: TopicPage = {
    centerLabel: 'Emergence of',
    centerSub: 'Gandhi',
    right: [
        {
            label: 'Gandhiji',
            children: [
                { label: 'Full name - Mohan Das Karamchand Gandhi' },
                { label: 'Birth - 2 Oct. 1869; in Porbandar, Gujarat' },
                { label: 'Mother - Putlibai Gandhi' },
                { label: 'Father - Karamchand Gandhi' },
                { label: 'Political guru - Gopal Krishna Gokhale' },
                {
                    label: 'In Africa',
                    children: [
                        { label: 'Setup Natal India Congress (in 1894)' },
                        { label: 'Started Indian Opinion Newspaper (1903)' },
                        { label: 'Setup Phoenix Farm (1904) & Tolstoy Farm (1910)' },
                    ],
                },
            ],
        },
        {
            label: '1915',
            children: [
                { label: '9 January - Back to INDIA' },
            ],
        },
        {
            label: '1916',
            children: [
                { label: '1st public appearance of Gandhi during inauguration of Banaras Hindu University' },
                { label: 'Founded by - Madan Mohan Malaviya' },
            ],
        },
        {
            label: '1917',
            children: [
                {
                    label: 'Champaran Satyagrah',
                    children: [
                        { label: 'Rajkumar Shukla invited him against Tinkhathiya system' },
                        { label: '1st Civil Disobedient Movement' },
                    ],
                },
            ],
        },
        {
            label: '1918',
            children: [
                {
                    label: 'Ahamdabad Mill Strike',
                    children: [
                        { label: 'Anusuiya Sarabhai invited him' },
                        { label: '1st hunger strike' },
                    ],
                },
                {
                    label: 'Kheda Satyagrah',
                    children: [
                        { label: 'Met Sardar Patel' },
                        { label: '1st Non-cooperation movement' },
                    ],
                },
            ],
        },
        {
            label: 'GoI Act 1919',
            children: [
                { label: 'Montagu-Chelmsford Reforms' },
                { label: 'Montagu: Secretary; Chelmsford: Viceroy' },
                { label: 'Extended Separate electorate to Anglo-Indians & Christians' },
                { label: 'Dyarchy at Provinces' },
                { label: 'Introduced Bicameral Legislature at Centre' },
            ],
        },
        {
            label: 'Rowlatt Satyagrah, 1919',
            children: [
                { label: 'Against Rowlatt Act (No Daleel, no Waquil, no Appeal sidha Jail) (Black Act)' },
                { label: 'Suggested by Sydney Rowlatt' },
                { label: 'Originally called - Anarchial & Revolutionary Crimes act' },
                { label: '6 April - Satyagrah launched' },
                { label: '9 April - arrest of Saifuddin Kitchlew & Dr. Satyapal' },
            ],
        },
    ],
    left: [
        {
            label: 'Jallianwalla Bagh Massacre',
            children: [
                { label: '13 April (Baisakhi) 1919; at Amritsar' },
                { label: 'General Dyer closed the only exit & open fired at the crowd (Responsible - Reginald Dyer)' },
                { label: 'Udham Singh (Ram Mohammed Singh Azad) killed Michael O\' Dyer (who supported Reginald Dyer)' },
                { label: 'Rabindranath returned \'knighthood\' title' },
                { label: 'Gandhi returned \'Kaisar-i-Hind\' title' },
                { label: 'Hunter Commission setup to investigate' },
                { label: 'Indian National Liberation Federation formed by Surendranath Banerjee' },
            ],
        },
        {
            label: 'Khilafat Andolan',
            children: [
                { label: '1918 (WW-I got over)' },
                { label: 'Khilafat Committee by Ali Brothers' },
                { label: 'All India Khilafat Conference - Nov. 1919 (at Delhi) led by Gandhi' },
                { label: 'Opposed by Congress & B. G Tilak' },
            ],
        },
        {
            label: 'Non-Cooperation Movement',
            children: [
                { label: 'In 1920; against Jallinwala Bagh Massacre' },
                { label: 'Hindu-Muslim unity seen' },
                { label: '1921 - Tilak Swaraj Fund in remembrance of B. G Tilak' },
                { label: 'Local struggles - Eka Movement (UP), Mappila Revolt (Malaba) (1921)' },
                { label: 'Endorsed in Khilafat Andolan' },
                {
                    label: '1922',
                    children: [
                        { label: '5 Feb - Chauri Chaura incident (at Gorakhpur) (aftermath of NCM)' },
                        { label: 'Gandhi withdraws Non-Cooperation movement & later suspended in Bardoli session' },
                        {
                            label: 'No changers',
                            children: [
                                { label: 'Councils were Boycotted' },
                                { label: 'Rajendra Prasad, Vallabhbhai Patel & M A Ansari' },
                                { label: 'Focused on constructive work' },
                            ],
                        },
                        {
                            label: 'Pro changers',
                            children: [
                                { label: 'Councils entry' },
                                { label: 'Gandhi opposed the idea' },
                                { label: 'C R Das, Motilal Nehru & Ajmal Khan' },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            label: 'All India Khilafat Swaraj Party',
            children: [
                { label: 'Pro changers party' },
                { label: 'On 1st Jan. 1923; by C R Das (President) & Motilal Nehru (Secretary)' },
                { label: 'Defeated: Public Safety Bill 1928' },
                { label: 'Divided into Responsivists & Non-Responsivists' },
            ],
        },
        {
            label: '1924',
            children: [
                { label: 'Belgaum session presided by Gandhi' },
                { label: 'Accepted Swaraj Party within Congress' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 26 — Civil Disobedience Movement
// ─────────────────────────────────────────────────────────────
export const PAGE_CDM: TopicPage = {
    centerLabel: 'Civil Disobedience',
    centerSub: 'Movement',
    right: [
        {
            label: 'Simon Commission',
            children: [
                { label: '1927 - by John Simon' },
                { label: '1928 - arrived India with 7 membered Commission (all white, no Indians)' },
                {
                    label: 'Response',
                    children: [
                        { label: 'Nehru Report (1928) under Motilal Nehru' },
                        { label: 'Delhi proposals by Muslim League' },
                        { label: '14 points by Jinnah' },
                        { label: 'Delhi Manifesto by congress' },
                        { label: '"Simon Go Back" by Yusuf Meherally' },
                        { label: 'Madras Session of Congress (1928) to boycott Simon Commission' },
                        { label: 'Special Session (only in Emergency)' },
                    ],
                },
            ],
        },
        {
            label: 'Lahore Session',
            children: [
                { label: 'In 1929; by Jawaharlal Nehru' },
                { label: 'Boycott 1st RTC' },
                { label: 'Goal - Purna Swaraj' },
                { label: '26 Jan 1930 - 1st Independence day' },
                { label: '31 Dec. 1930 - hosted flag on bank of Ravi' },
                { label: 'Launched Civil Disobedience Movement' },
            ],
        },
        {
            label: 'Dandi March',
            children: [
                { label: 'Start - 12 March 1930; end - 4 April 1930' },
                { label: 'From Sabarmati to Dandi (240 miles) to break Salt law' },
                { label: '78 delegates' },
                { label: '4 May - Gandhiji in Jail' },
                {
                    label: 'Spread',
                    children: [
                        { label: 'In Ryotwari - no payment of revenue' },
                        { label: 'In Zamindari area - no chowkidar tax' },
                        { label: 'In Central Province - defiance of forest laws' },
                    ],
                },
                {
                    label: 'Leaders',
                    children: [
                        { label: 'C Rajagopalachari - Tamil Nadu' },
                        { label: 'K Kelappan - Malabar' },
                        { label: 'Gopalbandhu Choudhary - Orissa' },
                        { label: 'Ambuka Kant Sinha - Bihar' },
                        { label: 'Khan Abdul Ghaffar Khan - Peshawar' },
                        { label: 'Sarojani Naidu - Dharsana' },
                        { label: 'Rani Gaidinliu - Manipur & Nagaland' },
                    ],
                },
            ],
        },
        {
            label: 'Gandhi Irwin Pact',
            children: [
                { label: '14 Feb. 1931' },
                { label: 'Irwin\'s demand - Suspend CDM & join 2nd RTC' },
                { label: 'Gandhi\'s demand - Release prisoners, not convicted of violence' },
                { label: 'Give property back not sold to third-party' },
                { label: 'Right to produce salt for consumption' },
            ],
        },
        {
            label: 'Karachi Session',
            children: [
                { label: 'In 1931; by Sardar Patel' },
                { label: 'Congress participate 2nd RTC' },
                { label: 'Suspended CDM' },
                { label: 'Purna Swaraj meaning explained' },
                {
                    label: '2 Resolution',
                    children: [
                        { label: 'Fundamental Rights' },
                        { label: 'National Economic Policy' },
                    ],
                },
            ],
        },
        {
            label: 'Round Table Conference',
            children: [
                { label: 'In London' },
                { label: '1st - 1930' },
                { label: '2nd - 1931; Gandhiji Participated' },
                { label: '3rd - 1932' },
                { label: 'B R Ambedkar participated in all' },
            ],
        },
    ],
    left: [
        {
            label: 'Socialism',
            children: [
                { label: 'Reason - Russian Revolution (1917)' },
                {
                    label: 'Formation of Parties',
                    children: [
                        { label: 'Communist Party of India (in 1920) by M N Roy; in Tashkent, Uzbekistan' },
                        { label: 'Kanpur Bolshevik Conspiracy Case (in 1924) SA Dange, Muzaffar Ahmed, Shaukat, Usmani' },
                        { label: 'All India Trade Union Congress (in 1920)' },
                        { label: 'NM Joshi, Lala Lajpat Rai, Dewan Chaman Lal, Joseph Baptisto' },
                        { label: 'Father of Trade Union - NM Lokhande, founded Bombay Mill Association' },
                    ],
                },
                {
                    label: 'Caste Movement',
                    children: [
                        { label: 'Self Respect Movements (in 1924) by E V Ramaswamy Naicker' },
                        { label: 'Mahad Satyagrah (in 1927) by Dr. B R Ambedkar' },
                    ],
                },
                {
                    label: 'Novels & Books',
                    children: [
                        { label: 'Bandi Jiwan - by Sachin Sanyal' },
                        { label: 'Pather Dabi - by Sharat Chandra Chatterjee' },
                        { label: 'Philosophy of Bomb - by B C Vohro' },
                    ],
                },
            ],
        },
        {
            label: 'In Punjab-UP-Bihar',
            children: [
                {
                    label: 'Hindustan Republican Association (1924)',
                    children: [
                        { label: 'At Kanpur' },
                        { label: 'By Ramprashad Bismil, J C Chatterjee, Sachin Sanyal' },
                        { label: 'Kakori Incident (1925) in Kakori, Lucknow' },
                        { label: 'By Ashfaqulla, Roshan Singh, Ram Prashad Bismil, Rajendra Lahiri (hanged till death)' },
                    ],
                },
                {
                    label: 'Hindustan Socialist Republican Association (1928)',
                    children: [
                        { label: 'In Ferozshah Kotla' },
                        { label: 'Chandra Shekhar Azad, Bhagat Singh, Sukhdev' },
                        { label: '1928 - Bhagat Singh, Sukhdev & Rajguru killed Saunders' },
                        { label: '23 March 1931 - were hanged' },
                        { label: 'Bombed in Council of Legislative Assembly (1929) by Bhagat Singh & Batukeshwar Dutt' },
                    ],
                },
            ],
        },
        {
            label: 'In Bengal',
            children: [
                { label: 'Chittagong Armory Raid (1930) by Surya Sen' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 27 — Quit India Movement
// ─────────────────────────────────────────────────────────────
export const PAGE_QUIT_INDIA: TopicPage = {
    centerLabel: 'Quit India',
    centerSub: 'Movement',
    right: [
        {
            label: 'Communal Award',
            children: [
                { label: 'In 1932; by Ramsay MacDonald' },
                { label: 'Separate Electorate for Depressed Classes (1932); 1st by Ambedkar in RTC' },
            ],
        },
        {
            label: 'Poona Pact',
            children: [
                { label: 'In 1932; between Ambedkar & Gandhi / Madan Mohan Malwiye' },
                { label: 'Fast unto death until communal award is taken back' },
                { label: 'Gandhi in Yerwada Jail, Poona' },
                { label: 'All India Anti Untouchability League setup' },
                { label: 'Harijan (weekly)' },
                { label: 'Harijan Sewak Sangh (1932)' },
            ],
        },
        {
            label: 'GoI Act 1935',
            children: [
                { label: 'Abolished Dyarchy at Provinces' },
                { label: 'Introduced Dyarchy at Centre' },
                { label: 'Bicameral Legislature - 6 out of 11 provinces' },
                { label: 'All India Federation (didn\'t came into effect)' },
            ],
        },
        {
            label: 'Congress Session',
            children: [
                {
                    label: '1936 - Lucknow',
                    children: [
                        { label: 'All India Kishan Sabha (1936) by Sahjanand Saraswati' },
                        { label: 'Congress Socialist Party (1934) by J P Narayan, Rammanohar Lohiya, A N Dev & Minu Mahani' },
                    ],
                },
                { label: '1937 - Faizpur - 1st session held in Village' },
                {
                    label: '1938 - Haripura, Gujarat',
                    children: [
                        { label: 'By S C Bose' },
                        { label: 'National Planning Committee (1938)' },
                    ],
                },
                {
                    label: '1939 - Tripuri, Jabalpur, MP',
                    children: [
                        { label: 'Pattabhi Sittaramaiyya vs S C Bose (won)' },
                        { label: 'S C Bose resigned' },
                        { label: 'All India Forward Block (1939) by S C Bose' },
                    ],
                },
            ],
        },
        {
            label: 'World War II',
            children: [
                { label: 'Allied - Britain, USA, USSR' },
                { label: 'Axis - Germany, Italy, Japan' },
                {
                    label: 'Congress offered to Linlithgow Viceroy',
                    children: [
                        { label: 'Constituent Assembly' },
                        { label: 'Responsible Government' },
                        { label: 'Oct. 1939 - Congress Ministry resigned' },
                    ],
                },
            ],
        },
        {
            label: 'August offer 1940',
            children: [
                { label: 'Dominion Status rejected' },
                {
                    label: 'Individual Satyagrah by Gandhiji',
                    children: [
                        { label: '1st - Vinoba Bhave' },
                        { label: '2nd - J L Nehru' },
                        { label: '3rd - Brahma Dutt' },
                    ],
                },
            ],
        },
        {
            label: 'Cripps Mission',
            children: [
                { label: 'In 1942; by Stafford Cripps' },
                { label: 'Dominion Status rejected' },
                { label: 'Proposals: Formation of a Constituent Assembly' },
                { label: 'Indian Union with Dominion Status' },
                { label: 'Acceptance of the New Constitution' },
                { label: 'Continued British Authority' },
            ],
        },
    ],
    left: [
        {
            label: 'Quit India Movement',
            children: [
                { label: 'All leader arrested on 1st day' },
                { label: '9 Aug. 1942; leaderless movement' },
                { label: 'Aruna Asaf Ali president of CWC' },
                { label: 'Usha Mehta - underground radio in Bombay' },
                {
                    label: 'Parallel Government',
                    children: [
                        { label: 'Ballia - Chittu Pandy' },
                        { label: 'Tamluk - Jatiya Sarkar' },
                        { label: 'Satara - Prati Sarkar' },
                    ],
                },
            ],
        },
        {
            label: 'Indian National Army',
            children: [
                { label: 'By Mohan Singh; at Singapore (in 1942)' },
                { label: 'Later led by - Rash Behari Bose' },
                { label: 'Next leader - S C Bose (in 1943)' },
                { label: 'Women Regiment named after Rani Lakshmibai' },
                { label: '15 Aug - Japan Surrendered' },
                { label: '1st trial - against Prem Kumar Sehgal, Shah Nawaz Khan and Gurbaksh Singh Dhillon' },
            ],
        },
        {
            label: 'Cabinet Mission Plan',
            children: [
                { label: 'By Clement Attlee (PM of Britain)' },
                { label: '3 membered - Stafford Cripps, AV Alexander & Pathic Lawrence' },
                { label: 'Direct Action Day by Jinnah (16 Aug. 1946)' },
            ],
        },
        {
            label: 'Indian Independence Act, 1947',
            children: [
                { label: 'Known as - Mountbatten plan / Partition plan' },
                { label: 'By Mountbatten' },
                { label: 'West Pakistan separated from East Pakistan (1971) during Indira Gandhi (then PM)' },
            ],
        },
    ],
};

// ─────────────────────────────────────────────────────────────
// PAGE 28 — Bhakti & Sufi Movements
// ─────────────────────────────────────────────────────────────
export const PAGE_BHAKTI_SUFI: TopicPage = {
    centerLabel: 'Bhakti & Sufi',
    centerSub: 'Movements',
    right: [
        {
            label: 'Main Features',
            children: [
                { label: 'Discarded Rituals & Sacrifices' },
                { label: 'Monotheistic (Worship of single god)' },
                {
                    label: 'God has either Form or Formless',
                    children: [
                        {
                            label: 'Form - Saguna',
                            children: [
                                { label: 'Shiva followers - Nayanars' },
                                { label: 'Vishnu followers - Alvars' },
                                { label: '1st female alvar - Andal' },
                            ],
                        },
                        { label: 'Formless - Nirguna' },
                    ],
                },
            ],
        },
        {
            label: 'Bhakti Philosophy',
            children: [
                { label: 'Vishishtadvaita - Ramanujacharya (Atma is a part of Brahman)' },
                { label: 'Dvaitadvaita / Bhedabhed - NimbarkAcharya' },
                { label: 'Dvait - MadhvaAcharya (Dualism)' },
                { label: 'Shuddhadvaita - Vallabhachairya (The world is realistic; Idolistic worship)' },
                { label: 'Advaita - Shankracharya (The life & world is a Myth; didn\'t believe in idol worship)' },
            ],
        },
        {
            label: 'Bhakti Saints',
            children: [
                { label: 'Ramanujacharya (1017-1137) - founder of Vishistadvaita' },
                { label: 'Ramananda (14-15 century) - Belonged to Nirguna sect (from North India); Disciple - Kabir das' },
                { label: 'Kabir (1400-1510) - Kabir\'s Doha - Criticises Hindu / Islamic dharma; Belong to Nirguna sect; Preachings compilation - Bijaka' },
                { label: 'Guru Nanak (1469-1538) - Belong to Nirguna sect & Khatri community' },
                { label: 'Vallabhacharya (1479-1531) - Gave Shuddhadvaita Philosophy & philosophy of "Pushti Marg"; Said - Ram & Krishna are avatar of Vishnu' },
                { label: 'Vidyapati (14-15 Century) - Composed Padavali - love ballads of Radha & Krishna' },
                { label: 'Chaitanya (1486-1533) - Bengal Vaishnavism - Propounded bhakti movement in Bengal; King of Gaudiya (Gaudiya Vaishnavism)' },
                { label: 'Purandar Das (1480-1564) - Father of Carnatic Music (South India music)' },
                { label: 'Mirabai (1498-1546) - Rathore Princess & Daughter-in-law of Rana Sanga (of Mewar); Bhakt of Krishna' },
                { label: 'Surdas (1483-1563) - Blind & Belong to Agra; Bhakt of Krishna' },
                { label: 'Tulsidas (1532-1623) - Bhakt of Ram; famous writing - Ramcharithramanas, Kavitawali, Gitawali' },
                { label: 'Dadu Dayal (1544-1603) - belonged to Nirguna sect; founder of Dadu Panth' },
                { label: 'Shankara Deva (1449-1568) - spread bhakti movement across Assam; Profounder of Sattriya dance; gave Borgect' },
                { label: 'Thyagaraja (1767-1847) - from Tamil Nadu; Bhakt of Ram' },
            ],
        },
        {
            label: 'Bhakti Saints of Maharashtra',
            children: [
                { label: 'Jnanesvara / Jnanadeva (1271-1296) - Founder of Bhakti movement in Maharashtra; wrote - Bhavarthadipika (commentary of Bhagvad Gita)' },
                { label: 'Namadeva (1270-1350) - founder of Varkari sect' },
                { label: 'Eknath (1533-1599) - wrote - Bhavartha Ramayana' },
                { label: 'Tukaram (1598-1650) - Wrote - Abhang (Devotional Poetry)' },
                { label: 'Ramdas (1608-1681) - Wrote - Dasabodha (Compilation of his Sermons)' },
            ],
        },
        {
            label: 'Bhakti Saints of Karnataka',
            children: [
                { label: 'Basvana - Founded Lingayat/Virshaiva sect; initially Jaina & minister in the court of Chalukya king in 12th century' },
            ],
        },
    ],
    left: [
        {
            label: 'Origin of Sufi',
            children: [
                { label: 'Land of Khafir (where only Hindu stayed) converted to Land of Islam (Dar-ul-Herb)' },
                { label: 'Through Jihad (religious war)' },
                { label: 'Mujahid (attains jannat on jihad)' },
            ],
        },
        {
            label: 'SUFI Words & their Meanings',
            children: [
                { label: 'Tasawwuf - Sufism' },
                { label: 'Shaikh / Pir / Murshid - Spiritual teacher' },
                { label: 'Murid - Disciple' },
                { label: 'Khalifah - Successor' },
                { label: 'Khanqah - The hospice' },
                { label: 'Samma - Musical recital' },
                { label: 'Raksa - Dance' },
                { label: 'Fana - Self annihilation' },
                { label: 'Ziyarat - Pilgrimage to tombs of Sufi Saints' },
            ],
        },
        {
            label: 'SUFI Saints',
            children: [
                { label: 'Khwaja Ali Hujjwiri (11th Century) - known as Data Ganj Baksh' },
                { label: 'Shaikh Bahauddin Zakariya (1182-1262) - Founded leading Khanqah in India (at Multan); Founder of Suhara-Wardi Order' },
                { label: 'Khwaja Muinuddin Chisti (1141-1236) - Founder of the Chisti Order' },
                {
                    label: 'Other Saints of Chisti Order',
                    children: [
                        { label: 'Sheikh Hamiduddin Nagauri (1192-1274)' },
                        { label: 'Khwaja Qutubuddin Bakhtiyar Kaki - Qutubuddin Aibak (Disciple) started Qutub Minar on his name (1206)' },
                        { label: 'Baba Jariduddin Ganj-i-Shakar (1175-1265) - Popularly Known as BABA FARID' },
                        { label: 'Shaikh Nizamuddin Auliya (1236-1325) - Popularly Known as Mehboob-i-illahi' },
                        { label: 'Syed Muhammad Gesu Daraz - Popularly known as Bandanawaz' },
                        { label: 'Shaikh Nasiruddin Mahmud - Later known as Chirag-i-Delhi' },
                    ],
                },
                { label: 'Shaikh Badruddin Samarkandi (13th Century) - Founded Firdausi Order' },
            ],
        },
        {
            label: 'Sikh Guru',
            children: [
                {
                    label: 'Guru Nanak Dev (1469-1539)',
                    children: [
                        { label: 'Born - Talwandi (Nankana Sahib)' },
                        { label: 'Death - Kartarpur' },
                        { label: 'Started the institution of Guru Ka Langar' },
                        { label: 'Started Langar System' },
                        { label: 'Contemporary of Babur' },
                    ],
                },
                { label: 'Guru Angad Dev (1539-1552) - Introduced Gurumukhi Script' },
                { label: 'Guru Amardas Sahib (1552-1574) - Introduced the Anand Karaj; Established Manji & Piri system; Contemporary of Akbar' },
                { label: 'Guru Ram Das (1574-1581) - Founder of Amritsar; started the construction of Golden Temple, Amritsar; requested the Muslim Sufi, Mian Mir to lay cornerstone of Harmandir Sahib' },
                { label: 'Guru Arjan Dev (1581-1606) - Compiled Adi Granth; Complete the construction of Sri Darbar Sahib (Golden Temple); Executed by Jahangir' },
                { label: 'Guru Har Gobind Sahib (1606-1644) - Son of Guru Arjan Dev, known as Soldier Saint; waged wars against Jahangir & Shah Jahan; created Akal Takht (1609)' },
                { label: 'Guru Har Rai Sahib (1644-1661) - gave shelter to Dara Shikoh; contemporary to Aurangzeb' },
                { label: 'Guru Har Krishan Sahib (1661-1664) - Youngest guru (at the age of 5); contemporary to Aurangzeb; died of Smallpox' },
                { label: 'Guru Tegh Bahadur Sahib (1665-1675) - established the town, Anandpur; opposed the forced conversion of Hindu Kashmiri Pandits; prosecuted by Aurangzeb (1675)' },
                { label: 'Guru Gobind Singh (1675-1708) - started Khalsa Panth (1699); Last Sikh Guru & passed Guruship to the Guru Granth Sahib; Introduced the Anand Karaj; Assassinated by two Afghans, sent by Wazir Khan' },
            ],
        },
    ],
};


export const ALL_PAGES_1_TO_28: TopicPage[] = [
    PAGE_STONE_AGE,           // 1  — Stone Age
    PAGE_IVC,                 // 2  — Indus Valley Civilisation
    PAGE_VEDIC,               // 3  — Vedic Age
    PAGE_JAINISM,             // 4  — Jainism
    PAGE_BUDDHISM,            // 5  — Buddhism
    PAGE_MAHAJANPADAS,        // 6  — Mahajanpadas
    PAGE_MAURYA,              // 7  — Maurya Empire
    PAGE_POST_MAURYA,         // 8  — Post-Maurya
    PAGE_SANGAM,              // 9  — Sangam Age
    PAGE_GUPTA,               // 10 — Gupta Empire
    PAGE_POST_GUPTA,          // 11 — Post-Gupta
    PAGE_CHOLA,               // 12 — Chola Empire
    PAGE_DELHI_SULTANATE_1,   // 13 — Delhi Sultanate (Part 1)
    PAGE_DELHI_SULTANATE_2,   // 14 — Delhi Sultanate (Part 2)
    PAGE_VIJAYANAGARA,        // 15 — Vijayanagara
    PAGE_BAHMANIS,            // 16 — Bahmani Kingdom
    PAGE_MUGHAL_1,            // 17 — Mughal Empire (Part 1)
    PAGE_MUGHAL_2,            // 18 — Mughal Empire (Part 2)
    PAGE_EUROPEANS,           // 19 — Europeans in India
    PAGE_MARATHAS,            // 20 — Marathas
    PAGE_SOCIO_RELIGIOUS,     // 21 — Socio-Religious Reforms
    PAGE_REVOLT_1857,         // 22 — Revolt of 1857
    PAGE_INC,                 // 23 — Indian National Congress
    PAGE_BENGAL_PARTITION,    // 24 — Bengal Partition
    PAGE_GANDHI,              // 25 — Gandhi Era
    PAGE_CDM,                 // 26 — Civil Disobedience Movement
    PAGE_QUIT_INDIA,          // 27 — Quit India Movement
    PAGE_BHAKTI_SUFI,         // 28 — Bhakti & Sufi Movements
];