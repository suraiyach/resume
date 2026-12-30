#!/usr/bin/env python3
"""
generate_perfect_ats_resume.py
Generates an ATS-compliant, single-page, perfectly-aligned PDF resume for Suraiya C H.
Outputs to:
  - public/Suraiya_CH_Resume.pdf
  - public/resume.pdf
  - dist/Suraiya_CH_Resume.pdf
  - dist/resume.pdf
"""

import shutil
import pypdf
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle

def build_resume(output_path):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=32,
        leftMargin=32,
        topMargin=14,
        bottomMargin=12
    )

    story = []
    styles = getSampleStyleSheet()

    name_style = ParagraphStyle(
        'Name',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=16.5,
        leading=18.5,
        textColor=colors.HexColor('#0f172a'),
        alignment=1
    )

    title_style = ParagraphStyle(
        'RoleTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.0,
        leading=11,
        textColor=colors.HexColor('#9d174d'),
        alignment=1
    )

    contact_style = ParagraphStyle(
        'Contact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.7,
        leading=10,
        textColor=colors.HexColor('#334155'),
        alignment=1
    )

    section_head = ParagraphStyle(
        'SecHead',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.8,
        leading=10.5,
        textColor=colors.HexColor('#0f172a'),
        spaceBefore=0,
        spaceAfter=0
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.45,
        leading=9.1,
        textColor=colors.HexColor('#1e293b')
    )

    right_style = ParagraphStyle(
        'Right',
        parent=body_style,
        alignment=2
    )

    bullet_style = ParagraphStyle(
        'Bullet',
        parent=body_style,
        leftIndent=9,
        firstLineIndent=-9,
        spaceAfter=0.4
    )

    # 1. Header
    story.append(Paragraph('SURAIYA C H', name_style))
    story.append(Spacer(1, 1.5))
    story.append(Paragraph('Full-Stack Software Engineer | Product-Minded | AI &amp; Security Builder', title_style))
    story.append(Spacer(1, 1.5))
    story.append(Paragraph(
        'Bengaluru, India &nbsp;|&nbsp; +91 86185 07870 &nbsp;|&nbsp; suraiyach7@gmail.com &nbsp;|&nbsp; github.com/suraiyach &nbsp;|&nbsp; linkedin.com/in/suraiyach &nbsp;|&nbsp; resume-taupe-pi.vercel.app',
        contact_style
    ))
    story.append(Spacer(1, 3))
    story.append(HRFlowable(width='100%', thickness=0.9, color=colors.HexColor('#94a3b8'), spaceAfter=3))

    # Helper for Section Titles (width = 612 - 64 = 548)
    def make_section(title):
        t = Table(
            [[Paragraph(title.upper(), section_head)]],
            colWidths=[548]
        )
        t.setStyle(TableStyle([
            ('BOTTOMPADDING', (0,0), (-1,-1), 1),
            ('TOPPADDING', (0,0), (-1,-1), 1),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
            ('LINEBELOW', (0,0), (-1,-1), 0.7, colors.HexColor('#cbd5e1'))
        ]))
        return t

    # 2. Summary
    story.append(make_section('Summary'))
    story.append(Spacer(1, 2))
    story.append(Paragraph(
        'Computer Science &amp; Engineering undergraduate seeking a Software Engineering or Product internship at a high-growth startup. Ships full-stack products end to end across React/TypeScript frontends, FastAPI/Supabase backends, ML anomaly detection, and 3D/voice interfaces, paired with PRDs, RICE prioritization, funnel analytics, Cisco Ethical Hacker credentials, and 650+ solved algorithmic problems.',
        body_style
    ))
    story.append(Spacer(1, 3.5))

    # 3. Education
    story.append(make_section('Education'))
    story.append(Spacer(1, 2))
    edu_table = Table([
        [
            Paragraph('<b>BMS Institute of Technology &amp; Management (BMSIT&amp;M)</b> — Bengaluru, India', body_style),
            Paragraph('<b>2024 – 2028 (Expected)</b>', right_style)
        ],
        [
            Paragraph('B.E. in Computer Science &amp; Engineering &nbsp;|&nbsp; <i>Coursework:</i> Data Structures &amp; Algorithms, DBMS (SQL/PostgreSQL), Operating Systems, Computer Networks, Software Engineering, Design &amp; Analysis of Algorithms', body_style),
            Paragraph('', right_style)
        ]
    ], colWidths=[438, 110])
    edu_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0.4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.4),
    ]))
    story.append(edu_table)
    story.append(Spacer(1, 3.5))

    # 4. Technical Skills
    story.append(make_section('Technical Skills'))
    story.append(Spacer(1, 2))
    skills_data = [
        [Paragraph('<b>Languages:</b>', body_style), Paragraph('JavaScript (ES6+), TypeScript, Python, C++, SQL, HTML5, CSS3', body_style)],
        [Paragraph('<b>Frontend:</b>', body_style), Paragraph('React, Next.js, Tailwind CSS, Redux Toolkit, Three.js, WebGL / GLSL, Vite, Chart.js', body_style)],
        [Paragraph('<b>Backend &amp; APIs:</b>', body_style), Paragraph('Node.js, Express, FastAPI, REST API Design, JWT Authentication, Microservices', body_style)],
        [Paragraph('<b>Data &amp; Cloud:</b>', body_style), Paragraph('PostgreSQL, Supabase (Auth, Realtime, RLS), Redis, Docker, Git, GitHub Actions, AWS S3, Vercel', body_style)],
        [Paragraph('<b>AI / ML:</b>', body_style), Paragraph('Isolation Forest Anomaly Detection, NLP Embeddings, LLM Integration, Prompt-Driven Evaluation', body_style)],
        [Paragraph('<b>Security &amp; Network:</b>', body_style), Paragraph('Ethical Hacking, Vulnerability Assessment, TCP/IP, Cisco Packet Tracer, Zero-Trust Telemetry', body_style)],
        [Paragraph('<b>Product &amp; Growth:</b>', body_style), Paragraph('PRDs &amp; User Stories, RICE / MoSCoW, User Journey Mapping, Agile/Scrum, Google Analytics, Meta Professional Dashboard', body_style)],
    ]
    skills_table = Table(skills_data, colWidths=[100, 448])
    skills_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(skills_table)
    story.append(Spacer(1, 3.5))

    # 5. Projects
    story.append(make_section('Projects'))
    story.append(Spacer(1, 2))

    projects = [
        (
            'J.A.R.V.I.S. — Ambient 3D Voice Assistant',
            'React, Vite, Three.js, WebGL/GLSL, Claude',
            [
                'Engineered a voice-activated ambient intelligence system achieving sub-800 ms perceived response latency with a custom WebGL shader HUD, streaming audio pipeline, and headless local Claude Code bridge eliminating paid API dependencies.'
            ]
        ),
        (
            'Interview Coach — AI PM Interview Evaluator',
            'React, TypeScript, GenAI, Tailwind, Vercel (pm-interview-five.vercel.app)',
            [
                'Built full-stack PM evaluation platform scoring product-sense responses across a 5-dimension rubric (CIRCLES, analytical rigor, trade-offs, metric anchoring) with real-time AI feedback, Google APM/Stripe/Uber tracks, gap analysis, and PDF scorecards.'
            ]
        ),
        (
            'TraceX &amp; TraceX Sentinel — Zero-Trust Security &amp; Forensics Telemetry',
            'Python, FastAPI, Supabase, PostgreSQL, Chrome Extension',
            [
                'Built SIEM audit platform &amp; Chrome extension streaming telemetry to Supabase with RLS policies, Isolation Forest anomaly detection, and SHA-256 chain-of-custody; grouped 15-min sessions cutting false positives by 48% and breach triage latency by 68%.'
            ]
        ),
        (
            'Krypton Terminal — Crypto Market Intelligence Workspace',
            'React, TypeScript, FastAPI, Chart.js, CoinGecko API',
            [
                'Created high-frequency market dashboard with sub-second polling, candlestick charting, and algorithmic volatility alerts; optimized client state management architecture cutting unnecessary re-renders by 42% under heavy live-feed load.'
            ]
        ),
        (
            'DocuPulse — Clinical &amp; Patient Workflow Engine',
            'Next.js, TypeScript, PostgreSQL, AWS S3, Tailwind',
            [
                'Developed clinical operations system managing patient scheduling, digital records, doctor workflows, and role-based access control (RBAC), with an automated triage algorithm reducing simulated clinic wait times by 35%.'
            ]
        ),
        (
            'Cognitive Fuzzer — Adaptive Security Fuzzing Framework',
            'Python, FastAPI, SQLite, Chart.js, ReportLab, Slack API',
            [
                'Built feedback-driven fuzzing platform combining a 5-strategy mutation engine, UCB1 + epsilon-greedy bandit selector, and SHA-256 deduplicated corpus with FastAPI/SQLAlchemy/SQLite persistence, live Chart.js dashboard, PDF/JSON/CSV/HTML reports, and Slack webhook alerts (github.com/suraiyach/Cognitive-Fuzzer).'
            ]
        ),
        (
            'AI Legal &amp; Compliance Clause Analyzer',
            'React, Python, FastAPI, NLP Embeddings, PostgreSQL',
            [
                'Implemented automated contract audit pipeline extracting liability and indemnity clauses from 50+ page documents via vector similarity embeddings and risk-scoring classifiers, accelerating contract reviews 4x.'
            ]
        ),
        (
            'Stand-In — AI Delegate for Google Meet (Fork)',
            'TypeScript, Chrome MV3, Hono, Web Audio API, Gemini Live API, Vitest',
            [
                'Forked &amp; validated caption-driven Google Meet AI delegate (github.com/suraiyach/The_citadel_of_meet; upstream: Sambhram1) featuring getUserMedia Web Audio mic switching, single-use ephemeral Gemini tokens, chrome-extension:// origin checks, local PDF parsing (unpdf), and incremental meeting memory; verified 74 Vitest unit tests &amp; strict TypeScript build.'
            ]
        )
    ]

    for title, tech, bullets in projects:
        p_head = Table([
            [Paragraph(f'<b>{title}</b> &nbsp;|&nbsp; <i>{tech}</i>', body_style)]
        ], colWidths=[548])
        p_head.setStyle(TableStyle([
            ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
            ('TOPPADDING', (0,0), (-1,-1), 0.3),
            ('BOTTOMPADDING', (0,0), (-1,-1), 0.2),
        ]))
        story.append(p_head)
        for b in bullets:
            story.append(Paragraph(f'• {b}', bullet_style))
        story.append(Spacer(1, 1.5))

    story.append(Spacer(1, 2))

    # 6. Certifications
    story.append(make_section('Certifications'))
    story.append(Spacer(1, 2))
    certs = [
        '<b>Ethical Hacker</b> &amp; <b>Cisco Packet Tracer (Getting Started; Exploring Networking)</b> — Cisco Networking Academy (Nov 2026 | IDs: fa3cff5b-5aa0-4d35-8fac-9a1e28ce8448, 4c88d889-5c16-4377-8019-6d2a45e3893f, 327c1c87-2671-4649-9678-25fd80835ec8)',
        '<b>Meta Full Stack Software Developer Specialization</b> (Meta / Coursera: React, Node.js, REST APIs, Databases) &amp; <b>Digital Marketing</b> (UniAthena &amp; Cambridge International Qualifications)',
        '<b>Product Management</b> — Udemy: <i>Become a Product Manager</i> (13 hrs, UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161) &amp; <i>Product Management Masterclass</i> (30.5 hrs, UC-3b56a42a-a006-4447-b8f9-4673322ecf2c)'
    ]
    for c in certs:
        story.append(Paragraph(f'• {c}', bullet_style))

    story.append(Spacer(1, 3))

    # 7. Leadership & Achievements
    story.append(make_section('Leadership &amp; Achievements'))
    story.append(Spacer(1, 2))
    honors = [
        '<b>Team Captain, Karnataka State (21st Sub-Junior National Championships, TWFI):</b> Directed team strategy and morale at national competition at age 14.',
        '<b>Algorithmic Problem Solving:</b> Solved 650+ challenges across data structures, graph theory, and dynamic programming.',
        '<b>Toastmasters International &amp; Community Builder (@surrayaa_):</b> Active Toastmasters member training in impromptu speaking &amp; feedback; grew organic audience via Meta Professional Dashboard analytics.'
    ]
    for h in honors:
        story.append(Paragraph(f'• {h}', bullet_style))

    doc.build(story)

    reader = pypdf.PdfReader(output_path)
    print(f'Successfully built {output_path} (Pages: {len(reader.pages)})')

if __name__ == '__main__':
    build_resume('public/Suraiya_CH_Resume.pdf')
    shutil.copy('public/Suraiya_CH_Resume.pdf', 'public/resume.pdf')
    try:
        shutil.copy('public/Suraiya_CH_Resume.pdf', 'dist/Suraiya_CH_Resume.pdf')
        shutil.copy('public/Suraiya_CH_Resume.pdf', 'dist/resume.pdf')
    except Exception:
        pass
