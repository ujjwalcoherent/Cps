import type { ComparisonData } from './types'

/**
 * Creates mock/empty data structure for the dashboard
 * This allows the UI to work without real data files
 */
export function createMockData(): ComparisonData {
  const currentYear = new Date().getFullYear()
  const startYear = currentYear - 5
  const baseYear = currentYear
  const forecastYear = currentYear + 5

  return {
    metadata: {
      market_name: 'Global Cyber-Physical Systems (CPS) Security Market',
      market_type: 'CPS Security',
      industry: 'Cybersecurity',
      years: Array.from({ length: forecastYear - startYear + 1 }, (_, i) => startYear + i),
      start_year: startYear,
      base_year: baseYear,
      forecast_year: forecastYear,
      historical_years: [startYear, startYear + 1, startYear + 2, startYear + 3, baseYear - 1],
      forecast_years: Array.from({ length: forecastYear - baseYear + 1 }, (_, i) => baseYear + i),
      currency: 'USD',
      value_unit: 'Million',
      volume_unit: 'Units',
      has_value: true,
      has_volume: true
    },
    dimensions: {
      geographies: {
        global: ['Global'],
        regions: ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa'],
        countries: {
          'North America': ['U.S.', 'Canada'],
          'Europe': ['U.K.', 'Germany', 'Italy', 'France', 'Spain', 'Russia', 'Nordics', 'Rest of Europe'],
          'Asia Pacific': ['China', 'India', 'Japan', 'South Korea', 'ASEAN', 'Taiwan', 'Australia', 'Rest of Asia Pacific'],
          'Latin America': ['Brazil', 'Mexico', 'Rest of Latin America'],
          'Middle East & Africa': ['GCC', 'South Africa', 'Rest of Middle East & Africa']
        },
        sub_regions: {
          'ASEAN': ['Indonesia', 'Malaysia', 'Philippines', 'Singapore', 'Thailand', 'Vietnam', 'Rest of ASEAN']
        },
        all_geographies: [
          'Global',
          'North America', 'U.S.', 'Canada',
          'Europe', 'U.K.', 'Germany', 'Italy', 'France', 'Spain', 'Russia', 'Nordics', 'Rest of Europe',
          'Asia Pacific', 'China', 'India', 'Japan', 'South Korea', 'ASEAN', 'Indonesia', 'Malaysia', 'Philippines', 'Singapore', 'Thailand', 'Vietnam', 'Rest of ASEAN', 'Taiwan', 'Australia', 'Rest of Asia Pacific',
          'Latin America', 'Brazil', 'Mexico', 'Rest of Latin America',
          'Middle East & Africa', 'GCC', 'South Africa', 'Rest of Middle East & Africa'
        ]
      },
      segments: {
        'By Offering Type': {
          type: 'hierarchical',
          items: ['Security Solutions', 'Services'],
          hierarchy: {
            // Level 1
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
            // Level 2 - Security Solutions sub-segments
            'Asset Discovery & Visibility': [
              'Passive & Active Industrial Asset Discovery',
              'OT Device Fingerprinting',
              'Industrial Network Topology Mapping',
              'Industrial Asset Inventory Management',
              'CPS Environment Visualization'
            ],
            'Vulnerability & Risk Management': [
              'OT Vulnerability Scanning',
              'Industrial Configuration Risk Management',
              'Industrial Risk Scoring & Posture Assessment',
              'Patch Management',
              'CPS Risk Modeling'
            ],
            'Network Security & Segmentation': [
              'Industrial Firewall Platforms',
              'Network Segmentation & Micro-Segmentation',
              'Industrial Network Access Control (NAC)',
              'Industrial Deep Packet Inspection',
              'Secure Industrial Gateways'
            ],
            'Secure Remote Access': [
              'Industrial VPN Platforms',
              'Zero Trust Network Access (ZTNA) for OT',
              'Secure Vendor & Privileged Remote Access',
              'Remote Maintenance Security Systems'
            ],
            'Endpoint & Device Security': [
              'PLC & Industrial Workstation Protection',
              'Embedded Device Runtime Protection',
              'Industrial EDR/XDR Platforms',
              'Firmware Integrity Monitoring & Secure Update',
              'Device Identity Management & Attestation'
            ],
            'Control System & ICS Security': [
              'SCADA & DCS Security Platforms',
              'PLC Configuration Monitoring',
              'ICS Anomaly Detection',
              'Industrial Process Integrity & Control Logic Validation'
            ],
            'Threat Detection & Monitoring': [
              'Behavioral & Process Anomaly Detection',
              'AI-driven Industrial Threat Detection',
              'Industrial Threat Intelligence',
              'Industrial SIEM Platforms'
            ],
            'Identity & Access Management (IAM)': [
              'Privileged Access Management (PAM) for OT',
              'Role-based Access Control (RBAC)',
              'Industrial Identity Governance',
              'Device & Operator Authentication'
            ],
            'Incident Response & Recovery': [
              'Industrial SOC Platforms',
              'Security Orchestration & Automation (SOAR)',
              'Automated Threat Containment',
              'Industrial Digital Forensics & Disaster Recovery'
            ],
            'AI-Driven & Autonomous Defense': [
              'GenAI SOC Copilots & Automated Triage',
              'Autonomous Threat Investigation & Response Agents',
              'Self-learning Industrial Defense Systems',
              'Natural Language Security Analytics'
            ],
            'Application & Platform Security': [
              'Industrial Application & API security',
              'Industrial IoT Platform Security',
              'Runtime Application Protection',
              'Secure Industrial Data Platforms'
            ],
            'Supply Chain & Lifecycle Security': [
              'SBOM Management & Vulnerability Monitoring',
              'Firmware & Hardware Supply Chain Security',
              'Secure Manufacturing Provisioning',
              'Product Lifecycle Security Management'
            ],
            // Level 2 - Services sub-segments
            'Professional Services': [
              'Security Strategy & Architecture Consulting',
              'Security Assessment & Testing',
              'Regulatory & Compliance Consulting',
              'Integration & Implementation Services'
            ],
            'Managed Security Services': [
              'Managed Detection & Response (MDR)',
              'Managed Security Operations',
              'Managed Risk & Compliance'
            ],
            // Level 3 - Managed Security Services sub-segments
            'Managed Detection & Response (MDR)': [
              'OT MDR services',
              'Industrial Threat Monitoring & Hunting'
            ],
            'Managed Security Operations': [
              'Managed OT SOC Services',
              'Continuous Industrial Security Monitoring'
            ],
            'Managed Risk & Compliance': [
              'Managed Vulnerability Management',
              'Continuous Compliance Monitoring'
            ]
          }
        },
        'By Deployment Model': {
          type: 'hierarchical',
          items: ['On-Premise', 'Cloud-Based', 'Edge-Based', 'Hybrid'],
          hierarchy: {
            'On-Premise': ['Appliances', 'Air-Gapped Infrastructure'],
            'Cloud-Based': ['Cloud-Native Platforms', 'Centralized Analytics'],
            'Edge-Based': ['Edge Gateways', 'Embedded Edge Security Modules'],
            'Hybrid': ['Edge Detection + Cloud Analytics', 'Distributed Architectures']
          }
        },
        'By CPS Asset Type': {
          type: 'hierarchical',
          items: ['Industrial Control Systems', 'Industrial IoT Devices', 'Autonomous Systems', 'Smart Infrastructure Systems', 'Critical Infrastructure Systems'],
          hierarchy: {
            'Industrial Control Systems': ['SCADA', 'PLC', 'DCS', 'RTU'],
            'Industrial IoT Devices': ['Sensors', 'Smart Meters', 'Gateways', 'Edge Devices'],
            'Autonomous Systems': ['Industrial Robots', 'Autonomous Vehicles', 'Drones'],
            'Smart Infrastructure Systems': ['Smart Grids', 'ITS', 'BAS', 'Environmental Monitoring'],
            'Critical Infrastructure Systems': ['Energy', 'Water', 'Transportation', 'Defense']
          }
        },
        'By Industry Vertical': {
          type: 'hierarchical',
          items: ['Industrial & Manufacturing', 'Critical Infrastructure', 'Regulated Industries', 'Built & High-Security Environments'],
          hierarchy: {
            'Industrial & Manufacturing': [
              'Discrete, Process & Smart Manufacturing',
              'Automotive (EV & Autonomous Vehicle Ecosystems)',
              'Semiconductor & Electronics Manufacturing',
              'Chemical',
              'Food & Beverage',
              'Industrial Machinery',
              'Oil & Gas'
            ],
            'Critical Infrastructure': [
              'Energy & Utilities',
              'Water & Wastewater',
              'Transportation'
            ],
            'Transportation': [
              'Air',
              'Rail',
              'Maritime',
              'Road'
            ],
            'Regulated Industries': [
              'Healthcare (Hospitals, Providers, Medical Devices)',
              'Biopharma & Pharmaceutical Manufacturing',
              'Financial Infrastructure (ATM & Branch Networks)'
            ],
            'Built & High-Security Environments': [
              'Smart Buildings & Building Automation',
              'Aerospace & Defense'
            ]
          }
        },
        'By Organization Size': {
          type: 'flat',
          items: ['Large enterprises', 'Mid-size enterprises', 'Small & medium enterprises (SMEs)'],
          hierarchy: {}
        }
      }
    },
    data: {
      value: {
        geography_segment_matrix: []
      },
      volume: {
        geography_segment_matrix: []
      }
    }
  }
}
