const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'data', 'historyData.ts');
let content = fs.readFileSync(filePath, 'utf-8');

// 1. DRAFT NEW NODES
const newNodes = `
  // NEW EXPERT GAPS - CHARTER ACTS
  { id: 'charter-1793', type: 'custom', data: { label: 'Charter Act (1793)', description: 'Company privileges extended for 20 years. Commander-in-Chief not necessarily part of Governor-General council.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  { id: 'charter-1813', type: 'custom', data: { label: 'Charter Act (1813)', description: 'Ended Company monopoly except tea and trade with China. 1 Lakh rupees for education.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  { id: 'charter-1833', type: 'custom', data: { label: 'Charter Act (1833)', description: 'Governor-General of Bengal became Governor-General of India (William Bentinck). Ended all commercial activities.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  { id: 'charter-1853', type: 'custom', data: { label: 'Charter Act (1853)', description: 'Introduced open competition for Civil Services (Macaulay Committee 1854). Separated legislative and executive functions.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  
  // NEW EXPERT GAPS - DOCTRINE OF LAPSE
  { id: 'doctrine-lapse', type: 'custom', data: { label: 'Doctrine of Lapse (1848)', description: 'Introduced by Lord Dalhousie. Annexed Satara, Jaitpur, Sambalpur, Baghat, Udaipur, Jhansi, Nagpur.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  
  // NEW EXPERT GAPS - GGs & VICEROYS
  { id: 'gg-root', type: 'custom', data: { label: 'Governor-Generals (Company)', description: 'Key Governor-Generals of Bengal and India under Company Rule.', hasChildren: true, isExpanded: false, category: 'phase' }, position: { x: 0, y: 0 } },
  { id: 'viceroy-root', type: 'custom', data: { label: 'Viceroys (Crown)', description: 'Key Viceroys of India under the British Crown.', hasChildren: true, isExpanded: false, category: 'phase' }, position: { x: 0, y: 0 } },
  
  { id: 'gg-hastings', type: 'custom', data: { label: 'Warren Hastings (1773-1785)', description: 'First GG of Bengal. Abolished Dual System.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },
  { id: 'gg-cornwallis', type: 'custom', data: { label: 'Lord Cornwallis (1786-1793)', description: 'Introduced Permanent Settlement, Civil Services, and Police System.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },
  { id: 'gg-wellesley', type: 'custom', data: { label: 'Lord Wellesley (1798-1805)', description: 'Introduced Subsidiary Alliance logic. Known as Bengal Tiger.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },
  { id: 'gg-bentinck', type: 'custom', data: { label: 'William Bentinck (1828-1835)', description: 'First GG of India. Abolished Sati (1829), suppressed Thugs.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },
  { id: 'gg-dalhousie', type: 'custom', data: { label: 'Lord Dalhousie (1848-1856)', description: 'Doctrine of Lapse, Railways (1853), Telegraph, Postal system, Wood’s Despatch.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },
  
  { id: 'viceroy-canning', type: 'custom', data: { label: 'Lord Canning (1856-1862)', description: 'Last GG of Company, First Viceroy. Handled 1857 Revolt.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },
  { id: 'viceroy-ripon', type: 'custom', data: { label: 'Lord Ripon (1880-1884)', description: 'Father of Local Self Government. Hunter Commission, Ilbert Bill.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },
  { id: 'viceroy-curzon', type: 'custom', data: { label: 'Lord Curzon (1899-1905)', description: 'Partition of Bengal (1905). Universities Act, Ancient Monuments Act.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },
  { id: 'viceroy-linlithgow', type: 'custom', data: { label: 'Lord Linlithgow (1936-1943)', description: 'Longest tenure. August Offer, Cripps Mission, Quit India Movement.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },
  { id: 'viceroy-mountbatten', type: 'custom', data: { label: 'Lord Mountbatten (1947-1948)', description: 'Last Viceroy, First GG of independent India. June 3rd Plan.', hasChildren: false, isExpanded: false }, position: { x: 0, y: 0 } },

  // MUSLIM LEAGUE & HOME RULE & PACTS
  { id: 'muslim-league', type: 'custom', data: { label: 'Muslim League (1906)', description: 'Formed at Dhaka by Aga Khan, Nawab Salimullah. Supported Bengal partition.', hasChildren: false, isExpanded: false, category: 'congress' }, position: { x: 0, y: 0 } },
  { id: 'lucknow-pact', type: 'custom', data: { label: 'Lucknow Pact (1916)', description: 'Pact between INC and Muslim League. Moderates and Extremists reunited.', hasChildren: false, isExpanded: false, category: 'congress' }, position: { x: 0, y: 0 } },
  { id: 'home-rule', type: 'custom', data: { label: 'Home Rule Movement (1916)', description: 'Started by Tilak (Pune) and Annie Besant (Madras). Objective: Self-government within British Empire.', hasChildren: false, isExpanded: false, category: 'movement' }, position: { x: 0, y: 0 } },
  
  // ROWLATT & JALLIANWALA
  { id: 'rowlatt-act', type: 'custom', data: { label: 'Rowlatt Act (1919)', description: 'Anarchical and Revolutionary Crimes Act. Allowed arrest without warrant.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  { id: 'jallianwala-bagh', type: 'custom', data: { label: 'Jallianwala Bagh (1919)', description: 'Massacre by General Dyer on Baisakhi day (April 13) against peaceful crowd protesting arrests of Dr. Kitchlu and Satyapal.', hasChildren: false, isExpanded: false, category: 'revolt' }, position: { x: 0, y: 0 } },

  // SIMON, RTC, CRIPPS
  { id: 'simon-commission', type: 'custom', data: { label: 'Simon Commission (1927)', description: 'All-white commission to review 1919 Act. Boycotted by Indians.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  { id: 'round-table', type: 'custom', data: { label: 'Round Table Conferences (1930-32)', description: 'Three conferences held in London to discuss constitutional reforms. Gandhi attended 2nd RTC.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  { id: 'cripps-mission', type: 'custom', data: { label: 'Cripps Mission (1942)', description: 'Stafford Cripps offered Dominion Status. Rejected by Congress and League.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  
  // INTERIM GOV & DIRECT ACTION
  { id: 'interim-gov', type: 'custom', data: { label: 'Interim Government (1946)', description: 'Formed from Constituent Assembly under Jawaharlal Nehru.', hasChildren: false, isExpanded: false, category: 'congress' }, position: { x: 0, y: 0 } },
  { id: 'direct-action-day', type: 'custom', data: { label: 'Direct Action Day (1946)', description: 'August 16, 1946. Muslim League called for Direct Action for Pakistan. Caused massive communal riots in Calcutta.', hasChildren: false, isExpanded: false, category: 'revolt' }, position: { x: 0, y: 0 } },

  // PEASANT/TRIBAL & REFORMS (MEDIUM LEVEl)
  { id: 'indigo-revolt', type: 'custom', data: { label: 'Indigo Revolt (1859-60)', description: 'Led by Digambar and Bishnu Biswas in Bengal. Depicted in Nil Darpan by Dinabandhu Mitra.', hasChildren: false, isExpanded: false, category: 'revolt' }, position: { x: 0, y: 0 } },
  { id: 'deccan-riots', type: 'custom', data: { label: 'Deccan Riots (1875)', description: 'Agrarian riots in Pune and Ahmednagar against moneylenders.', hasChildren: false, isExpanded: false, category: 'revolt' }, position: { x: 0, y: 0 } },
  { id: 'wahabi-movement', type: 'custom', data: { label: 'Wahabi Movement', description: 'Islamic revivalist movement founded by Syed Ahmed of Rae Bareli.', hasChildren: false, isExpanded: false, category: 'reform' }, position: { x: 0, y: 0 } },
  { id: 'vernacular-press', type: 'custom', data: { label: 'Vernacular Press Act (1878)', description: 'Introduced by Lytton to clamp down on Indian language press. Repealed by Ripon.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  { id: 'ilbert-bill', type: 'custom', data: { label: 'Ilbert Bill (1883)', description: 'Proposed by Ripon to allow Indian judges to try Europeans. Caused white mutiny.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } },
  { id: 'poona-pact', type: 'custom', data: { label: 'Poona Pact (1932)', description: 'Agreement between Gandhi and Ambedkar. Reserved seats for depressed classes within general electorates instead of separate electorates.', hasChildren: false, isExpanded: false, category: 'act' }, position: { x: 0, y: 0 } }
`;

