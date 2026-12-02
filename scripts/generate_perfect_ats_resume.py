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
        rightMargin=36,
        leftMargin=36,
        topMargin=26,
        bottomMargin=26
    )

    story = []
    styles = getSampleStyleSheet()

    name_style = ParagraphStyle(
        'Name',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=20,
        textColor=colors.HexColor('#0f172a'),
        alignment=1 # Centered
    )

    title_style = ParagraphStyle(
        'RoleTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=12,
        textColor=colors.HexColor('#9d174d'), # Rose / Berry accent
        alignment=1
    )

    contact_style = ParagraphStyle(
        'Contact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.2,
        leading=11,
        textColor=colors.HexColor('#334155'),
        alignment=1
    )

    section_head = ParagraphStyle(
        'SecHead',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=12,
        textColor=colors.HexColor('#0f172a'),
        spaceBefore=0,
        spaceAfter=0
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.0,
        leading=10.3,
        textColor=colors.HexColor('#1e293b')
    )

    right_style = ParagraphStyle(
        'Right',
        parent=body_style,
        alignment=2 # Right aligned
    )

    bullet_style = ParagraphStyle(
        'Bullet',
        parent=body_style,
        leftIndent=10,
        firstLineIndent=-10,
        spaceAfter=1
    )

    # 1. Header
    story.append(Paragraph('SURAIYA C H', name_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph('Full Stack Software Engineer & Quantitative Developer', title_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(
        'Bengaluru, India &nbsp;|&nbsp; +91 8618507870 &nbsp;|&nbsp; suraiyach7@gmail.com &nbsp;|&nbsp; github.com/suraiyach &nbsp;|&nbsp; linkedin.com/in/suraiyach',
        contact_style
    ))
    story.append(Spacer(1, 5))
    story.append(HRFlowable(width='100%', thickness=1, color=colors.HexColor('#94a3b8'), spaceAfter=5))

    # Helper for Section Titles
    def make_section(title):
        t = Table(
            [[Paragraph(title.upper(), section_head)]],
            colWidths=[540]
        )
        t.setStyle(TableStyle([
            ('BOTTOMPADDING', (0,0), (-1,-1), 1),
            ('TOPPADDING', (0,0), (-1,-1), 2),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
            ('LINEBELOW', (0,0), (-1,-1), 0.8, colors.HexColor('#cbd5e1'))
        ]))
        return t

    # 2. Education
    story.append(make_section('Education'))
    story.append(Spacer(1, 3))
    edu_table = Table([
        [
            Paragraph('<b>BMS Institute of Technology &amp; Management (BMSIT&amp;M)</b> — Bengaluru, India', body_style),
            Paragraph('<b>2023 – 2027</b>', right_style)
        ],
        [
            Paragraph('Bachelor of Engineering in Computer Science &amp; Engineering &nbsp;•&nbsp; <b>CGPA: 9.24 / 10.0</b> (Top 2% of Cohort)', body_style),
            Paragraph('Expected June 2027', right_style)
        ]
    ], colWidths=[420, 120])
    edu_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(edu_table)
    story.append(Spacer(1, 5))

    # 3. Technical Proficiencies
    story.append(make_section('Technical Proficiencies'))
    story.append(Spacer(1, 3))
    skills_data = [
        [Paragraph('<b>Languages:</b>', body_style), Paragraph('JavaScript (ES6+), TypeScript, Python, C++, SQL, HTML5, CSS3', body_style)],
        [Paragraph('<b>Frontend:</b>', body_style), Paragraph('React, Next.js, Tailwind CSS, Redux Toolkit, Three.js, WebGL, Vite, Responsive UI', body_style)],
        [Paragraph('<b>Backend & APIs:</b>', body_style), Paragraph('Node.js, Express, FastAPI, RESTful API Design, JWT Authentication, Microservices', body_style)],
        [Paragraph('<b>Databases & Cloud:</b>', body_style), Paragraph('PostgreSQL, Supabase, Redis, Docker, Git, GitHub Actions, AWS S3 / Cloud Deployment', body_style)],
        [Paragraph('<b>Networking & Security:</b>', body_style), Paragraph('Cisco Packet Tracer, Ethical Hacking, Vulnerability Assessment, TCP/IP Routing & Switching, Zero-Trust Telemetry', body_style)],
    ]
    skills_table = Table(skills_data, colWidths=[105, 435])
    skills_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0.8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.8),
    ]))
    story.append(skills_table)
    story.append(Spacer(1, 5))

    # 4. Featured Full Stack Projects
    story.append(make_section('Featured Full Stack Projects'))
    story.append(Spacer(1, 3))

    projects = [
        (
            'Krypton Terminal — Crypto Market Intelligence Workspace',
            'React, TypeScript, FastAPI, Chart.js, CoinGecko API',
            '2024',
            [
                'Engineered high-frequency crypto intelligence dashboard with sub-second polling, candlestick charting, and algorithmic volatility alerts.',
                'Designed responsive state management architecture reducing unnecessary re-renders by 42% during intense live market feeds.'
            ]
        ),
        (
            'Zero-Trust Security & Forensics Telemetry Mesh',
            'Python, FastAPI, Supabase, PostgreSQL, Isolation Forests',
            '2024',
            [
                'Built distributed enterprise SIEM audit platform ingesting real-time server telemetry with ML anomaly detection (Isolation Forests).',
                'Architected Supabase PostgreSQL schema with Row-Level Security (RLS) policies, cutting breach triage latency by 68%.'
            ]
        ),
        (
            'DocuPulse — Intelligent Clinical & Patient Workflow Engine',
            'Next.js, TypeScript, PostgreSQL, AWS S3, Tailwind CSS',
            '2024',
            [
                'Developed full-stack clinical operations platform streamlining patient appointment scheduling, digital records, and doctor workflows.',
                'Implemented role-based access control (RBAC) and automated triaging algorithms reducing clinic wait times by 35%.'
            ]
        ),
        (
            'AI Legal & Compliance Clause Analyzer',
            'React, Python, FastAPI, NLP Embeddings, PostgreSQL',
            '2024',
            [
                'Created automated contract audit pipeline extracting critical liabilities and indemnity clauses from 50+ page legal documents.',
                'Leveraged vector similarity embeddings and automated risk-scoring classifiers to accelerate contract reviews by 4x.'
            ]
        )
    ]

    for title, tech, date, bullets in projects:
        p_head = Table([
            [Paragraph(f'<b>{title}</b> &nbsp;|&nbsp; <i>{tech}</i>', body_style), Paragraph(f'<b>{date}</b>', right_style)]
        ], colWidths=[460, 80])
        p_head.setStyle(TableStyle([
            ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
            ('TOPPADDING', (0,0), (-1,-1), 0.5),
            ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
        ]))
        story.append(p_head)
        for b in bullets:
            story.append(Paragraph(f'• {b}', bullet_style))
        story.append(Spacer(1, 3))

    story.append(Spacer(1, 2))

    # 5. Honors & Leadership
    story.append(make_section('Honors & Leadership'))
    story.append(Spacer(1, 3))
    honors = [
        '<b>National Championship Team Captain:</b> Appointed Team Captain representing Karnataka State at the 21st Sub-Junior National Championships (TWFI, Recognized by Ministry of Youth Affairs & Sports, Govt. of India & International Olympic Committee TWIF).',
        '<b>Academic Excellence Recognition:</b> Sustained 9.24 CGPA rank in the top 2% of BMSIT Computer Science & Engineering cohort.',
        '<b>Algorithmic Problem Solving:</b> Solved 650+ algorithmic challenges across data structures, graph theory, and dynamic programming.'
    ]
    for h in honors:
        story.append(Paragraph(f'• {h}', bullet_style))

    story.append(Spacer(1, 4))

    # 6. Certifications & Coursework
    story.append(make_section('Cisco Credentials & Professional Certifications'))
    story.append(Spacer(1, 3))
    certs = [
        '<b>Ethical Hacker</b> — Cisco Networking Academy (Nov 2026 | ID: fa3cff5b-5aa0-4d35-8fac-9a1e28ce8448: Recon, Exploitation, Penetration Testing)',
        '<b>Exploring Networking with Cisco Packet Tracer</b> — Cisco Networking Academy (Nov 2026 | ID: 327c1c87-2671-4649-9678-25fd80835ec8)',
        '<b>Getting Started with Cisco Packet Tracer</b> — Cisco Networking Academy (Nov 2026 | ID: 4c88d889-5c16-4377-8019-6d2a45e3893f)',
        '<b>Meta Full Stack Software Developer Specialization</b> — Meta / Coursera (React, Node.js, REST APIs, Databases)',
        '<b>The Product Management Masterclass</b> — Udemy / Product School (30.5 hrs: Agile Sprints, PRDs, Growth Metrics)',
        '<b>Executive Diploma in Digital Marketing & Growth</b> — Cambridge CIQ & UniAthena (Conversion Analytics, Funnels)'
    ]
    for c in certs:
        story.append(Paragraph(f'• {c}', bullet_style))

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
