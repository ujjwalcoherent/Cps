'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CPSCustomerData {
  sNo: number
  customerName: string
  businessOverview: string
  industryVertical: string
  totalAnnualRevenue: string
  customerSizeScale: string
  keyContactPerson: string
  designation: string
  emailAddress: string
  phoneNumber: string
  linkedInProfile: string
  websiteUrl: string
  // Proposition 2 - Professional Drivers
  keyBuyingCriteria: string
  keyPainPoints: string
  upcomingTriggers: string
  // Proposition 3 - Purchasing Behaviour Metrics
  budgetOwnership: string
  procurementModel: string
  preferredEngagementType: string
  // Proposition 3 - Solution Requirements
  preferredSolutionType: string
  preferredDeploymentModel: string
  performanceExpectations: string
  // Proposition 3 - CMI Insights
  customerBenchmarkingSummary: string
  additionalComments: string
}

const sampleCustomerData: CPSCustomerData[] = Array.from({ length: 15 }, (_, i) => ({
  sNo: i + 1,
  customerName: `Customer ${i + 1}`,
  businessOverview: 'xx',
  industryVertical: 'xx',
  totalAnnualRevenue: 'xx',
  customerSizeScale: 'xx',
  keyContactPerson: 'xx',
  designation: 'xx',
  emailAddress: 'xx',
  phoneNumber: 'xx',
  linkedInProfile: 'xx',
  websiteUrl: 'xx',
  keyBuyingCriteria: 'xx',
  keyPainPoints: 'xx',
  upcomingTriggers: 'xx',
  budgetOwnership: 'xx',
  procurementModel: 'xx',
  preferredEngagementType: 'xx',
  preferredSolutionType: 'xx',
  preferredDeploymentModel: 'xx',
  performanceExpectations: 'xx',
  customerBenchmarkingSummary: 'xx',
  additionalComments: 'xx',
}))

