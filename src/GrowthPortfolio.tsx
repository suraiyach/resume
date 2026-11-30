import React, { useState } from 'react';
import { RevealUp } from './components/RevealUp';
import {
  TrendingUp,
  Award,
  Users,
  Instagram,
  Mail,
  Phone,
  FileText,
  ExternalLink,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Eye,
  BarChart3,
  Video,
  Target,
  Layers,
  Compass,
  Mic,
  Trophy,
} from 'lucide-react';

export const GrowthPortfolio: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  const stats = [
    {
      value: '110K+',
      label: '30-DAY MONTHLY VIEWS',
      sub: 'Instagram Professional Dashboard',
      highlight: true,
    },
    {
      value: '2,000+',
      label: 'ORGANIC FOLLOWERS',
      sub: '@surrayaa_ • 100% Non-Paid Reach',
      highlight: false,
    },
    {
      value: '13 HRS',
      label: 'PRODUCT MANAGEMENT',
      sub: 'Udemy Certified • Cole Mercer & Evan Kimbrell',
      highlight: false,
    },
    {
      value: 'CAMBRIDGE',
      label: 'DIGITAL MARKETING',
      sub: 'UniAthena & Cambridge Int. Quals (UK)',
      highlight: false,
    },
  ];

  const caseStudies = [
    {
      id: 'case-1',
      category: 'SOCIAL MEDIA & COMMUNITY GROWTH',
      title: 'The Organic Instagram Flywheel (@surrayaa_)',
      tags: ['110K+ Monthly Views', '2K+ Followers', 'Content Strategy', 'Meta Insights'],
      image:
        'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80',
      description:
        'Engineered an organic content machine across short-form video (lifestyle, fashion, and relatable reels). Conceptualized, shot, and edited content end-to-end with hyper-optimized 3-second hook rates, driving over 110,000 views within 30 days.',
      impact: '110K+ views, 2,000+ organic followers, high engagement velocity on reels.',
      linkText: 'Visit @surrayaa_ on Instagram',
      linkUrl: 'https://instagram.com/surrayaa_',
    },
    {
      id: 'case-2',
      category: 'FORMAL MARKETING CERTIFICATION',
      title: 'Full-Funnel Digital Marketing & Channel Architecture',
      tags: ['UniAthena CIQ', 'Audience Targeting', 'Campaign Basics', 'Multi-Channel'],
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description:
        'Certified in Digital Marketing through UniAthena in partnership with Cambridge International Qualifications, UK. Mastered customer journey mapping, attribution models, channel segmentation, and organic-to-community retention funnels.',
      impact: 'Verified Blockchain Credential ID: 4622-3917-8644.',
      linkText: 'View Cambridge / UniAthena Certificate',
      certKey: 'uniathena',
    },
    {
      id: 'case-3',
      category: 'PRODUCT MANAGEMENT CERTIFICATION',
      title: 'User-Centric Product Thinking & Community Roadmaps',
      tags: ['Udemy Certified', 'User Persona Research', 'RICE Scoring', 'Feature Specs'],
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description:
        'Completed comprehensive 13-hour Product Management training by top instructors Cole Mercer and Evan Kimbrell. Learned how to discover latent user needs, prioritize feature backlogs, construct PRDs, and apply iterative product cycles to community engagement.',
      impact: 'Verified Udemy Credential: UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161.',
      linkText: 'View Udemy PM Certificate',
      certKey: 'udemy',
    },
    {
      id: 'case-4',
      category: 'TECHNICAL ADVANTAGE • BMSIT CSE',
      title: 'The Tech-Enabled Growth Strategist',
      tags: ['Computer Science', 'Analytics & Data', 'Algorithm Literacy', 'BMSIT 3rd Year'],
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      description:
        'Bridging computational thinking with marketing instincts. As a 3rd-year Computer Science undergraduate at BMSIT&M, I understand feed algorithms, database telemetry, analytical metrics, and collaborate seamlessly with developers, designers, and growth leads.',
      impact: 'Dual proficiency in creative storytelling and quantitative analytical rigor.',
      linkText: 'Explore Tech Background',
      linkUrl: '#skills',
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdf8f3] text-[#262626] font-spartan selection:bg-[#e4a4bd] selection:text-[#262626] overflow-x-hidden">
      {/* 1. FIXED GLASSMORPHIC NAVIGATION */}
      <header className="fixed top-0 left-0 w-full h-[80px] z-50 nav-glass flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-3">
          <a
            href="#hero"
            className="text-xl md:text-2xl font-black tracking-tight text-[#262626] uppercase no-underline transition-opacity hover:opacity-85"
          >
            SURAIYA C H
          </a>
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#e4a4bd]/30 text-[#262626] text-[9px] font-black uppercase tracking-widest">
            GROWTH &amp; COMMUNITY
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {[
            { label: 'Overview', href: '#hero' },
            { label: 'Metrics', href: '#metrics' },
            { label: 'Case Studies', href: '#case-studies' },
            { label: 'Certifications', href: '#certifications' },
            { label: 'Leadership', href: '#leadership' },
            { label: 'Skills', href: '#skills' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#262626]/80 hover:text-[#262626] transition-colors duration-300 no-underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="./resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-transparent border border-[#262626]/30 text-[#262626] text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2.5 rounded-full transition-all duration-300 hover:border-[#262626] hover:bg-[#262626] hover:text-white no-underline"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Résumé PDF</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-[#e4a4bd] text-[#262626] text-[11px] font-black uppercase tracking-[0.2em] px-6 py-2.5 rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 shadow-sm no-underline"
          >
            Hire for Internship
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section
        id="hero"
        className="relative min-h-screen w-full pt-[110px] pb-16 px-6 md:px-12 flex flex-col justify-center max-w-[1720px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Column (7 cols): Editorial Headline & Pitch */}
          <div className="lg:col-span-7 flex flex-col justify-center z-10">
            <RevealUp>
              <div className="label-utility text-[#b35478] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#b35478] animate-pulse" />
                <span>[ CANDIDATE PORTFOLIO • MARKETING GROWTH &amp; COMMUNITY INTERNSHIP ]</span>
              </div>
            </RevealUp>

            <RevealUp delay={100}>
              <h1 className="heading-massive text-[#262626] tracking-tighter select-none">
                ORGANIC
                <br />
                <span className="italic lowercase font-normal text-[#e4a4bd] tracking-normal inline-block pr-4">
                  growth
                </span>
                <br />
                STRATEGIST.
              </h1>
            </RevealUp>

            <RevealUp delay={200}>
              <p className="text-xl md:text-2xl text-[#262626]/75 max-w-[34em] font-medium leading-snug mt-6 mb-8">
                B.E. Computer Science undergraduate at <b>BMSIT&amp;M</b> certified in{' '}
                <b>Digital Marketing</b> and <b>Product Management</b>. Proven hands-on execution
                growing an organic community to{' '}
                <span className="text-[#262626] font-bold border-b-2 border-[#e4a4bd]">
                  2,000+ followers with 110K+ monthly views
                </span>{' '}
                paired with Toastmasters-trained communication.
              </p>
            </RevealUp>

            <RevealUp delay={300}>
              <div className="flex flex-wrap items-center gap-4">
                <a href="#case-studies" className="arrow-cta">
                  <span>Explore Growth Case Studies</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="https://instagram.com/surrayaa_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#262626]/70 hover:text-[#262626] px-4 py-2 border-b border-transparent hover:border-[#262626] transition-all"
                >
                  <Instagram className="w-4 h-4 text-[#b35478]" />
                  <span>@surrayaa_ (110K+ Views)</span>
                </a>
              </div>
            </RevealUp>
          </div>

          {/* Right Column (5 cols): Large Aesthetic Card & Floating Badge */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex items-center justify-center">
            <RevealUp delay={200} className="w-full">
              <div className="group relative w-full aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl bg-[#f5f0eb] border border-[#262626]/5">
                <img
                  src="./suraiya_3d_portrait.jpg"
                  alt="Suraiya C H"
                  className="w-full h-full object-cover img-luxury-hover"
                  onError={(e) => {
                    // Fallback to high quality editorial photo if needed
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/70 via-[#262626]/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-8 left-8 right-8 text-white z-10">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#e4a4bd] block mb-1">
                    BENGALURU • CSE 3RD YEAR
                  </span>
                  <span className="text-2xl font-bold uppercase tracking-tight block">
                    Suraiya C H
                  </span>
                  <span className="text-xs text-white/80 font-medium">
                    Content Creator • Product &amp; Growth Marketer
                  </span>
                </div>
              </div>
            </RevealUp>

            {/* Floating Concierge Badge: 160px diameter */}
            <div
              className="absolute -bottom-8 -left-6 md:-left-10 w-[160px] h-[160px] rounded-full bg-[#e4a4bd] text-[#262626] flex flex-col items-center justify-center z-20 shadow-xl select-none animate-bounce-slow"
              style={{
                boxShadow: '0 20px 45px -10px rgba(228, 164, 189, 0.55)',
              }}
            >
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[#262626]/70 mb-0.5">
                ORGANIC REACH
              </span>
              <span className="text-3xl italic font-black leading-none my-0.5">
                110K+
              </span>
              <span className="text-[8px] font-black uppercase tracking-[0.25em] text-center px-3 leading-tight mt-1 text-[#262626]">
                MONTHLY VIEWS
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. METRICS & IMPACT BAR */}
      <section id="metrics" className="bg-[#f5f0eb] py-20 px-6 md:px-12 w-full border-y border-[#262626]/10">
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[#b35478] mb-4">
              [ REAL QUANTITATIVE PROOF OF EXECUTION ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((s, idx) => (
                <div
                  key={idx}
                  className={`p-8 rounded-[20px] border luxury-transition ${
                    s.highlight
                      ? 'bg-[#e4a4bd] text-[#262626] border-[#e4a4bd] shadow-lg'
                      : 'bg-[#fdf8f3] text-[#262626] border-[#262626]/10 hover:border-[#e4a4bd]'
                  }`}
                >
                  <div className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-3">
                    {s.value}
                  </div>
                  <div className="text-[11px] font-black uppercase tracking-[0.25em] mb-1">
                    {s.label}
                  </div>
                  <div className="text-xs opacity-75 font-medium leading-relaxed">
                    {s.sub}
                  </div>
                </div>
              ))}
            </div>
          </RevealUp>
        </div>
      </section>

      {/* 4. GROWTH & PRODUCT CASE STUDIES (Staggered 2-Column Grid) */}
      <section id="case-studies" className="py-28 px-6 md:px-12 max-w-[1720px] mx-auto w-full">
        <RevealUp>
          <div className="label-utility text-[#b35478] mb-4">
            [ HANDS-ON EXPERIENCE &amp; METHODOLOGY ]
          </div>
        </RevealUp>

        <RevealUp delay={100}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85]">
              GROWTH
              <br />
              CASE STUDIES.
            </h2>
            <p className="text-sm md:text-base text-[#262626]/75 max-w-[32em] font-medium leading-relaxed mt-4 md:mt-0">
              How I combine short-form viral storytelling, digital marketing funnel analytics, and
              user-centric product prioritization to build passionate audiences.
            </p>
          </div>
        </RevealUp>

        {/* Staggered 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {caseStudies.map((cs, idx) => {
            const isOffset = idx % 2 === 1;
            return (
              <RevealUp
                key={cs.id}
                delay={idx * 100}
                className={isOffset ? 'md:mt-[100px]' : ''}
              >
                <div className="group cursor-pointer">
                  {/* Image Container with 3:4 aspect ratio, grayscale-to-color hover */}
                  <div className="relative aspect-[3/4] w-full rounded-[16px] overflow-hidden bg-[#f5f0eb] border border-[#262626]/10">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="w-full h-full object-cover img-luxury-hover"
                    />

                    {/* Centered 96px black circle with white 'View Case' */}
                    <div
                      onClick={() => {
                        if (cs.certKey) setSelectedCert(cs.certKey);
                        else if (cs.linkUrl) window.open(cs.linkUrl, '_blank');
                      }}
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    >
                      <div className="w-[96px] h-[96px] rounded-full bg-[#262626] text-white flex items-center justify-center text-[10px] font-black uppercase tracking-widest shadow-2xl transition-transform duration-500 group-hover:scale-100 scale-75 text-center px-2">
                        {cs.certKey ? 'View Cert' : 'View Case'}
                      </div>
                    </div>
                  </div>

                  {/* Metadata Below Image */}
                  <div className="mt-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#b35478] block mb-2">
                      {cs.category}
                    </span>
                    <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] leading-none mb-3">
                      {cs.title}
                    </h3>
                    <p className="text-sm text-[#262626]/75 font-medium leading-relaxed mb-4">
                      {cs.description}
                    </p>

                    <div className="p-3.5 rounded-xl bg-[#f5f0eb] border border-[#262626]/5 text-xs text-[#262626] font-semibold mb-4">
                      <span className="text-[#b35478] font-black uppercase tracking-wider block text-[10px] mb-1">
                        KEY RESULT / IMPACT
                      </span>
                      {cs.impact}
                    </div>

                    {/* Tags */}
                    <div className="text-xs text-[#262626]/60 font-semibold uppercase tracking-wider flex flex-wrap items-center gap-2">
                      {cs.tags.map((t, tIdx) => (
                        <React.Fragment key={tIdx}>
                          <span>{t}</span>
                          {tIdx < cs.tags.length - 1 && <span>•</span>}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Action Link */}
                    <div className="mt-4">
                      {cs.certKey ? (
                        <button
                          onClick={() => setSelectedCert(cs.certKey!)}
                          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#b35478] hover:text-[#262626] transition-colors"
                        >
                          <span>{cs.linkText}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <a
                          href={cs.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#b35478] hover:text-[#262626] transition-colors no-underline"
                        >
                          <span>{cs.linkText}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </RevealUp>
            );
          })}
        </div>
      </section>

      {/* 5. OFFICIAL CERTIFICATIONS SHOWCASE */}
      <section
        id="certifications"
        className="bg-[#f5f0eb] py-28 px-6 md:px-12 w-full border-t border-[#262626]/10"
      >
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[#b35478] mb-4">
              [ VERIFIED CREDENTIALS &amp; FORMAL ACCREDITATIONS ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85]">
                VERIFIED
                <br />
                CERTIFICATES.
              </h2>
              <p className="text-sm text-[#262626]/75 max-w-[28em] font-medium leading-relaxed mt-4 md:mt-0">
                Rigorous training in digital marketing funnels and modern product management
                frameworks, backed by verifiable blockchain and institutional IDs.
              </p>
            </div>
          </RevealUp>

          {/* 2 Certificate Cards with Real Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Cert 1: Udemy Product Manager */}
            <RevealUp delay={100}>
              <div className="bg-[#fdf8f3] rounded-[24px] p-8 border border-[#262626]/10 shadow-lg flex flex-col justify-between group hover:border-[#e4a4bd] luxury-transition">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-1">
                        UDEMY ACCREDITATION
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#262626]">
                        Become a Product Manager
                      </h3>
                      <p className="text-xs text-[#262626]/60 font-semibold mt-1">
                        Instructors: Cole Mercer, Evan Kimbrell • 13 Total Hours
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-[#e4a4bd] text-[#262626] flex items-center justify-center font-bold">
                      ✓
                    </div>
                  </div>

                  {/* Certificate Image Preview */}
                  <div
                    onClick={() => setSelectedCert('udemy')}
                    className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/5 cursor-pointer border border-[#262626]/10 mb-6 group-hover:shadow-md luxury-transition"
                  >
                    <img
                      src="./certificates/udemy_pm_certificate.jpg"
                      alt="Udemy PM Certificate - Suraiya C H"
                      className="w-full h-full object-cover img-luxury-hover"
                    />
                    <div className="absolute inset-0 bg-[#262626]/30 opacity-0 group-hover:opacity-100 luxury-transition flex items-center justify-center">
                      <span className="bg-[#fdf8f3] text-[#262626] text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
                        Click to Expand
                      </span>
                    </div>
                  </div>

                  <ul className="text-xs text-[#262626]/80 space-y-2 font-medium mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>User persona definition, customer interview synthesis &amp; journey mapping</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Agile sprint roadmapping, user stories, and feature backlog prioritization</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Metric frameworks (AARRR Pirate Metrics, retention cohorts, KPI tracking)</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#262626]/10 flex items-center justify-between text-[11px] font-bold text-[#262626]/60">
                  <span>Certificate ID: UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161</span>
                  <span className="text-[#b35478]">Sept 2026</span>
                </div>
              </div>
            </RevealUp>

            {/* Cert 2: UniAthena / Cambridge Digital Marketing */}
            <RevealUp delay={200}>
              <div className="bg-[#fdf8f3] rounded-[24px] p-8 border border-[#262626]/10 shadow-lg flex flex-col justify-between group hover:border-[#e4a4bd] luxury-transition">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-1">
                        CAMBRIDGE INTL QUALIFICATIONS (UK)
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#262626]">
                        Basics of Digital Marketing
                      </h3>
                      <p className="text-xs text-[#262626]/60 font-semibold mt-1">
                        UniAthena in partnership with Cambridge International Qualifications, UK
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-[#e4a4bd] text-[#262626] flex items-center justify-center font-bold">
                      ✓
                    </div>
                  </div>

                  {/* Certificate Image Preview */}
                  <div
                    onClick={() => setSelectedCert('uniathena')}
                    className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/5 cursor-pointer border border-[#262626]/10 mb-6 group-hover:shadow-md luxury-transition"
                  >
                    <img
                      src="./certificates/uniathena_marketing_certificate.jpg"
                      alt="UniAthena Cambridge Digital Marketing Certificate - Suraiya C H"
                      className="w-full h-full object-cover img-luxury-hover"
                    />
                    <div className="absolute inset-0 bg-[#262626]/30 opacity-0 group-hover:opacity-100 luxury-transition flex items-center justify-center">
                      <span className="bg-[#fdf8f3] text-[#262626] text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
                        Click to Expand
                      </span>
                    </div>
                  </div>

                  <ul className="text-xs text-[#262626]/80 space-y-2 font-medium mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Digital marketing channel mix: organic social, search, and referral mechanics</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Campaign planning, demographic audience segmentation &amp; messaging</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Verified blockchain authentication ID: 4622-3917-8644</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#262626]/10 flex items-center justify-between text-[11px] font-bold text-[#262626]/60">
                  <span>Blockchain ID: 4622-3917-8644</span>
                  <span className="text-[#b35478]">Sept 2026</span>
                </div>
              </div>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* 6. LEADERSHIP & COMMUNICATION */}
      <section id="leadership" className="py-28 px-6 md:px-12 max-w-[1720px] mx-auto w-full">
        <RevealUp>
          <div className="label-utility text-[#b35478] mb-4">
            [ LEADERSHIP, RESILIENCE &amp; EXECUTIVE PRESENCE ]
          </div>
        </RevealUp>

        <RevealUp delay={100}>
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85] mb-16">
            LEADERSHIP &amp;
            <br />
            ACHIEVEMENTS.
          </h2>
        </RevealUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Item 1: National Level Tug of War Captaincy */}
          <RevealUp delay={100}>
            <div className="p-10 rounded-[24px] bg-[#f5f0eb] border border-[#262626]/10 flex flex-col justify-between h-full hover:bg-[#e4a4bd] luxury-transition group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#fdf8f3] flex items-center justify-center text-[#b35478] mb-6 shadow-sm group-hover:text-[#262626] luxury-transition">
                  <Trophy className="w-7 h-7" />
                </div>

                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] group-hover:text-[#262626] block mb-2">
                  NATIONAL CHAMPIONSHIP ATHLETICS
                </span>

                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] mb-4">
                  Team Captain — National Tug of War Championship
                </h3>

                <p className="text-sm text-[#262626]/80 leading-relaxed font-medium">
                  Led team strategy, synchronized physical execution, and maintained unwavering
                  collective morale under national-level competitive stakes at age 14. Developed an
                  innate ability to rally groups under pressure, pivot tactics in real time, and
                  deliver decisive team outcomes.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#262626]/15 text-xs font-bold uppercase tracking-wider text-[#262626]/70">
                Grit • Strategic Coordination • High-Stakes Focus
              </div>
            </div>
          </RevealUp>

          {/* Item 2: Toastmasters International */}
          <RevealUp delay={200}>
            <div className="p-10 rounded-[24px] bg-[#f5f0eb] border border-[#262626]/10 flex flex-col justify-between h-full hover:bg-[#e4a4bd] luxury-transition group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#fdf8f3] flex items-center justify-center text-[#b35478] mb-6 shadow-sm group-hover:text-[#262626] luxury-transition">
                  <Mic className="w-7 h-7" />
                </div>

                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] group-hover:text-[#262626] block mb-2">
                  STRUCTURED PUBLIC SPEAKING
                </span>

                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] mb-4">
                  Active Member — Toastmasters International
                </h3>

                <p className="text-sm text-[#262626]/80 leading-relaxed font-medium">
                  Regularly practicing persuasive speechcraft, structured impromptu presentations,
                  and constructive feedback in an international peer-led forum. Equipped with the
                  poise to communicate community narratives clearly, pitch growth initiatives, and
                  evangelize brand vision to diverse audiences.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#262626]/15 text-xs font-bold uppercase tracking-wider text-[#262626]/70">
                Executive Presence • Persuasive Storytelling • Active Listening
              </div>
            </div>
          </RevealUp>
        </div>
      </section>

      {/* 7. SKILLS MATRIX */}
      <section id="skills" className="bg-[#f5f0eb] py-28 px-6 md:px-12 w-full border-t border-[#262626]/10">
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[#b35478] mb-4">
              [ TOOLKIT &amp; RELEVANT CAPABILITIES ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85] mb-16">
              RELEVANT
              <br />
              SKILLS.
            </h2>
          </RevealUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1 */}
            <RevealUp delay={100}>
              <div className="bg-[#fdf8f3] p-8 rounded-[24px] border border-[#262626]/10 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-3">
                  01 • GROWTH &amp; CONTENT
                </span>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4">
                  Content &amp; Community
                </h4>
                <ul className="space-y-3 text-sm text-[#262626]/80 font-medium">
                  <li>• Short-form video &amp; Reels production (End-to-End)</li>
                  <li>• High-conversion copywriting &amp; 3-second hook design</li>
                  <li>• Community building (Instagram, Discord, WhatsApp)</li>
                  <li>• Audience engagement &amp; retention loops</li>
                  <li>• Influencer &amp; peer collaboration strategy</li>
                </ul>
              </div>
            </RevealUp>

            {/* Column 2 */}
            <RevealUp delay={200}>
              <div className="bg-[#fdf8f3] p-8 rounded-[24px] border border-[#262626]/10 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-3">
                  02 • DATA &amp; CHANNELS
                </span>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4">
                  Analytics &amp; Channels
                </h4>
                <ul className="space-y-3 text-sm text-[#262626]/80 font-medium">
                  <li>• Meta Business Suite &amp; Professional Dashboard</li>
                  <li>• Instagram Insights &amp; Engagement velocity</li>
                  <li>• Digital Marketing fundamentals (Targeting &amp; Funnels)</li>
                  <li>• Google Analytics &amp; A/B testing methodology</li>
                  <li>• Microsoft Excel / Spreadsheet quantitative tracking</li>
                </ul>
              </div>
            </RevealUp>

            {/* Column 3 */}
            <RevealUp delay={300}>
              <div className="bg-[#fdf8f3] p-8 rounded-[24px] border border-[#262626]/10 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-3">
                  03 • PRODUCT &amp; TOOLS
                </span>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4">
                  Product &amp; Creative
                </h4>
                <ul className="space-y-3 text-sm text-[#262626]/80 font-medium">
                  <li>• User needs discovery &amp; Persona mapping</li>
                  <li>• Feature backlog prioritization (RICE / MoSCoW)</li>
                  <li>• Canva graphic design &amp; visual branding</li>
                  <li>• Toastmasters-trained written &amp; verbal communication</li>
                  <li>• Computer Science (CSE) computational problem-solving</li>
                </ul>
              </div>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* 8. WHY ME MANIFESTO */}
      <section className="py-28 px-6 md:px-12 max-w-[1720px] mx-auto w-full">
        <RevealUp>
          <div className="p-10 md:p-16 rounded-[32px] bg-[#e4a4bd] text-[#262626] relative overflow-hidden shadow-2xl">
            <div className="max-w-[1000px]">
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-[#262626]/80 block mb-4">
                [ THE CANDIDATE VALUE PROPOSITION ]
              </span>

              <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-[0.95] mb-8">
                WHY ME FOR YOUR GROWTH &amp; COMMUNITY INTERNSHIP?
              </h3>

              <p className="text-lg md:text-2xl font-medium leading-relaxed mb-8 text-[#262626]/90">
                A rare mix for a growth &amp; community role: <b>hands-on proof of building a real audience</b>{' '}
                (2,000+ followers, 110K+ monthly views) backed by formal training in{' '}
                <b>digital marketing and product thinking</b>, plus leadership and communication skills
                sharpened through national-level team captaincy and Toastmasters.
              </p>

              <p className="text-base md:text-xl font-medium leading-relaxed text-[#262626]/85">
                Comfortable using data to understand what makes an audience engage, and eager to bring
                that same analytical energy, creativity, and hustle to your brand's community.
              </p>
            </div>
          </div>
        </RevealUp>
      </section>

      {/* 9. CONTACT & FOOTER */}
      <footer id="contact" className="bg-[#f5f0eb] pt-24 pb-12 px-6 md:px-12 w-full border-t border-[#262626]/10">
        <div className="max-w-[1720px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20">
            {/* Left 6 cols: Direct Outreach */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#b35478] block mb-2">
                  LET'S BUILD TOGETHER
                </span>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-[#262626] leading-none mb-6">
                  READY FOR
                  <br />
                  INTERNSHIP.
                </h2>
                <p className="text-base text-[#262626]/75 font-medium leading-relaxed max-w-[32em] mb-8">
                  Available for Marketing Growth, Content Strategy, and Community Management
                  internships (hybrid / remote / Bengaluru). Let's connect and discuss how I can drive
                  engagement for your brand.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:suraiyach7@gmail.com"
                  className="inline-flex items-center gap-2 bg-[#262626] text-white text-xs font-black uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all duration-300 hover:bg-[#b35478] hover:shadow-lg no-underline"
                >
                  <Mail className="w-4 h-4" />
                  <span>suraiyach7@gmail.com</span>
                </a>

                <a
                  href="tel:8618507870"
                  className="inline-flex items-center gap-2 bg-[#fdf8f3] border border-[#262626]/20 text-[#262626] text-xs font-black uppercase tracking-[0.2em] px-6 py-4 rounded-full transition-all duration-300 hover:border-[#262626] no-underline"
                >
                  <Phone className="w-4 h-4" />
                  <span>+91 8618507870</span>
                </a>
              </div>
            </div>

            {/* Right 6 cols: Directory & Profiles */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-12">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] underline underline-offset-8 decoration-2 decoration-[#b35478] mb-8">
                  DIRECT CONTACT
                </h4>
                <ul className="space-y-4 list-none p-0 m-0 text-sm font-bold text-[#262626]">
                  <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#b35478]" />
                    <a
                      href="mailto:suraiyach7@gmail.com"
                      className="hover:text-[#b35478] transition-colors no-underline text-[#262626]"
                    >
                      suraiyach7@gmail.com
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#b35478]" />
                    <a
                      href="tel:8618507870"
                      className="hover:text-[#b35478] transition-colors no-underline text-[#262626]"
                    >
                      +91 8618507870
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Instagram className="w-4 h-4 text-[#b35478]" />
                    <a
                      href="https://instagram.com/surrayaa_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#b35478] transition-colors no-underline text-[#262626]"
                    >
                      @surrayaa_
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-[#262626]/70">
                    <Compass className="w-4 h-4 text-[#b35478]" />
                    <span>Bengaluru, Karnataka (BMSIT&amp;M)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] underline underline-offset-8 decoration-2 decoration-[#b35478] mb-8">
                  ATTACHMENTS &amp; LINKS
                </h4>
                <ul className="space-y-4 list-none p-0 m-0">
                  <li>
                    <a
                      href="./resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478] transition-colors no-underline flex items-center justify-between py-1 border-b border-[#262626]/10"
                    >
                      <span>Official Résumé (PDF)</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#b35478]" />
                    </a>
                  </li>
                  <li>
                    <button
                      onClick={() => setSelectedCert('udemy')}
                      className="w-full text-left text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478] transition-colors no-underline flex items-center justify-between py-1 border-b border-[#262626]/10 cursor-pointer"
                    >
                      <span>Udemy PM Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#b35478]" />
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setSelectedCert('uniathena')}
                      className="w-full text-left text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478] transition-colors no-underline flex items-center justify-between py-1 border-b border-[#262626]/10 cursor-pointer"
                    >
                      <span>Cambridge Marketing Cert</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#b35478]" />
                    </button>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/surrayaa_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478] transition-colors no-underline flex items-center justify-between py-1 border-b border-[#262626]/10"
                    >
                      <span>Instagram @surrayaa_</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#b35478]" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-[#262626]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[#262626]/50">
            <div>
              © {new Date().getFullYear()} SURAIYA C H • B.E. COMPUTER SCIENCE (BMSIT&amp;M) • ALL RIGHTS RESERVED
            </div>

            <div className="flex items-center gap-4">
              <span>BENGALURU, KARNATAKA</span>
              <span>•</span>
              <a href="#hero" className="hover:text-[#262626] transition-colors no-underline">
                BACK TO TOP ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* CERTIFICATE MODAL LIGHTBOX */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8 cursor-pointer animate-in fade-in duration-300"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl p-4 md:p-6 cursor-default"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/10">
              <div>
                <h4 className="font-bold text-lg text-[#262626]">
                  {selectedCert === 'udemy'
                    ? 'Become a Product Manager — Udemy'
                    : 'Basics of Digital Marketing — UniAthena / Cambridge CIQ'}
                </h4>
                <p className="text-xs text-gray-500">
                  {selectedCert === 'udemy'
                    ? 'Certificate ID: UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161'
                    : 'Blockchain ID: 4622-3917-8644'}
                </p>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-sm text-gray-700 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="w-full max-h-[75vh] overflow-auto rounded-lg border border-black/5 flex items-center justify-center bg-gray-50">
              <img
                src={
                  selectedCert === 'udemy'
                    ? './certificates/udemy_pm_certificate.jpg'
                    : './certificates/uniathena_marketing_certificate.jpg'
                }
                alt="Certificate View"
                className="w-full h-auto object-contain rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
