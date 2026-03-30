'use client';
import { useState } from 'react';

const HERITAGE_TYPES = ['Archaeological Site', 'Traditional Crafts & Artisanship', 'Intangible Cultural Heritage (ICHO)', 'Historic Town / City Center', 'Sacred / Religious Heritage Sites', 'Maritime / Naval Heritage', 'Industrial Heritage', 'Cultural Landscape', 'Museum & Collection', 'Oral Traditions & Language', 'Musical & Performing Arts', 'Culinary Heritage'];
const STAKEHOLDERS = ['National Government Agency', 'Local Municipality', 'Indigenous / Tribal Community', 'Religious Institution', 'Private Foundation / NGO', 'Museum / Academic Institution', 'Community Organization', 'International Body (UNESCO, ICC)'];

export default function CulturalHeritage() {
  const [heritageType, setHeritageType] = useState('');
  const [region, setRegion] = useState('');
  const [stakeholder, setStakeholder] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!heritageType || !region) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert in cultural heritage preservation, UNESCO World Heritage management, and intangible cultural heritage protection. Generate a comprehensive cultural heritage preservation plan.

**Type of Heritage:** ${heritageType}
**Region / Country Context:** ${region}
**Primary Stakeholder:** ${stakeholder || 'Government cultural agency'}

Provide a detailed preservation plan in markdown format:

## 📋 Heritage Documentation
Complete documentation requirements for ${heritageType} in ${region}:
- Historical and archaeological documentation
- Photographic and audiovisual records
- Architectural/structural documentation
- Oral history and traditional knowledge documentation
- Existing condition assessment

## 🛡️ Conservation & Protection Measures
Preservation strategies for ${heritageType}:
- Physical conservation interventions
- Environmental controls (climate, humidity, pollution)
- Security and access control measures
- Disaster risk preparedness (fire, flood, earthquake)
- Monitoring and maintenance schedule

## 📜 Legal & Regulatory Framework
Applicable laws and frameworks for ${region} ${heritageType}:
- National heritage protection laws
- UNESCO World Heritage Convention requirements (if applicable)
- Local ordinances and zoning protections
- Export/import restrictions on heritage materials
- Community rights and indigenous heritage protections

## 💰 Funding & Economic Sustainability
Funding strategies for heritage preservation in ${region}:
- International grants (UNESCO, World Monuments Fund, etc.)
- Government budget allocations
- Tourism revenue generation
- Corporate sponsorship and CSR partnerships
- Crowdfunding and community fundraising

## 👥 Community Engagement & Stakeholder Plan
How to involve ${stakeholder} and local communities:
- Participatory preservation approaches
- Traditional knowledge holder engagement
- Youth education and heritage transmission
- Volunteer programs
- Indigenous community rights protocols

## 🌱 Climate Adaptation & Long-Term Management
Climate risks and adaptation for ${heritageType} in ${region}:
- Climate change threats specific to this heritage type
- Vulnerability assessment
- Adaptation strategies
- Long-term management plan structure (5-10 year plan)

## 📊 Monitoring & Evaluation Framework
KPIs and monitoring systems for heritage preservation:
- Physical condition monitoring
- Visitor impact assessment
- Community engagement metrics
- Financial sustainability indicators

Format with clear markdown headers, bullet points, tables, and emoji.`
        })
      });
      const data = await res.json();
      setOutput(data.output || 'No output generated.');
    } catch { setOutput('Error generating report. Please try again.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🏛️</div>
          <h1 className="text-3xl font-bold text-teal-400 mb-2">AI Cultural Heritage Preservation Plan</h1>
          <p className="text-gray-400">Comprehensive preservation, conservation, and management plan generator</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Type of Heritage</label>
              <select value={heritageType} onChange={e => setHeritageType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="">Select heritage type...</option>
                {HERITAGE_TYPES.map(h => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Region / Country Context</label>
              <input type="text" value={region} onChange={e => setRegion(e.target.value)} placeholder="e.g., Southeast Asia, Greece, Indigenous Australia"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Primary Stakeholder</label>
              <select value={stakeholder} onChange={e => setStakeholder(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="">Select stakeholder...</option>
                {STAKEHOLDERS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button onClick={generate} disabled={loading || !heritageType || !region}
              className="w-full bg-teal-600 hover:bg-teal-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? '⏳ Generating...' : '🏛️ Generate Preservation Plan'}
            </button>
          </div>
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-teal-300 mb-4">📄 Preservation Plan</h2>
            {loading && <div className="flex items-center justify-center h-64 text-gray-400"><div className="text-center"><div className="animate-spin text-3xl mb-3">⚙️</div><p>Generating your plan...</p></div></div>}
            {!loading && !output && <div className="flex items-center justify-center h-64 text-gray-500"><p>Your preservation plan will appear here</p></div>}
            {output && <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
