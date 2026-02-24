import { Node, Edge } from 'reactflow';

export const initialNodes: Node[] = [
  // MAIN ROOT
  {
    id: 'modern-history-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1757, importance: 1 },
      label: 'Modern Indian History',
      description: 'A comprehensive timeline of events from the mid-18th century to India\'s independence in 1947.',
      hasChildren: true,
      isExpanded: true
    },
    position: { x: 800, y: 50 },
  },

  // PHASE 1
  {
    id: 'phase-company-rule',
    type: 'custom',
    data: {
      meta: { category: 'phase', yearStart: 1757, importance: 1 },
      label: 'Phase 1: Company Rule (1757 - 1857)',
      description: 'Period of British East India Company\'s territorial conquest, economic policies, and early resistance.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 400, y: 200 },
  },

  // PHASE 2
  {
    id: 'phase-nationalism',
    type: 'custom',
    data: {
      meta: { category: 'phase', yearStart: 1858, importance: 1 },
      label: 'Phase 2: Rise of Nationalism (1858 - 1914)',
      description: 'The era of Crown Rule, socio-religious awakening, and the birth of organized political movements.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 800, y: 200 },
  },

  // PHASE 3
  {
    id: 'phase-independence',
    type: 'custom',
    data: {
      meta: { category: 'phase', yearStart: 1915, importance: 1 },
      label: 'Phase 3: Road to Independence (1915 - 1947)',
      description: 'The Gandhian mass movements, constitutional reforms, and the final struggle for freedom.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 1200, y: 200 },
  },

  // SECTION 1: ADVENT OF EUROPEANS
  {
    id: 'advent-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1757, importance: 1 },
      label: 'Advent of Europeans (1498)',
      description: 'Entry of European trading powers into India from 1498 onwards. Covers Portuguese, Dutch, English, French, Danes and Anglo-French rivalry.',
      hasChildren: true,
      isExpanded: true
    },
    position: { x: 200, y: 400 },
  },
  {
    id: 'treaty-tordesillas',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1757, importance: 3 },
      label: 'Treaty of Tordesillas (1494)',
      description: 'Signed on 7 June 1494 between Spain and Portugal. Divided the world into two spheres: East for Portugal and West for Spain.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 50, y: 600 },
  },
  {
    id: 'portuguese',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1961, importance: 2 },
      label: 'Portuguese (1498)',
      description: 'Vasco da Gama arrived at Calicut in 1498 during Zamorin’s rule. Introduced tobacco and cashew. First to arrive and last to leave (Goa liberated 1961). Important governors: Francisco de Almeida (Blue Water Policy), Afonso de Albuquerque (Captured Goa 1510), Nuno da Cunha (Capital shifted to Goa 1530).',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 200, y: 600 },
  },
  {
    id: 'dutch',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1741, importance: 3 },
      label: 'Dutch (1602)',
      description: 'Dutch East India Company formed in 1602. First factory at Masulipatnam (1605). Defeated in Battle of Colachel (1741) and Battle of Chinsurah (1759).',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 400, y: 600 },
  },
  {
    id: 'english',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1757, importance: 2 },
      label: 'English East India Company (1600)',
      description: 'EIC formed in 1599. Royal Charter by Queen Elizabeth I (1600). William Hawkins (1608), Sir Thomas Roe (1615). First permanent factory at Surat (1613).',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 600, y: 600 },
  },
  {
    id: 'french',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1744, importance: 3 },
      label: 'French (1668)',
      description: 'First factory at Surat (1668). Rivalry with British led to Carnatic Wars (1744–1763). Final defeat in Third Carnatic War.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 800, y: 600 },
  },
  {
    id: 'carnatic-wars',
    type: 'custom',
    data: {
      meta: { category: 'war', yearStart: 1744, importance: 3 },
      label: 'Carnatic Wars (1744–1763)',
      description: 'Three Anglo-French wars. 1st War ended with Treaty of Aix-la-Chapelle. 2nd ended with Treaty of Pondicherry. 3rd ended with Treaty of Paris. British emerged dominant.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1000, y: 600 },
  },

  // SECTION 2: BRITISH EXPANSION
  {
    id: 'expansion-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1757, importance: 1 },
      label: 'British Expansion (1757)',
      description: 'Consolidation of British rule through wars and policies across Bengal, Mysore, Punjab, and Afghan regions.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 800, y: 700 },
  },
  {
    id: 'plassey',
    type: 'custom',
    data: {
      meta: { category: 'war', yearStart: 1757, importance: 3 },
      label: 'Battle of Plassey (1757)',
      description: 'Fought between Robert Clive and Siraj-ud-Daulah. Mir Jafar betrayed Siraj. Beginning of British political rule in India.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 200, y: 900 },
  },
  {
    id: 'buxar',
    type: 'custom',
    data: {
      meta: { category: 'war', yearStart: 1764, importance: 3 },
      label: 'Battle of Buxar (1764)',
      description: 'British (Hector Munro) defeated Mir Qasim, Shuja-ud-Daula, and Shah Alam II. Led to Treaty of Allahabad (1765) and Diwani rights.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 400, y: 900 },
  },
  {
    id: 'dual-government',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1765, importance: 3 },
      label: 'Dual Government (1765)',
      description: 'After Treaty of Allahabad. Company got Diwani (Revenue) rights; Nizamat nominally remained with Nawab. Abolished by Warren Hastings in 1772.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 600, y: 900 },
  },
  {
    id: 'anglo-mysore',
    type: 'custom',
    data: {
      meta: { category: 'war', yearStart: 1767, importance: 3 },
      label: 'Anglo-Mysore Wars (1767–1799)',
      description: 'Four wars between British and Mysore. Haider Ali and Tipu Sultan resisted. Tipu died in 1799 (Fourth War). British dominance in South India established.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 800, y: 900 },
  },
  {
    id: 'subsidiary-alliance',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1798, importance: 3 },
      label: 'Subsidiary Alliance (1798)',
      description: 'Introduced by Lord Wellesley. Indian rulers had to maintain British troops and seek permission for alliances.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1000, y: 900 },
  },
  {
    id: 'anglo-sikh',
    type: 'custom',
    data: {
      meta: { category: 'war', yearStart: 1845, importance: 3 },
      label: 'Anglo-Sikh Wars (1845–1849)',
      description: 'Two wars after death of Ranjit Singh. Ended with annexation of Punjab. Kohinoor taken. Duleep Singh exiled.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1200, y: 900 },
  },
  {
    id: 'anglo-afghan',
    type: 'custom',
    data: {
      meta: { category: 'war', yearStart: 1839, importance: 3 },
      label: 'Anglo-Afghan Wars',
      description: 'Three wars (1839–1919). British aimed to make Afghanistan a buffer state against Russia. Treaty of Gandamak (1879). Durand Line drawn in 1893.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1400, y: 900 },
  },

  // SECTION 3: LAND REVENUE SYSTEMS
  {
    id: 'revenue-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1793, importance: 1 },
      label: 'Land Revenue Systems (1793)',
      description: 'British economic policies and taxation systems in India.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 400, y: 1050 },
  },
  {
    id: 'permanent-settlement',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1793, importance: 3 },
      label: 'Permanent Settlement (1793)',
      description: 'Introduced by Lord Cornwallis. Zamindars recognized as landowners. Revenue fixed permanently. Sunset Law applied.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 200, y: 1200 },
  },
  {
    id: 'ryotwari',
    type: 'custom',
    data: {
      meta: { category: 'war', yearStart: 1820, importance: 3 },
      label: 'Ryotwari System (1820)',
      description: 'Introduced by Thomas Munro. Direct settlement with peasants. No intermediaries. Based on Ricardian theory.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 400, y: 1200 },
  },
  {
    id: 'mahalwari',
    type: 'custom',
    data: {
      meta: { category: 'war', yearStart: 1822, importance: 3 },
      label: 'Mahalwari System (1822)',
      description: 'Introduced by Holt Mackenzie. Settlement with village (Mahal). Lambardar collected revenue.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 600, y: 1200 },
  },

  // SECTION 4: SOCIO-RELIGIOUS REFORMS
  {
    id: 'reform-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1828, importance: 1 },
      label: 'Socio-Religious Reforms (1828)',
      description: 'Movements to eradicate social evils and modernize Indian society in the 19th and 20th centuries.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 500, y: 1200 },
  },

  // --- CLUSTER: Hindu Reforms ---
  {
    id: 'reform-hindu',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1757, importance: 2 },
      label: 'Hindu Reform Movements',
      description: 'Efforts to reform Hinduism by eradicating practices like Sati, untouchability, and idolatry.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress' // Using a blue category for visual distinction of cluster
    },
    position: { x: 300, y: 1400 },
  },
  {
    id: 'brahmo-samaj',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1828, importance: 3 },
      label: 'Brahmo Samaj (1828)',
      description: 'Founded by Raja Rammohan Roy. Opposed idol worship, sati, and caste system. Promoted monotheism.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 200, y: 1600 },
  },
  {
    id: 'arya-samaj',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1875, importance: 3 },
      label: 'Arya Samaj (1875)',
      description: 'Founded by Swami Dayanand Saraswati. Motto: "Go back to Vedas". Started Shuddhi movement.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 400, y: 1600 },
  },
  {
    id: 'ramakrishna-mission',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1897, importance: 3 },
      label: 'Ramakrishna Mission (1897)',
      description: 'Founded by Swami Vivekananda. Motto: Service to man is service to God. HQ: Belur Math.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 600, y: 1600 },
  },

  // --- CLUSTER: Islamic & Other Reforms ---
  {
    id: 'reform-islamic',
    type: 'custom',
    data: {
      meta: { category: 'cluster', yearStart: 1757, importance: 2 },
      label: 'Islamic & Other Reforms',
      description: 'Educational and social awakening among Muslims and other minority communities.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 700, y: 1400 },
  },
  {
    id: 'aligarh-movement',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1875, importance: 3 },
      label: 'Aligarh Movement (1875)',
      description: 'Started by Sir Syed Ahmed Khan. Established Muhammadan Anglo-Oriental College (later AMU).',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 600, y: 1600 },
  },
  {
    id: 'wahabi-movement',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1757, importance: 3 },
      label: 'Wahabi Movement',
      description: 'Islamic revivalist movement founded by Syed Ahmed of Rae Bareli.',
      hasChildren: false,
      isExpanded: false,
      category: 'reform'
    },
    position: { x: 800, y: 1600 },
  },

  // --- CLUSTER: Lower Caste Movements ---
  {
    id: 'reform-lowercaste',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1757, importance: 2 },
      label: 'Anti-Caste Movements',
      description: 'Struggles led by marginalized communities for social equality and access to public spaces.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 1100, y: 1400 },
  },
  {
    id: 'satyasodhak',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1873, importance: 3 },
      label: 'Satyasodhak Samaj (1873)',
      description: 'Founded by Jyotiba Phule. Against caste discrimination. Promoted women education.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1100, y: 1600 },
  },

  // SECTION 5: MAJOR PRE-1857 REVOLTS
  {
    id: 'pre1857-root',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1857, importance: 1 },
      label: 'Major Pre-1857 Revolts',
      description: 'Civil, tribal and peasant uprisings against British policies before the Great Revolt of 1857.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 200, y: 1800 },
  },
  {
    id: 'sanyasi-revolt',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1763, importance: 3 },
      label: 'Sanyasi Revolt (1763–1800)',
      description: 'Occurred in Bengal & Bihar. Leaders: Majnu Shah, Bhawani Pathak, Debi Chaudhurani. Suppressed by Warren Hastings. Mentioned in Anandmath.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 50, y: 2000 },
  },
  {
    id: 'paika-revolt',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1817, importance: 3 },
      label: 'Paika Revolt (1817)',
      description: 'Region: Khurda (Odisha). Leader: Bakshi Jagbandhu. Cause: Loss of hereditary rent-free lands and revenue policies.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 250, y: 2000 },
  },
  {
    id: 'kuka-revolt',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1872, importance: 3 },
      label: 'Kuka / Namdhari Movement (1872)',
      description: 'Leader: Baba Ram Singh. Religious and political movement against British rule. Suppressed in 1872.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 450, y: 2000 },
  },

  // SECTION 6: TRIBAL & PEASANT UPRISINGS
  {
    id: 'tribal-root',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1757, importance: 1 },
      label: 'Tribal & Peasant Uprisings (1757)',
      description: 'Revolts against British land revenue policies, exploitation, and destruction of traditional systems.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 700, y: 1800 },
  },

  // --- CLUSTER: Eastern & Bengal Uprisings ---
  {
    id: 'tribal-eastern',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1757, importance: 2 },
      label: 'Eastern Uprisings',
      description: 'Revolts in Bengal & Assam regions against Zamindars and British annexation.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 500, y: 1900 },
  },
  {
    id: 'pagal-panthis',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1825, importance: 3 },
      label: 'Pagal Panthis (1825)',
      description: 'Region: Mymensingh (Bengal). Leaders: Karam Shah & Tipu Shah. Against zamindari oppression.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 400, y: 2100 },
  },
  {
    id: 'ahom-revolt',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1828, importance: 3 },
      label: 'Ahom Revolt (1828)',
      description: 'Region: Assam. Leader: Gomdhar Konwar. Cause: British refusal to withdraw after Anglo-Burmese War.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 600, y: 2100 },
  },
  {
    id: 'indigo-revolt', type: 'custom', data: {
      meta: { category: 'revolt', yearStart: 1859, importance: 3 },
      label: 'Indigo Revolt (1859-60)', description: 'Led by Digambar and Bishnu Biswas in Bengal. Depicted in Nil Darpan by Dinabandhu Mitra.', hasChildren: false, isExpanded: false, category: 'revolt'
    }, position: { x: 800, y: 2100 }
  },


  // --- CLUSTER: Central & Western Uprisings ---
  {
    id: 'tribal-central',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1757, importance: 2 },
      label: 'Central Tribal Revolts',
      description: 'Massive uprisings in Chhotanagpur & Deccan against moneylenders and forest laws.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 900, y: 1900 },
  },
  {
    id: 'kol-mutiny',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1831, importance: 3 },
      label: 'Kol Mutiny (1831)',
      description: 'Region: Chhotanagpur. Leader: Budho Bhagat. Against exploitation and land alienation.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 800, y: 2100 },
  },
  {
    id: 'birsa-munda',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1875, importance: 3 },
      label: 'Munda Ulgulan',
      description: 'Region: Ranchi. Leader: Birsa Munda (1875–1900). Against Dikus and destruction of Khuntkatti system.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1000, y: 2100 },
  },
  {
    id: 'deccan-riots', type: 'custom', data: {
      meta: { category: 'revolt', yearStart: 1875, importance: 3 },
      label: 'Deccan Riots (1875)', description: 'Agrarian riots in Pune and Ahmednagar against moneylenders.', hasChildren: false, isExpanded: false, category: 'revolt'
    }, position: { x: 1200, y: 2100 }
  },


  // --- CLUSTER: Southern Uprisings ---
  {
    id: 'tribal-southern',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1757, importance: 2 },
      label: 'Southern Uprisings',
      description: 'Rebellions in Malabar against oppressive taxation and landlords.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 1300, y: 1900 },
  },


  {
    id: 'moplah-uprising',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1836, importance: 3 },
      label: 'Moplah Uprising (1836)',
      description: 'Region: Malabar (Kerala). Against Hindu landlords and British taxation.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1200, y: 2000 },
  },

  // SECTION 7: REVOLT OF 1857
  {
    id: 'revolt1857-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1857, importance: 1 },
      label: 'Revolt of 1857 (1857)',
      description: 'Also called First War of Independence or Sepoy Mutiny. Marked the end of Company rule and beginning of Crown rule.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 200, y: 2300 },
  },
  {
    id: 'causes-1857',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1757, importance: 3 },
      label: 'Causes of Revolt',
      description: 'Political (Doctrine of Lapse), Economic exploitation, Social & Religious interference, Military grievances, Immediate cause: Greased cartridges (Enfield rifle).',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 50, y: 2500 },
  },
  {
    id: 'leaders-1857',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1757, importance: 3 },
      label: 'Major Leaders',
      description: 'Delhi: Bahadur Shah II. Kanpur: Nana Sahib. Jhansi: Rani Lakshmibai. Lucknow: Begum Hazrat Mahal. Bihar: Kunwar Singh.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 250, y: 2500 },
  },
  {
    id: 'centres-1857',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1857, importance: 3 },
      label: 'Major Centres',
      description: 'Meerut (10 May 1857), Delhi, Kanpur, Lucknow, Jhansi, Bareilly, Arrah.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 450, y: 2500 },
  },
  {
    id: 'failure-1857',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1757, importance: 3 },
      label: 'Reasons for Failure',
      description: 'Lack of unity, limited geographical spread, no clear leadership, modern weapons with British.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 650, y: 2500 },
  },
  {
    id: 'impact-1857',
    type: 'custom',
    data: {
      meta: { category: 'revolt', yearStart: 1858, importance: 3 },
      label: 'Impact of Revolt',
      description: 'Government of India Act 1858 passed. Company rule ended. Crown rule began. Army reorganized. Doctrine of Lapse abolished.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 850, y: 2500 },
  },

  // SECTION 8: INDIAN NATIONAL CONGRESS (1885) & EARLY NATIONALISM
  {
    id: 'inc-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1885, importance: 1 },
      label: 'Indian National Congress (1885)',
      description: 'Founded on 28 December 1885 in Bombay. Founder: A.O. Hume. First President: W.C. Bonnerjee.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 200, y: 2800 },
  },

  // --- CLUSTER: Moderate Phase ---
  {
    id: 'inc-moderate-cluster',
    type: 'custom',
    data: {
      meta: { category: 'cluster', yearStart: 1885, importance: 2 },
      label: 'Moderate Era (1885-1905)',
      description: 'Early constitutional methods, prayers, and petitions led by early nationalists.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 100, y: 3000 },
  },
  {
    id: 'moderate-phase',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1757, importance: 1 },
      label: 'Prominent Moderates',
      description: 'Leaders: Dadabhai Naoroji, Surendranath Banerjee, Gopal Krishna Gokhale.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 50, y: 3200 },
  },
  {
    id: 'ilbert-bill',
    type: 'custom',
    data: {
      meta: { category: 'act', yearStart: 1883, importance: 3 },
      label: 'Ilbert Bill Controversy (1883)',
      description: 'Proposed by Ripon to allow Indian judges to try Europeans. Caused white mutiny, catalyzed INC formation.',
      hasChildren: false,
      isExpanded: false,
      category: 'act'
    },
    position: { x: 250, y: 3200 },
  },

  // --- CLUSTER: Extremist & Swadeshi Phase ---
  {
    id: 'inc-extremist-cluster',
    type: 'custom',
    data: {
      meta: { category: 'cluster', yearStart: 1905, importance: 2 },
      label: 'Extremist Era (1905-1917)',
      description: 'Rise of radical nationalism, boycott, and Swadeshi movements against British policies.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 400, y: 3000 },
  },

  {
    id: 'extremist-phase',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1757, importance: 1 },
      label: 'Extremist Leaders',
      description: 'Leaders: Bal Gangadhar Tilak, Lala Lajpat Rai, Bipin Chandra Pal (Lal-Bal-Pal).',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 200, y: 3200 },
  },
  {
    id: 'partition-bengal',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1905, importance: 3 },
      label: 'Partition of Bengal (1905)',
      description: 'Announced by Lord Curzon. Divided Bengal into East (Muslim majority) and West (Hindu majority). Led to Swadeshi Movement.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 400, y: 3200 },
  },
  {
    id: 'swadeshi-movement',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1905, importance: 3 },
      label: 'Swadeshi Movement (1905)',
      description: 'Boycott of foreign goods. Promotion of indigenous industries. National education movement started.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 600, y: 3200 },
  },
  {
    id: 'muslim-league', type: 'custom', data: {
      meta: { category: 'congress', yearStart: 1906, importance: 3 },
      label: 'Muslim League (1906)', description: 'Formed at Dhaka by Aga Khan, Nawab Salimullah. Supported Bengal partition.', hasChildren: false, isExpanded: false, category: 'congress'
    }, position: { x: 800, y: 3200 }
  },
  {
    id: 'surat-split',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1907, importance: 3 },
      label: 'Surat Split (1907)',
      description: 'Congress split into Moderates and Extremists due to ideological differences.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1000, y: 3200 },
  },

  // SECTION 10: REVOLUTIONARY MOVEMENTS
  {
    id: 'revolutionary-root',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1757, importance: 1 },
      label: 'Revolutionary Movements (1897)',
      description: 'Secret societies and armed struggle against British rule.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 200, y: 3300 },
  },
  {
    id: 'ghadar-movement',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1913, importance: 3 },
      label: 'Ghadar Movement (1913)',
      description: 'Founded in USA by Lala Hardayal. Objective: Armed revolt against British.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 50, y: 3500 },
  },
  {
    id: 'hindustan-republican',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1757, importance: 3 },
      label: 'HSRA (1924)',
      description: 'Hindustan Socialist Republican Association. Leaders: Bhagat Singh, Chandrashekhar Azad, Ram Prasad Bismil.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 250, y: 3500 },
  },
  {
    id: 'kakori-case',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1925, importance: 3 },
      label: 'Kakori Conspiracy (1925)',
      description: 'Train robbery led by Ram Prasad Bismil to fund revolutionary activities.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 450, y: 3500 },
  },

  // SECTION 11: GANDHIAN ERA (1915–1947)
  {
    id: 'gandhi-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1915, importance: 1 },
      label: 'Gandhian Era (1915–1947)',
      description: 'Mass movements led by Mahatma Gandhi using Satyagraha and Non-violence.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 600, y: 3300 },
  },

  // --- CLUSTER: Early Satyagrahas ---
  {
    id: 'gandhi-early',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1917, importance: 2 },
      label: 'Early Satyagrahas (1917-18)',
      description: 'Initial regional experiments with Satyagraha before launching nationwide movements.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 400, y: 3400 },
  },
  {
    id: 'champaran',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1917, importance: 3 },
      label: 'Champaran (1917)',
      description: 'First Gandhian movement in India. Against Indigo planters in Bihar.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 300, y: 3600 },
  },
  {
    id: 'ahmedabad',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1918, importance: 3 },
      label: 'Ahmedabad Mill Strike (1918)',
      description: 'First hunger strike. Movement for textile workers in Gujarat.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 500, y: 3600 },
  },
  {
    id: 'kheda',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1918, importance: 3 },
      label: 'Kheda Satyagraha (1918)',
      description: 'First Non-Cooperation. Against revenue collection during famine in Gujarat.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 700, y: 3600 },
  },

  // --- CLUSTER: Mass Movements Phase ---
  {
    id: 'gandhi-mass',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1919, importance: 2 },
      label: 'Mass Movements (1919-34)',
      description: 'Nationwide uprisings mobilizing millions against British rule.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 900, y: 3400 },
  },
  {
    id: 'non-cooperation',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1920, importance: 3 },
      label: 'Non-Cooperation Movement (1920–22)',
      description: 'Boycott of schools, courts, foreign goods. Withdrawn after Chauri Chaura incident.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 800, y: 3600 },
  },
  {
    id: 'civil-disobedience',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1930, importance: 3 },
      label: 'Civil Disobedience Movement (1930)',
      description: 'Started with Dandi March (Salt Satyagraha). Gandhi-Irwin Pact (1931).',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1000, y: 3600 },
  },

  // --- CLUSTER: Final Phase ---
  {
    id: 'gandhi-final',
    type: 'custom',
    data: {
      meta: { category: 'congress', yearStart: 1940, importance: 2 },
      label: 'Final Phase (1940-47)',
      description: 'The definitive push forcing the British withdrawal from India.',
      hasChildren: true,
      isExpanded: false,
      category: 'congress'
    },
    position: { x: 1300, y: 3400 },
  },
  {
    id: 'quit-india',
    type: 'custom',
    data: {
      meta: { category: 'movement', yearStart: 1942, importance: 3 },
      label: 'Quit India Movement (1942)',
      description: 'Launched at Bombay session. Slogan: Do or Die. Massive mass uprising.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1300, y: 3600 },
  },

  // SECTION 12: CONSTITUTIONAL DEVELOPMENTS
  {
    id: 'constitutional-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1757, importance: 1 },
      label: 'Constitutional Developments (1773)',
      description: 'Acts passed by the British Parliament to regulate and administer India.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 200, y: 3800 },
  },
  {
    id: 'regulating-act',
    type: 'custom',
    data: {
      meta: { category: 'act', yearStart: 1773, importance: 3 },
      label: 'Regulating Act (1773)',
      description: 'First step towards parliamentary control over Company.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 200, y: 4000 },
  },
  {
    id: 'pitts-india',
    type: 'custom',
    data: {
      meta: { category: 'act', yearStart: 1784, importance: 3 },
      label: 'Pitt’s India Act (1784)',
      description: 'Dual control system introduced.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 400, y: 4000 },
  },
  {
    id: 'morley-minto',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1909, importance: 3 },
      label: 'Morley-Minto Reforms (1909)',
      description: 'Introduced separate electorates for Muslims.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 600, y: 4000 },
  },
  {
    id: 'montagu-chelmsford',
    type: 'custom',
    data: {
      meta: { category: 'default', yearStart: 1919, importance: 3 },
      label: 'Montagu-Chelmsford Reforms (1919)',
      description: 'Introduced Dyarchy in provinces.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 800, y: 4000 },
  },
  {
    id: 'goi-1935',
    type: 'custom',
    data: {
      meta: { category: 'act', yearStart: 1935, importance: 3 },
      label: 'Government of India Act (1935)',
      description: 'Introduced Provincial Autonomy. Proposed Federal structure.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 1000, y: 4000 },
  },

  // SECTION 13: PARTITION & INDEPENDENCE
  {
    id: 'independence-root',
    type: 'custom',
    data: {
      meta: { category: 'root', yearStart: 1757, importance: 1 },
      label: 'Partition & Independence (1947)',
      description: 'Final plans leading to the creation of independent India and Pakistan.',
      hasChildren: true,
      isExpanded: false
    },
    position: { x: 200, y: 4100 },
  },
  {
    id: 'cabinet-mission',
    type: 'custom',
    data: {
      meta: { category: 'act', yearStart: 1946, importance: 3 },
      label: 'Cabinet Mission Plan (1946)',
      description: 'Proposed federal structure. Rejected eventually.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 200, y: 4300 },
  },
  {
    id: 'mountbatten-plan',
    type: 'custom',
    data: {
      meta: { category: 'act', yearStart: 1947, importance: 3 },
      label: 'Mountbatten Plan (3 June 1947)',
      description: 'Accepted partition of India.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 400, y: 4300 },
  },
  {
    id: 'independence-act',
    type: 'custom',
    data: {
      meta: { category: 'act', yearStart: 1947, importance: 3 },
      label: 'Indian Independence Act (1947)',
      description: 'India and Pakistan became independent on 15 August 1947.',
      hasChildren: false,
      isExpanded: false
    },
    position: { x: 600, y: 4300 },
  },
  // NEW EXPERT GAPS - CHARTER ACTS
  {
    id: 'charter-1793', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1793, importance: 3 },
      label: 'Charter Act (1793)', description: 'Company privileges extended for 20 years. Commander-in-Chief not necessarily part of Governor-General council.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'charter-1813', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1813, importance: 3 },
      label: 'Charter Act (1813)', description: 'Ended Company monopoly except tea and trade with China. 1 Lakh rupees for education.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'charter-1833', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1833, importance: 3 },
      label: 'Charter Act (1833)', description: 'Governor-General of Bengal became Governor-General of India (William Bentinck). Ended all commercial activities.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'charter-1853', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1853, importance: 3 },
      label: 'Charter Act (1853)', description: 'Introduced open competition for Civil Services (Macaulay Committee 1854). Separated legislative and executive functions.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },

  // NEW EXPERT GAPS - DOCTRINE OF LAPSE
  {
    id: 'doctrine-lapse', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1848, importance: 3 },
      label: 'Doctrine of Lapse (1848)', description: 'Introduced by Lord Dalhousie. Annexed Satara, Jaitpur, Sambalpur, Baghat, Udaipur, Jhansi, Nagpur.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },

  // NEW EXPERT GAPS - GGs & VICEROYS
  {
    id: 'gg-root', type: 'custom', data: {
      meta: { category: 'root', yearStart: 1757, importance: 1 },
      label: 'Governor-Generals (Company)', description: 'Key Governor-Generals of Bengal and India under Company Rule.', hasChildren: true, isExpanded: false, category: 'phase'
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'viceroy-root', type: 'custom', data: {
      meta: { category: 'root', yearStart: 1757, importance: 1 },
      label: 'Viceroys (Crown)', description: 'Key Viceroys of India under the British Crown.', hasChildren: true, isExpanded: false, category: 'phase'
    }, position: { x: 0, y: 0 }
  },

  {
    id: 'gg-hastings', type: 'custom', data: {
      meta: { category: 'war', yearStart: 1773, importance: 3 },
      label: 'Warren Hastings (1773-1785)', description: 'First GG of Bengal. Abolished Dual System.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'gg-cornwallis', type: 'custom', data: {
      meta: { category: 'default', yearStart: 1786, importance: 3 },
      label: 'Lord Cornwallis (1786-1793)', description: 'Introduced Permanent Settlement, Civil Services, and Police System.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'gg-wellesley', type: 'custom', data: {
      meta: { category: 'default', yearStart: 1798, importance: 3 },
      label: 'Lord Wellesley (1798-1805)', description: 'Introduced Subsidiary Alliance logic. Known as Bengal Tiger.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'gg-bentinck', type: 'custom', data: {
      meta: { category: 'default', yearStart: 1828, importance: 3 },
      label: 'William Bentinck (1828-1835)', description: 'First GG of India. Abolished Sati (1829), suppressed Thugs.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'gg-dalhousie', type: 'custom', data: {
      meta: { category: 'default', yearStart: 1848, importance: 3 },
      label: 'Lord Dalhousie (1848-1856)', description: 'Doctrine of Lapse, Railways (1853), Telegraph, Postal system, Wood’s Despatch.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },

  {
    id: 'viceroy-canning', type: 'custom', data: {
      meta: { category: 'default', yearStart: 1856, importance: 3 },
      label: 'Lord Canning (1856-1862)', description: 'Last GG of Company, First Viceroy. Handled 1857 Revolt.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'viceroy-ripon', type: 'custom', data: {
      meta: { category: 'default', yearStart: 1880, importance: 3 },
      label: 'Lord Ripon (1880-1884)', description: 'Father of Local Self Government. Hunter Commission, Ilbert Bill.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'viceroy-curzon', type: 'custom', data: {
      meta: { category: 'default', yearStart: 1899, importance: 3 },
      label: 'Lord Curzon (1899-1905)', description: 'Partition of Bengal (1905). Universities Act, Ancient Monuments Act.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'viceroy-linlithgow', type: 'custom', data: {
      meta: { category: 'default', yearStart: 1936, importance: 3 },
      label: 'Lord Linlithgow (1936-1943)', description: 'Longest tenure. August Offer, Cripps Mission, Quit India Movement.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'viceroy-mountbatten', type: 'custom', data: {
      meta: { category: 'default', yearStart: 1947, importance: 3 },
      label: 'Lord Mountbatten (1947-1948)', description: 'Last Viceroy, First GG of independent India. June 3rd Plan.', hasChildren: false, isExpanded: false
    }, position: { x: 0, y: 0 }
  },


  // ROWLATT & JALLIANWALA
  {
    id: 'rowlatt-act', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1919, importance: 3 },
      label: 'Rowlatt Act (1919)', description: 'Anarchical and Revolutionary Crimes Act. Allowed arrest without warrant.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'jallianwala-bagh', type: 'custom', data: {
      meta: { category: 'revolt', yearStart: 1919, importance: 3 },
      label: 'Jallianwala Bagh (1919)', description: 'Massacre by General Dyer on Baisakhi day (April 13) against peaceful crowd protesting arrests of Dr. Kitchlu and Satyapal.', hasChildren: false, isExpanded: false, category: 'revolt'
    }, position: { x: 0, y: 0 }
  },

  // SIMON, RTC, CRIPPS
  {
    id: 'simon-commission', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1927, importance: 3 },
      label: 'Simon Commission (1927)', description: 'All-white commission to review 1919 Act. Boycotted by Indians.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'round-table', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1930, importance: 3 },
      label: 'Round Table Conferences (1930-32)', description: 'Three conferences held in London to discuss constitutional reforms. Gandhi attended 2nd RTC.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'cripps-mission', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1942, importance: 3 },
      label: 'Cripps Mission (1942)', description: 'Stafford Cripps offered Dominion Status. Rejected by Congress and League.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },

  // INTERIM GOV & DIRECT ACTION
  {
    id: 'interim-gov', type: 'custom', data: {
      meta: { category: 'congress', yearStart: 1946, importance: 3 },
      label: 'Interim Government (1946)', description: 'Formed from Constituent Assembly under Jawaharlal Nehru.', hasChildren: false, isExpanded: false, category: 'congress'
    }, position: { x: 0, y: 0 }
  },
  {
    id: 'direct-action-day', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1946, importance: 3 },
      label: 'Direct Action Day (1946)', description: 'August 16, 1946. Muslim League called for Direct Action for Pakistan. Caused massive communal riots in Calcutta.', hasChildren: false, isExpanded: false, category: 'revolt'
    }, position: { x: 0, y: 0 }
  },

  // PEASANT/TRIBAL & REFORMS (MEDIUM LEVEl)


  {
    id: 'vernacular-press', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1878, importance: 3 },
      label: 'Vernacular Press Act (1878)', description: 'Introduced by Lytton to clamp down on Indian language press. Repealed by Ripon.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  },

  {
    id: 'poona-pact', type: 'custom', data: {
      meta: { category: 'act', yearStart: 1932, importance: 3 },
      label: 'Poona Pact (1932)', description: 'Agreement between Gandhi and Ambedkar. Reserved seats for depressed classes within general electorates instead of separate electorates.', hasChildren: false, isExpanded: false, category: 'act'
    }, position: { x: 0, y: 0 }
  }
];

export const initialEdges: Edge[] = [
  // Central Root to Phases
  { id: 'e-mh-ph1', source: 'modern-history-root', target: 'phase-company-rule', animated: true, style: { stroke: '#f59e0b', strokeWidth: 3 } },
  { id: 'e-mh-ph2', source: 'modern-history-root', target: 'phase-nationalism', animated: true, style: { stroke: '#f59e0b', strokeWidth: 3 } },
  { id: 'e-mh-ph3', source: 'modern-history-root', target: 'phase-independence', animated: true, style: { stroke: '#f59e0b', strokeWidth: 3 } },

  // Phase 1 to Sections
  { id: 'e-ph1-adv', source: 'phase-company-rule', target: 'advent-root', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e-ph1-exp', source: 'phase-company-rule', target: 'expansion-root', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e-ph1-rev', source: 'phase-company-rule', target: 'revenue-root', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e-ph1-ref', source: 'phase-company-rule', target: 'reform-root', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e-ph1-pre', source: 'phase-company-rule', target: 'pre1857-root', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e-ph1-tri', source: 'phase-company-rule', target: 'tribal-root', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e-ph1-1857', source: 'phase-company-rule', target: 'revolt1857-root', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },

  // Phase 2 to Sections
  { id: 'e-ph2-inc', source: 'phase-nationalism', target: 'inc-root', animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
  { id: 'e-ph2-revo', source: 'phase-nationalism', target: 'revolutionary-root', animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },

  // Phase 3 to Sections
  { id: 'e-ph3-gan', source: 'phase-independence', target: 'gandhi-root', animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
  { id: 'e-ph3-con', source: 'phase-independence', target: 'constitutional-root', animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
  { id: 'e-ph3-ind', source: 'phase-independence', target: 'independence-root', animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },

  // Advent Section
  { id: 'e-adv-tordesillas', source: 'advent-root', target: 'treaty-tordesillas', animated: true, style: { stroke: '#06b6d4' } },
  { id: 'e-adv-port', source: 'advent-root', target: 'portuguese', animated: true, style: { stroke: '#06b6d4' } },
  { id: 'e-adv-dutch', source: 'advent-root', target: 'dutch', animated: true, style: { stroke: '#06b6d4' } },
  { id: 'e-adv-eng', source: 'advent-root', target: 'english', animated: true, style: { stroke: '#06b6d4' } },
  { id: 'e-adv-french', source: 'advent-root', target: 'french', animated: true, style: { stroke: '#06b6d4' } },
  { id: 'e-adv-carnatic', source: 'advent-root', target: 'carnatic-wars', animated: true, style: { stroke: '#06b6d4' } },

  // Expansion Section
  { id: 'e-exp-plassey', source: 'expansion-root', target: 'plassey', animated: true },
  { id: 'e-exp-buxar', source: 'expansion-root', target: 'buxar', animated: true },
  { id: 'e-exp-dual', source: 'expansion-root', target: 'dual-government', animated: true },
  { id: 'e-exp-mysore', source: 'expansion-root', target: 'anglo-mysore', animated: true },
  { id: 'e-exp-sub', source: 'expansion-root', target: 'subsidiary-alliance', animated: true },
  { id: 'e-exp-sikh', source: 'expansion-root', target: 'anglo-sikh', animated: true },
  { id: 'e-exp-afg', source: 'expansion-root', target: 'anglo-afghan', animated: true },

  // Revenue Section
  { id: 'e-rev-perm', source: 'revenue-root', target: 'permanent-settlement', animated: true },
  { id: 'e-rev-ryot', source: 'revenue-root', target: 'ryotwari', animated: true },
  { id: 'e-rev-mahal', source: 'revenue-root', target: 'mahalwari', animated: true },

  // Reform Section (Clustered)
  { id: 'e-ref-hindu', source: 'reform-root', target: 'reform-hindu', animated: true },
  { id: 'e-ref-islamic', source: 'reform-root', target: 'reform-islamic', animated: true },
  { id: 'e-ref-lower', source: 'reform-root', target: 'reform-lowercaste', animated: true },

  // Reform Level 3
  { id: 'e-ref-brahmo', source: 'reform-hindu', target: 'brahmo-samaj', animated: true },
  { id: 'e-ref-arya', source: 'reform-hindu', target: 'arya-samaj', animated: true },
  { id: 'e-ref-rama', source: 'reform-hindu', target: 'ramakrishna-mission', animated: true },
  { id: 'e-ref-ali', source: 'reform-islamic', target: 'aligarh-movement', animated: true },
  { id: 'e-ref-wahabi', source: 'reform-islamic', target: 'wahabi-movement', animated: true },
  { id: 'e-ref-satya', source: 'reform-lowercaste', target: 'satyasodhak', animated: true },

  // Pre-1857 Section
  { id: 'e-pre1857-sanyasi', source: 'pre1857-root', target: 'sanyasi-revolt', animated: true },
  { id: 'e-pre1857-paika', source: 'pre1857-root', target: 'paika-revolt', animated: true },
  { id: 'e-pre1857-kuka', source: 'pre1857-root', target: 'kuka-revolt', animated: true },

  // Tribal Section (Clustered)
  { id: 'e-tribal-east', source: 'tribal-root', target: 'tribal-eastern', animated: true },
  { id: 'e-tribal-cen', source: 'tribal-root', target: 'tribal-central', animated: true },
  { id: 'e-tribal-south', source: 'tribal-root', target: 'tribal-southern', animated: true },

  // Tribal Level 3
  { id: 'e-trib-pagal', source: 'tribal-eastern', target: 'pagal-panthis', animated: true },
  { id: 'e-trib-ahom', source: 'tribal-eastern', target: 'ahom-revolt', animated: true },
  { id: 'e-trib-indigo', source: 'tribal-eastern', target: 'indigo-revolt', animated: true },

  { id: 'e-trib-kol', source: 'tribal-central', target: 'kol-mutiny', animated: true },
  { id: 'e-trib-birsa', source: 'tribal-central', target: 'birsa-munda', animated: true },
  { id: 'e-trib-deccan', source: 'tribal-central', target: 'deccan-riots', animated: true },

  { id: 'e-trib-moplah', source: 'tribal-southern', target: 'moplah-uprising', animated: true },

  // 1857 Revolt Section
  { id: 'e-1857-causes', source: 'revolt1857-root', target: 'causes-1857', animated: true },
  { id: 'e-1857-leaders', source: 'revolt1857-root', target: 'leaders-1857', animated: true },
  { id: 'e-1857-centres', source: 'revolt1857-root', target: 'centres-1857', animated: true },
  { id: 'e-1857-failure', source: 'revolt1857-root', target: 'failure-1857', animated: true },
  { id: 'e-1857-impact', source: 'revolt1857-root', target: 'impact-1857', animated: true },

  // INC & Swadeshi (Clustered)
  { id: 'e-inc-modcluster', source: 'inc-root', target: 'inc-moderate-cluster', animated: true },
  { id: 'e-inc-extcluster', source: 'inc-root', target: 'inc-extremist-cluster', animated: true },

  // INC Level 3 - Moderates
  { id: 'e-inc-mod', source: 'inc-moderate-cluster', target: 'moderate-phase', animated: true },
  { id: 'e-inc-ilb', source: 'inc-moderate-cluster', target: 'ilbert-bill', animated: true },

  // INC Level 3 - Extremists
  { id: 'e-inc-ext', source: 'inc-extremist-cluster', target: 'extremist-phase', animated: true },
  { id: 'e-inc-part', source: 'inc-extremist-cluster', target: 'partition-bengal', animated: true },
  { id: 'e-inc-swad', source: 'inc-extremist-cluster', target: 'swadeshi-movement', animated: true },
  { id: 'e-inc-ml', source: 'inc-extremist-cluster', target: 'muslim-league', animated: true },
  { id: 'e-inc-surat', source: 'inc-extremist-cluster', target: 'surat-split', animated: true },

  // Revolutionary
  { id: 'e-rev-ghadar', source: 'revolutionary-root', target: 'ghadar-movement', animated: true },
  { id: 'e-rev-hsra', source: 'revolutionary-root', target: 'hindustan-republican', animated: true },
  { id: 'e-rev-kakori', source: 'revolutionary-root', target: 'kakori-case', animated: true },

  // Gandhian Sections (Clustered)
  { id: 'e-gan-early-cluster', source: 'gandhi-root', target: 'gandhi-early', animated: true },
  { id: 'e-gan-mass-cluster', source: 'gandhi-root', target: 'gandhi-mass', animated: true },
  { id: 'e-gan-final-cluster', source: 'gandhi-root', target: 'gandhi-final', animated: true },

  // Gandhian Level 3
  { id: 'e-gan-champ', source: 'gandhi-early', target: 'champaran', animated: true },
  { id: 'e-gan-ahmed', source: 'gandhi-early', target: 'ahmedabad', animated: true },
  { id: 'e-gan-kheda', source: 'gandhi-early', target: 'kheda', animated: true },

  { id: 'e-gan-rowlatt', source: 'gandhi-mass', target: 'rowlatt-act', animated: true },
  { id: 'e-gan-jallianwala', source: 'gandhi-mass', target: 'jallianwala-bagh', animated: true },
  { id: 'e-gan-ncm', source: 'gandhi-mass', target: 'non-cooperation', animated: true },
  { id: 'e-gan-cdm', source: 'gandhi-mass', target: 'civil-disobedience', animated: true },
  { id: 'e-gan-poona', source: 'gandhi-mass', target: 'poona-pact', animated: true },

  { id: 'e-gan-quit', source: 'gandhi-final', target: 'quit-india', animated: true },

  // Constitutional
  { id: 'e-const-reg', source: 'constitutional-root', target: 'regulating-act', animated: true },
  { id: 'e-const-pitt', source: 'constitutional-root', target: 'pitts-india', animated: true },
  { id: 'e-const-mor', source: 'constitutional-root', target: 'morley-minto', animated: true },
  { id: 'e-const-mont', source: 'constitutional-root', target: 'montagu-chelmsford', animated: true },
  { id: 'e-const-goi', source: 'constitutional-root', target: 'goi-1935', animated: true },

  // Independence
  { id: 'e-ind-cab', source: 'independence-root', target: 'cabinet-mission', animated: true },
  { id: 'e-ind-mount', source: 'independence-root', target: 'mountbatten-plan', animated: true },
  { id: 'e-ind-act', source: 'independence-root', target: 'independence-act', animated: true },

  { id: 'e-const-ch93', source: 'constitutional-root', target: 'charter-1793', animated: true },
  { id: 'e-const-ch13', source: 'constitutional-root', target: 'charter-1813', animated: true },
  { id: 'e-const-ch33', source: 'constitutional-root', target: 'charter-1833', animated: true },
  { id: 'e-const-ch53', source: 'constitutional-root', target: 'charter-1853', animated: true },

  { id: 'e-exp-lapse', source: 'expansion-root', target: 'doctrine-lapse', animated: true },

  { id: 'e-ph1-ggs', source: 'phase-company-rule', target: 'gg-root', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e-gg-hastings', source: 'gg-root', target: 'gg-hastings', animated: true },
  { id: 'e-gg-cornwallis', source: 'gg-root', target: 'gg-cornwallis', animated: true },
  { id: 'e-gg-wellesley', source: 'gg-root', target: 'gg-wellesley', animated: true },
  { id: 'e-gg-bentinck', source: 'gg-root', target: 'gg-bentinck', animated: true },
  { id: 'e-gg-dalhousie', source: 'gg-root', target: 'gg-dalhousie', animated: true },

  { id: 'e-ph2-viceroys', source: 'phase-nationalism', target: 'viceroy-root', animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
  { id: 'e-viceroy-canning', source: 'viceroy-root', target: 'viceroy-canning', animated: true },
  { id: 'e-viceroy-ripon', source: 'viceroy-root', target: 'viceroy-ripon', animated: true },
  { id: 'e-viceroy-curzon', source: 'viceroy-root', target: 'viceroy-curzon', animated: true },
  { id: 'e-viceroy-linlithgow', source: 'viceroy-root', target: 'viceroy-linlithgow', animated: true },
  { id: 'e-viceroy-mountbatten', source: 'viceroy-root', target: 'viceroy-mountbatten', animated: true },

  { id: 'e-inc-league', source: 'inc-root', target: 'muslim-league', animated: true },
  { id: 'e-inc-lucknow', source: 'inc-root', target: 'lucknow-pact', animated: true },
  { id: 'e-inc-home', source: 'inc-root', target: 'home-rule', animated: true },



  { id: 'e-const-simon', source: 'constitutional-root', target: 'simon-commission', animated: true },

  // Root Edges
  { id: 'e-root-phase1', source: 'modern-history-root', target: 'phase-company-rule', animated: true, style: { strokeWidth: 3 } },
  { id: 'e-root-phase2', source: 'modern-history-root', target: 'phase-nationalism', animated: true, style: { strokeWidth: 3 } },
  { id: 'e-root-phase3', source: 'modern-history-root', target: 'phase-independence', animated: true, style: { strokeWidth: 3 } },
];

export const parentChildMap: Record<string, string[]> = {
  'modern-history-root': [
    'phase-company-rule', 'phase-nationalism', 'phase-independence'
  ],
  'phase-company-rule': [
    'advent-root', 'expansion-root', 'revenue-root', 'reform-root', 'pre1857-root', 'tribal-root', 'revolt1857-root', 'gg-root'
  ],
  'phase-nationalism': [
    'inc-root', 'revolutionary-root', 'viceroy-root'
  ],
  'phase-independence': [
    'gandhi-root', 'constitutional-root', 'independence-root'
  ],
  'gg-root': [
    'gg-hastings', 'gg-cornwallis', 'gg-wellesley', 'gg-bentinck', 'gg-dalhousie'
  ],
  'viceroy-root': [
    'viceroy-canning', 'viceroy-ripon', 'viceroy-curzon', 'viceroy-linlithgow', 'viceroy-mountbatten'
  ],
  'advent-root': [
    'treaty-tordesillas', 'portuguese', 'dutch', 'english', 'french', 'carnatic-wars'
  ],
  'expansion-root': [
    'plassey', 'buxar', 'dual-government', 'anglo-mysore', 'subsidiary-alliance', 'anglo-sikh', 'anglo-afghan', 'doctrine-lapse'
  ],
  'revenue-root': [
    'permanent-settlement', 'ryotwari', 'mahalwari'
  ],
  'reform-root': ['reform-hindu', 'reform-islamic', 'reform-lowercaste'],
  'reform-hindu': ['brahmo-samaj', 'arya-samaj', 'ramakrishna-mission'],
  'reform-islamic': ['aligarh-movement', 'wahabi-movement'],
  'reform-lowercaste': ['satyasodhak'],
  'pre1857-root': [
    'sanyasi-revolt', 'paika-revolt', 'kuka-revolt'
  ],
  'tribal-root': ['tribal-eastern', 'tribal-central', 'tribal-southern'],
  'tribal-eastern': ['pagal-panthis', 'ahom-revolt', 'indigo-revolt'],
  'tribal-central': ['kol-mutiny', 'birsa-munda', 'deccan-riots'],
  'tribal-southern': ['moplah-uprising'],
  'revolt1857-root': [
    'causes-1857', 'leaders-1857', 'centres-1857', 'failure-1857', 'impact-1857'
  ],
  'inc-root': ['inc-moderate-cluster', 'inc-extremist-cluster'],
  'inc-moderate-cluster': ['moderate-phase', 'ilbert-bill'],
  'inc-extremist-cluster': ['extremist-phase', 'surat-split', 'partition-bengal', 'swadeshi-movement', 'muslim-league', 'lucknow-pact', 'home-rule'],
  'revolutionary-root': [
    'ghadar-movement', 'hindustan-republican', 'kakori-case'
  ],
  'gandhi-root': ['gandhi-early', 'gandhi-mass', 'gandhi-final'],
  'gandhi-early': ['champaran', 'ahmedabad', 'kheda'],
  'gandhi-mass': ['non-cooperation', 'civil-disobedience', 'rowlatt-act', 'jallianwala-bagh', 'poona-pact'],
  'gandhi-final': ['quit-india'],
  'constitutional-root': [
    'regulating-act', 'pitts-india', 'morley-minto', 'montagu-chelmsford', 'goi-1935', 'charter-1793', 'charter-1813', 'charter-1833', 'charter-1853', 'simon-commission', 'round-table', 'cripps-mission', 'vernacular-press', 'ilbert-bill'
  ],
  'independence-root': [
    'cabinet-mission', 'mountbatten-plan', 'independence-act', 'interim-gov', 'direct-action-day'
  ]
};