interface PrepositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Preposition({ title, isOpen, onToggle, children }: PrepositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openPreposition, setOpenPreposition] = useState<number | null>(1)

  const togglePreposition = (num: number) => {
    setOpenPreposition(openPreposition === num ? null : num)
  }

  // Proposition 1 - Basic: Customer Information + Contact Details
  const renderProposition1Table = () => (
    <div className="overflow-x-auto">
      <div className="mb-3 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm font-semibold text-blue-900">Global Cyber-Physical Systems (CPS) Security Market - Customer Database</p>
        <p className="text-xs text-blue-700">Verified directory and insight on customers</p>
      </div>
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th rowSpan={2} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black min-w-[60px]">
              S.No.
            </th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Customer Name/Company Name</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Business Overview</div>
              <div className="font-normal text-[10px] text-gray-600">(Critical infrastructure operator / Industrial enterprise / OEM / System integrator / Government agency)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Industry Vertical</div>
              <div className="font-normal text-[10px] text-gray-600">(Energy & Utilities / Manufacturing / Oil & Gas / Transportation / Healthcare / Government & Defense)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">
              Total Annual Revenue (US$ Million)
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Customer Size / Scale</div>
              <div className="font-normal text-[10px] text-gray-600">(Large enterprise / Mid-size industrial operator / Small-scale / niche CPS deployments)</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Website URL</th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.businessOverview}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.industryVertical}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.totalAnnualRevenue}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerSizeScale}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.emailAddress}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.linkedInProfile}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.websiteUrl}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 2 - Advanced: Customer Info + Contact Details + Professional Drivers
  const renderProposition2Table = () => (
    <div className="overflow-x-auto">
      <div className="mb-3 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm font-semibold text-blue-900">Global Cyber-Physical Systems (CPS) Security Market - Customer Database</p>
        <p className="text-xs text-blue-700">Verified directory and insight on customers</p>
      </div>
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th rowSpan={2} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black min-w-[60px]">
              S.No.
            </th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Professional Drivers
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Customer Name/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Business Overview</div>
              <div className="font-normal text-[10px] text-gray-600">(Critical infrastructure operator / Industrial enterprise / OEM / System integrator / Government agency)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Industry Vertical</div>
              <div className="font-normal text-[10px] text-gray-600">(Energy & Utilities / Manufacturing / Oil & Gas / Transportation / Healthcare / Government & Defense)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Total Annual Revenue (US$ Million)</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Customer Size / Scale</div>
              <div className="font-normal text-[10px] text-gray-600">(Large enterprise / Mid-size industrial operator / Small-scale / niche CPS deployments)</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Website URL</th>
            <th className="bg-[#C8E6C9] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Buying Criteria</div>
              <div className="font-normal text-[10px] text-gray-600">(Real-time threat detection / IT-OT integration / Compliance (NIST, IEC 62443, ISO 27001) / Scalability / Minimal disruption / AI/ML anomaly detection)</div>
            </th>
            <th className="bg-[#C8E6C9] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Pain Points</div>
              <div className="font-normal text-[10px] text-gray-600">(Legacy OT systems / Lack of IT-OT visibility / Ransomware attacks / Downtime sensitivity / OT skill gap / Regulatory compliance / Integration challenges)</div>
            </th>
            <th className="bg-[#C8E6C9] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Upcoming Triggers and Initiatives</div>
              <div className="font-normal text-[10px] text-gray-600">(Smart infrastructure modernization / Industry 4.0 / IIoT adoption / Government mandates / Cloud & edge migration / Zero Trust / AI-driven security)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.businessOverview}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.industryVertical}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.totalAnnualRevenue}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerSizeScale}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.emailAddress}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.linkedInProfile}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.websiteUrl}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyBuyingCriteria}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyPainPoints}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.upcomingTriggers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 3 - Premium: All columns
  const renderProposition3Table = () => (
    <div className="overflow-x-auto">
      <div className="mb-3 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm font-semibold text-blue-900">Global Cyber-Physical Systems (CPS) Security Market - Customer Database</p>
        <p className="text-xs text-blue-700">Verified directory and insight on customers</p>
      </div>
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th rowSpan={2} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black min-w-[60px]">
              S.No.
            </th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Professional Drivers
            </th>
            <th colSpan={3} className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Purchasing Behaviour Metrics
            </th>
            <th colSpan={3} className="bg-[#FFD700] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Solution Requirements
            </th>
            <th colSpan={2} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Customer Name/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Business Overview</div>
              <div className="font-normal text-[10px] text-gray-600">(Critical infrastructure operator / Industrial enterprise / OEM / System integrator / Government agency)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Industry Vertical</div>
              <div className="font-normal text-[10px] text-gray-600">(Energy & Utilities / Manufacturing / Oil & Gas / Transportation / Healthcare / Government & Defense)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Total Annual Revenue (US$ Million)</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Customer Size / Scale</div>
              <div className="font-normal text-[10px] text-gray-600">(Large enterprise / Mid-size industrial operator / Small-scale / niche CPS deployments)</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Website URL</th>
            {/* Professional Drivers */}
            <th className="bg-[#C8E6C9] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Buying Criteria</div>
              <div className="font-normal text-[10px] text-gray-600">(Real-time threat detection / IT-OT integration / Compliance / Scalability / Minimal disruption / AI/ML anomaly detection)</div>
            </th>
            <th className="bg-[#C8E6C9] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Pain Points</div>
              <div className="font-normal text-[10px] text-gray-600">(Legacy OT systems / Lack of IT-OT visibility / Ransomware attacks / Downtime sensitivity / OT skill gap / Regulatory compliance)</div>
            </th>
            <th className="bg-[#C8E6C9] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Upcoming Triggers and Initiatives</div>
              <div className="font-normal text-[10px] text-gray-600">(Smart infrastructure modernization / Industry 4.0 / Government mandates / Cloud & edge migration / Zero Trust / AI-driven security)</div>
            </th>
            {/* Purchasing Behaviour Metrics */}
            <th className="bg-[#E1BEE7] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Budget Ownership</div>
              <div className="font-normal text-[10px] text-gray-600">(CISO / CIO / CTO / OT/Plant Operations Head / Digital Transformation Teams / Government funding)</div>
            </th>
            <th className="bg-[#E1BEE7] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Procurement Model</div>
              <div className="font-normal text-[10px] text-gray-600">(Direct enterprise / System integrator-led / MSSP / Subscription SaaS / Multi-vendor / Public-private partnerships)</div>
            </th>
            <th className="bg-[#E1BEE7] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Preferred Engagement Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Pilot deployments / PoC for OT security / Long-term managed contracts / Strategic partnerships / Co-development / SIEM/SOC integration)</div>
            </th>
            {/* Solution Requirements */}
            <th className="bg-[#FFF9C4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Preferred Solution Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Network security for OT / Endpoint & device security / IAM / SIEM / Threat intelligence / AI anomaly detection / Industrial firewall & IDS)</div>
            </th>
            <th className="bg-[#FFF9C4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Preferred Deployment Model</div>
              <div className="font-normal text-[10px] text-gray-600">(On-premise / Hybrid / Cloud-based / Edge security / Centralized SOC)</div>
            </th>
            <th className="bg-[#FFF9C4] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Performance Expectations</div>
              <div className="font-normal text-[10px] text-gray-600">(High uptime / Real-time detection / Low false positives / Scalability / Compliance / APT resilience)</div>
            </th>
            {/* CMI Insights */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Customer Benchmarking Summary</div>
              <div className="font-normal text-[10px] text-gray-600">(Potential Customers)</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              Additional Comments/Notes By CMI team
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.businessOverview}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.industryVertical}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.totalAnnualRevenue}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerSizeScale}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.emailAddress}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.linkedInProfile}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.websiteUrl}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyBuyingCriteria}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyPainPoints}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.upcomingTriggers}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.budgetOwnership}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.procurementModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredEngagementType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredSolutionType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredDeploymentModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.performanceExpectations}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerBenchmarkingSummary}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.additionalComments}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">{title || 'Customer Intelligence Database'}</h2>

      <Preposition
        title="Proposition 1 - Basic"
        isOpen={openPreposition === 1}
        onToggle={() => togglePreposition(1)}
      >
        {renderProposition1Table()}
      </Preposition>

      <Preposition
        title="Proposition 2 - Advance"
        isOpen={openPreposition === 2}
        onToggle={() => togglePreposition(2)}
      >
        {renderProposition2Table()}
      </Preposition>

      <Preposition
        title="Proposition 3 - Premium"
        isOpen={openPreposition === 3}
        onToggle={() => togglePreposition(3)}
      >
        {renderProposition3Table()}
      </Preposition>
    </div>
  )
}
