const fs = require('fs');
const path = require('path');

// Seeded random number generator
function mulberry32(a) {
  return function() {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(42);

const YEARS = [];
for (let y = 2021; y <= 2033; y++) YEARS.push(String(y));

function genLeafYearData(baseMin, baseMax) {
  const base = baseMin + rand() * (baseMax - baseMin);
  const growthRate = 0.05 + rand() * 0.15;
  const data = {};
  for (let i = 0; i < YEARS.length; i++) {
    const val = base * Math.pow(1 + growthRate, i) * (0.95 + rand() * 0.1);
    data[YEARS[i]] = Math.round(val * 10) / 10;
  }
  return data;
}

// Sum year data from children to create parent aggregation
function sumYearData(childrenData) {
  const sum = {};
  YEARS.forEach(y => { sum[y] = 0; });
  childrenData.forEach(child => {
    YEARS.forEach(y => {
      sum[y] += (child[y] || 0);
    });
  });
  // Round
  YEARS.forEach(y => { sum[y] = Math.round(sum[y] * 10) / 10; });
  return sum;
}

// All geographies (flat list)
const geoList = [
  'North America', 'U.S.', 'Canada',
  'Europe', 'U.K.', 'Germany', 'Italy', 'France', 'Spain', 'Russia', 'Nordics', 'Rest of Europe',
  'Asia Pacific', 'China', 'India', 'Japan', 'South Korea', 'ASEAN', 'Indonesia', 'Malaysia', 'Philippines', 'Singapore', 'Thailand', 'Vietnam', 'Rest of ASEAN', 'Taiwan', 'Australia', 'Rest of Asia Pacific',
  'Latin America', 'Brazil', 'Mexico', 'Rest of Latin America',
  'Middle East & Africa', 'GCC', 'South Africa', 'Rest of Middle East & Africa'
];

// Segment hierarchy definitions
// Each key maps to its children array. Leaf nodes have no entry.
const segmentDefs = {
  'By Offering Type': {
    'Security Solutions': [
      'Asset Discovery & Visibility',
      'Vulnerability & Risk Management',
      'Network Security & Segmentation',
      'Secure Remote Access',
      'Endpoint & Device Security',
      'Control System & ICS Security',
      'Threat Detection & Monitoring',
      'Identity & Access Management (IAM)',
      'Incident Response & Recovery',
      'AI-Driven & Autonomous Defense',
      'Application & Platform Security',
      'Digital Twin Security',
      'Supply Chain & Lifecycle Security'
    ],
    'Services': [
      'Professional Services',
      'Managed Security Services'
    ],
    'Asset Discovery & Visibility': ['Passive & Active Industrial Asset Discovery', 'OT Device Fingerprinting', 'Industrial Network Topology Mapping', 'Industrial Asset Inventory Management', 'CPS Environment Visualization'],
    'Vulnerability & Risk Management': ['OT Vulnerability Scanning', 'Industrial Configuration Risk Management', 'Industrial Risk Scoring & Posture Assessment', 'Patch Management', 'CPS Risk Modeling'],
    'Network Security & Segmentation': ['Industrial Firewall Platforms', 'Network Segmentation & Micro-Segmentation', 'Industrial Network Access Control (NAC)', 'Industrial Deep Packet Inspection', 'Secure Industrial Gateways'],
    'Secure Remote Access': ['Industrial VPN Platforms', 'Zero Trust Network Access (ZTNA) for OT', 'Secure Vendor & Privileged Remote Access', 'Remote Maintenance Security Systems'],
    'Endpoint & Device Security': ['PLC & Industrial Workstation Protection', 'Embedded Device Runtime Protection', 'Industrial EDR/XDR Platforms', 'Firmware Integrity Monitoring & Secure Update', 'Device Identity Management & Attestation'],
    'Control System & ICS Security': ['SCADA & DCS Security Platforms', 'PLC Configuration Monitoring', 'ICS Anomaly Detection', 'Industrial Process Integrity & Control Logic Validation'],
    'Threat Detection & Monitoring': ['Behavioral & Process Anomaly Detection', 'AI-driven Industrial Threat Detection', 'Industrial Threat Intelligence', 'Industrial SIEM Platforms'],
    'Identity & Access Management (IAM)': ['Privileged Access Management (PAM) for OT', 'Role-based Access Control (RBAC)', 'Industrial Identity Governance', 'Device & Operator Authentication'],
    'Incident Response & Recovery': ['Industrial SOC Platforms', 'Security Orchestration & Automation (SOAR)', 'Automated Threat Containment', 'Industrial Digital Forensics & Disaster Recovery'],
    'AI-Driven & Autonomous Defense': ['GenAI SOC Copilots & Automated Triage', 'Autonomous Threat Investigation & Response Agents', 'Self-learning Industrial Defense Systems', 'Natural Language Security Analytics'],
    'Application & Platform Security': ['Industrial Application & API security', 'Industrial IoT Platform Security', 'Runtime Application Protection', 'Secure Industrial Data Platforms'],
    'Supply Chain & Lifecycle Security': ['SBOM Management & Vulnerability Monitoring', 'Firmware & Hardware Supply Chain Security', 'Secure Manufacturing Provisioning', 'Product Lifecycle Security Management'],
    'Professional Services': ['Security Strategy & Architecture Consulting', 'Security Assessment & Testing', 'Regulatory & Compliance Consulting', 'Integration & Implementation Services'],
    'Managed Security Services': ['Managed Detection & Response (MDR)', 'Managed Security Operations', 'Managed Risk & Compliance'],
    'Managed Detection & Response (MDR)': ['OT MDR services', 'Industrial Threat Monitoring & Hunting'],
    'Managed Security Operations': ['Managed OT SOC Services', 'Continuous Industrial Security Monitoring'],
    'Managed Risk & Compliance': ['Managed Vulnerability Management', 'Continuous Compliance Monitoring'],
    '_roots': ['Security Solutions', 'Services']
  },
  'By Deployment Model': {
    'On-Premise': ['Appliances', 'Air-Gapped Infrastructure'],
    'Cloud-Based': ['Cloud-Native Platforms', 'Centralized Analytics'],
    'Edge-Based': ['Edge Gateways', 'Embedded Edge Security Modules'],
    'Hybrid': ['Edge Detection + Cloud Analytics', 'Distributed Architectures'],
    '_roots': ['On-Premise', 'Cloud-Based', 'Edge-Based', 'Hybrid']
  },
  'By CPS Asset Type': {
    'Industrial Control Systems': ['SCADA', 'PLC', 'DCS', 'RTU'],
    'Industrial IoT Devices': ['Sensors', 'Smart Meters', 'Gateways', 'Edge Devices'],
    'Autonomous Systems': ['Industrial Robots', 'Autonomous Vehicles', 'Drones'],
    'Smart Infrastructure Systems': ['Smart Grids', 'ITS', 'BAS', 'Environmental Monitoring'],
    'Critical Infrastructure Systems': ['Energy', 'Water', 'Transportation', 'Defense'],
    '_roots': ['Industrial Control Systems', 'Industrial IoT Devices', 'Autonomous Systems', 'Smart Infrastructure Systems', 'Critical Infrastructure Systems']
  },
  'By Industry Vertical': {
    'Industrial & Manufacturing': ['Discrete, Process & Smart Manufacturing', 'Automotive (EV & Autonomous Vehicle Ecosystems)', 'Semiconductor & Electronics Manufacturing', 'Chemical', 'Food & Beverage', 'Industrial Machinery', 'Oil & Gas'],
    'Critical Infrastructure': ['Energy & Utilities', 'Water & Wastewater', 'Transportation'],
    'Transportation': ['Air', 'Rail', 'Maritime', 'Road'],
    'Regulated Industries': ['Healthcare (Hospitals, Providers, Medical Devices)', 'Biopharma & Pharmaceutical Manufacturing', 'Financial Infrastructure (ATM & Branch Networks)'],
    'Built & High-Security Environments': ['Smart Buildings & Building Automation', 'Aerospace & Defense'],
    '_roots': ['Industrial & Manufacturing', 'Critical Infrastructure', 'Regulated Industries', 'Built & High-Security Environments']
  },
  'By Organization Size': {
    '_roots': ['Large enterprises', 'Mid-size enterprises', 'Small & medium enterprises (SMEs)']
  }
};

// Build a segment type tree with data, bottom-up (leaf data first, then aggregate up)
function buildSegmentTree(segDef, baseMin, baseMax, isVolume) {
  const roots = segDef['_roots'];

  // Recursive function that returns the node object with year data
  function buildNode(name) {
    const children = segDef[name];
    if (!children || children.length === 0) {
      // Leaf node - generate random data
      const yearData = genLeafYearData(baseMin, baseMax);
      return yearData; // Just year data, no nesting
    }

    // Parent node - build children first, then aggregate
    const node = {};
    const childYearDataList = [];

    for (const childName of children) {
      const childNode = buildNode(childName);
      node[childName] = childNode;

      // Collect year data from child for aggregation
      // Child might be a leaf (direct year data) or parent (has _aggregated)
      const childYears = {};
      if (childNode['_aggregated']) {
        // Parent child - use its aggregated year data
        YEARS.forEach(y => { childYears[y] = childNode[y] || 0; });
      } else if (childNode[YEARS[0]] !== undefined) {
        // Leaf child - direct year data
        YEARS.forEach(y => { childYears[y] = childNode[y] || 0; });
      }
      childYearDataList.push(childYears);
    }

    // Add aggregated year data to parent
    const aggData = sumYearData(childYearDataList);
    YEARS.forEach(y => { node[y] = aggData[y]; });
    node['_aggregated'] = true;
    node['_level'] = getDepth(name, segDef);

    return node;
  }

  // Build from roots
  const tree = {};
  const rootYearDataList = [];

  for (const root of roots) {
    const rootNode = buildNode(root);
    tree[root] = rootNode;

    const rootYears = {};
    if (rootNode['_aggregated']) {
      YEARS.forEach(y => { rootYears[y] = rootNode[y] || 0; });
    } else if (rootNode[YEARS[0]] !== undefined) {
      YEARS.forEach(y => { rootYears[y] = rootNode[y] || 0; });
    }
    rootYearDataList.push(rootYears);
  }

  return tree;
}

// Get depth level of a node in the hierarchy
function getDepth(name, segDef) {
  const roots = segDef['_roots'];
  if (roots.includes(name)) return 2; // Level 2 = first segment level

  // Find parent
  for (const [parent, children] of Object.entries(segDef)) {
    if (parent === '_roots') continue;
    if (Array.isArray(children) && children.includes(name)) {
      return getDepth(parent, segDef) + 1;
    }
  }
  return 2;
}

// Build segmentation_analysis.json structure (empty leaf nodes)
function buildSegStructure(segDef) {
  const roots = segDef['_roots'];

  function buildStructNode(name) {
    const children = segDef[name];
    if (!children || children.length === 0) {
      return {}; // Empty leaf
    }
    const node = {};
    for (const child of children) {
      node[child] = buildStructNode(child);
    }
    return node;
  }

  const tree = {};
  for (const root of roots) {
    tree[root] = buildStructNode(root);
  }
  return tree;
}

// Generate value.json and volume.json
console.log('Generating data files...');

const valueData = {};
const volumeData = {};

for (const geo of geoList) {
  valueData[geo] = {};
  volumeData[geo] = {};

  for (const [segType, segDef] of Object.entries(segmentDefs)) {
    // Reset seed per geo+segType for variety but consistency
    const seedStr = geo + segType;
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) seed = ((seed << 5) - seed + seedStr.charCodeAt(i)) | 0;
    const localRand = mulberry32(Math.abs(seed) + 1);

    // Temporarily override rand
    const origRand = rand;

    // Build value tree
    const valueTree = buildSegmentTree(segDef, 10 + localRand() * 50, 50 + localRand() * 150, false);
    valueData[geo][segType] = valueTree;

    // Build volume tree
    const volumeTree = buildSegmentTree(segDef, 100 + localRand() * 500, 500 + localRand() * 5000, true);
    volumeData[geo][segType] = volumeTree;
  }
}

// Generate segmentation_analysis.json
const segAnalysis = { "Global": {} };
for (const [segType, segDef] of Object.entries(segmentDefs)) {
  segAnalysis["Global"][segType] = buildSegStructure(segDef);
}

// Add By Region
segAnalysis["Global"]["By Region"] = {
  "North America": { "U.S.": {}, "Canada": {} },
  "Europe": { "U.K.": {}, "Germany": {}, "Italy": {}, "France": {}, "Spain": {}, "Russia": {}, "Nordics": {}, "Rest of Europe": {} },
  "Asia Pacific": {
    "China": {}, "India": {}, "Japan": {}, "South Korea": {},
    "ASEAN": { "Indonesia": {}, "Malaysia": {}, "Philippines": {}, "Singapore": {}, "Thailand": {}, "Vietnam": {}, "Rest of ASEAN": {} },
    "Taiwan": {}, "Australia": {}, "Rest of Asia Pacific": {}
  },
  "Latin America": { "Brazil": {}, "Mexico": {}, "Rest of Latin America": {} },
  "Middle East & Africa": { "GCC": {}, "South Africa": {}, "Rest of Middle East & Africa": {} }
};

// Write files
const outDir = path.join(__dirname, 'public', 'data');
fs.mkdirSync(outDir, { recursive: true });

fs.writeFileSync(path.join(outDir, 'value.json'), JSON.stringify(valueData));
console.log('Written value.json:', (fs.statSync(path.join(outDir, 'value.json')).size / 1024).toFixed(1), 'KB');

fs.writeFileSync(path.join(outDir, 'volume.json'), JSON.stringify(volumeData));
console.log('Written volume.json:', (fs.statSync(path.join(outDir, 'volume.json')).size / 1024).toFixed(1), 'KB');

fs.writeFileSync(path.join(outDir, 'segmentation_analysis.json'), JSON.stringify(segAnalysis, null, 2));
console.log('Written segmentation_analysis.json:', (fs.statSync(path.join(outDir, 'segmentation_analysis.json')).size / 1024).toFixed(1), 'KB');

// Verify
const verifyVal = JSON.parse(fs.readFileSync(path.join(outDir, 'value.json'), 'utf8'));
const firstGeo = Object.keys(verifyVal)[0];
const firstSeg = Object.keys(verifyVal[firstGeo])[0];
console.log('\n--- Verification ---');
console.log('Geographies:', Object.keys(verifyVal).length);
console.log('Segment types for', firstGeo + ':', Object.keys(verifyVal[firstGeo]));

// Check that parent nodes have _aggregated
const offering = verifyVal[firstGeo]['By Offering Type'];
console.log('Security Solutions._aggregated:', offering['Security Solutions']['_aggregated']);
console.log('Security Solutions._level:', offering['Security Solutions']['_level']);
console.log('Security Solutions.2021:', offering['Security Solutions']['2021']);
console.log('Asset Discovery leaf (OT Device Fingerprinting).2021:', offering['Security Solutions']['Asset Discovery & Visibility']['OT Device Fingerprinting']['2021']);

console.log('\nDone!');