// 2. DRAFT NEW EDGES
const newEdges = `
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

  { id: 'e-gan-rowlatt', source: 'gandhi-root', target: 'rowlatt-act', animated: true },
  { id: 'e-gan-jallianwala', source: 'gandhi-root', target: 'jallianwala-bagh', animated: true },
  { id: 'e-gan-poona', source: 'gandhi-root', target: 'poona-pact', animated: true },

  { id: 'e-const-simon', source: 'constitutional-root', target: 'simon-commission', animated: true },
  { id: 'e-const-rtc', source: 'constitutional-root', target: 'round-table', animated: true },
  { id: 'e-const-cripps', source: 'constitutional-root', target: 'cripps-mission', animated: true },
  { id: 'e-const-vernacular', source: 'constitutional-root', target: 'vernacular-press', animated: true },
  { id: 'e-const-ilbert', source: 'constitutional-root', target: 'ilbert-bill', animated: true },

  { id: 'e-ind-interim', source: 'independence-root', target: 'interim-gov', animated: true },
  { id: 'e-ind-direct', source: 'independence-root', target: 'direct-action-day', animated: true },

  { id: 'e-tribal-indigo', source: 'tribal-root', target: 'indigo-revolt', animated: true },
  { id: 'e-tribal-deccan', source: 'tribal-root', target: 'deccan-riots', animated: true },
  { id: 'e-ref-wahabi', source: 'reform-root', target: 'wahabi-movement', animated: true },
`;

// 3. Inject into the file content
// Insert new nodes before the end of the initialNodes array
content = content.replace(
    /];\s*export const initialEdges/g,
    \`,\${newNodes}
];

export const initialEdges\`
);

// Insert new edges before the end of the initialEdges array
content = content.replace(
    /];\s*export const parentChildMap/g,
    \`,\${newEdges}
];

export const parentChildMap\`
);

fs.writeFileSync(filePath, content, 'utf-8');
console.log('Successfully injected massive Node additions into historyData.ts!');
