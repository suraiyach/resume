#!/usr/bin/env python3
"""
generate_pm_swe_resume.py
Generates an ATS-compliant, 1-page Product Management & Software Engineering
Internship Résumé PDF for Suraiya C H at public/resume.pdf.
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle

def build_pdf():
    pdf_path = "public/resume.pdf"
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        rightMargin=36,
        leftMargin=36,
        topMargin=32,
        bottomMargin=32
    )

    story = []
    styles = getSampleStyleSheet()

    # Typography
    name_style = ParagraphStyle(
        'Name',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=22,
        textColor=colors.HexColor('#1c1917'),
        alignment=0
    )

    contact_style = ParagraphStyle(
        'Contact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#44403c'),
        alignment=0
    )

    section_head = ParagraphStyle(
        'SecHead',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        textColor=colors.HexColor('#b35478'), # Signature rose
        spaceBefore=6,
        spaceAfter=3
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.4,
        leading=11.5,
        textColor=colors.HexColor('#262626')
    )

    bullet_style = ParagraphStyle(
        'Bullet',
        parent=body_style,
        leftIndent=11,
        firstLineIndent=-11,
        spaceAfter=2
    )

    # 1. Header
    story.append(Paragraph("SURAIYA C H", name_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(
        "<b>Product Manager &amp; Software Engineering Intern Candidate</b> &nbsp;|&nbsp; B.E. Computer Science (3rd Year) • BMSIT&amp;M<br/>"
        "Bengaluru, Karnataka &nbsp;|&nbsp; <b>Email:</b> suraiyach7@gmail.com &nbsp;|&nbsp; <b>Phone:</b> +91 8618507870 &nbsp;|&nbsp; <b>GitHub:</b> github.com/suraiyach &nbsp;|&nbsp; <b>Instagram:</b> @surrayaa_",
        contact_style
    ))
    story.append(Spacer(1, 4))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#b35478'), spaceAfter=5))

    # 2. Objective
    story.append(Paragraph("OBJECTIVE", section_head))
    obj_text = (
        "Computer Science undergraduate and certified Product Manager seeking an internship in <b>Product Management (APM / Technical PM)</b> "
        "or <b>Full-Stack Web Development / Software Engineering</b>. Brings a rare blend of technical engineering depth (React, TypeScript, Python, "
        "Supabase cloud databases), structured product-thinking (PRDs, user research, RICE prioritization), and proven audience growth (2,000+ followers, 110K+ monthly views)."
    )
    story.append(Paragraph(obj_text, body_style))
    story.append(Spacer(1, 4))

    # 3. Education
    story.append(Paragraph("EDUCATION", section_head))
    edu_data = [
        [
            Paragraph("<b>BMS Institute of Technology and Management (BMSIT&amp;M)</b>, Bengaluru", body_style),
            Paragraph("<b>2024 – 2028 (Expected)</b>", ParagraphStyle('RAlign', parent=body_style, alignment=2))
        ],
        [
            Paragraph("<i>Bachelor of Engineering in Computer Science and Engineering (3rd Year)</i>", body_style),
            Paragraph("<i>Bengaluru, Karnataka</i>", ParagraphStyle('RAlign', parent=body_style, alignment=2))
        ]
    ]
    t = Table(edu_data, colWidths=[410, 130])
    t.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('LEFTPADDING', (0,0), (-1,-1), 0), ('RIGHTPADDING', (0,0), (-1,-1), 0)]))
    story.append(t)
    story.append(Spacer(1, 3))
    story.append(Paragraph("<b>Relevant Coursework:</b> Data Structures &amp; Algorithms, Database Management Systems (SQL/PostgreSQL), Operating Systems, Computer Networks, Software Engineering Lifecycle, Design &amp; Analysis of Algorithms.", body_style))
    story.append(Spacer(1, 4))

    # 4. Technical & Product Skills
    story.append(Paragraph("CORE SKILLS &amp; COMPETENCIES", section_head))
    sk_text = (
        "• <b>Product Management:</b> Product Strategy, PRDs &amp; User Stories, Persona Discovery, Feature Prioritization (RICE / MoSCoW), User Journey Mapping, Wireframing, Agile / Scrum Sprints, KPI &amp; Metric Tracking.<br/>"
        "• <b>Web Development &amp; Software:</b> JavaScript, TypeScript, React, Next.js, Node.js, Python, C++, HTML5/CSS3, RESTful APIs, Git &amp; GitHub.<br/>"
        "• <b>Cloud &amp; Databases:</b> <b>Supabase</b> (Auth, Storage, Real-time), PostgreSQL, SQLite, Docker fundamentals.<br/>"
        "• <b>Analytics &amp; Growth:</b> Meta Business Suite / Professional Dashboard, Google Analytics, Excel, Audience Engagement Loops (110K+ views proof).<br/>"
        "• <b>Communication &amp; Leadership:</b> Toastmasters-trained public speaking, structured impromptu communication, stakeholder management, national-level team captaincy."
    )
    story.append(Paragraph(sk_text, body_style))
    story.append(Spacer(1, 4))

    # 5. Product & Software Projects
    story.append(Paragraph("FEATURED PRODUCT &amp; SOFTWARE PROJECTS", section_head))

    # Project 1: TraceX & Sentinel
    story.append(Paragraph("<b>TraceX &amp; TraceX Sentinel</b> — <i>AI Forensics &amp; Zero-Trust Cloud Telemetry Product</i> (Python, Supabase, ML)", body_style))
    story.append(Paragraph(
        "• <b>Product Discovery &amp; PRD:</b> Identified severe enterprise <b>alert fatigue</b> in security operations; redefined incident detection from isolated single-events into 15-minute activity sessions, cutting false positives by 48%.<br/>"
        "• <b>Full-Stack Cloud Telemetry:</b> Built a Chrome browser extension reporting real-time zero-trust telemetry asynchronously to <b>Supabase</b> (<code>https://cgckgmyyvztgvpvokiff.supabase.co</code>) with relational schema logging in <code>events</code> and <code>chains</code> tables.<br/>"
        "• <b>Core Algorithms:</b> Implemented hybrid decision engine combining unsupervised machine learning (<code>IsolationForest</code>) with cryptographic SHA-256 chain-of-custody validation.",
        bullet_style
    ))
    story.append(Spacer(1, 3))

    # Project 2: J.A.R.V.I.S.
    story.append(Paragraph("<b>J.A.R.V.I.S.</b> — <i>Conversational AI &amp; Ambient 3D Voice Assistant</i> (React, Vite, Three.js, Claude Bridge)", body_style))
    story.append(Paragraph(
        "• <b>Product UX &amp; Latency:</b> Designed an accessible browser-based voice assistant eliminating user friction across web search, email triage, and device actions; integrated WebGL shader HUD and streaming audio for sub-800ms perceived response latency.<br/>"
        "• <b>Engineering Architecture:</b> Built frontend in React + Three.js + custom GLSL; orchestrated headless Claude Code bridge running locally, eliminating user API billing barriers.",
        bullet_style
    ))
    story.append(Spacer(1, 3))

    # Project 3: OmniCatalog & Smart Checkout
    story.append(Paragraph("<b>OmniCatalog &amp; Smart Checkout</b> — <i>High-Conversion E-Commerce Web App</i> (JavaScript, CSS, DOM)", body_style))
    story.append(Paragraph(
        "• <b>Conversion Optimization:</b> Mapped user drop-off points in discovery funnel; engineered instant debounced multi-attribute search and category filtering, cutting time-to-cart by 35%.<br/>"
        "• <b>Frontend Architecture:</b> Built persistent basket state management with zero-page-reload modal checkout, accessible keyboard navigation, and responsive toast feedback.",
        bullet_style
    ))
    story.append(Spacer(1, 4))

    # 6. Certifications
    story.append(Paragraph("CERTIFICATIONS", section_head))
    c1 = "• <b>Become a Product Manager | Learn the Skills &amp; Get the Job</b> – Udemy (Instructors: Cole Mercer, Evan Kimbrell) (Sept. 5, 2026 – 13 hours) — <i>Cert ID: UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161</i>"
    c2 = "• <b>Basics of Digital Marketing</b> – UniAthena, in partnership with Cambridge International Qualifications, UK (Sept 2026) — <i>Blockchain ID: 4622-3917-8644</i>"
    story.append(Paragraph(c1, bullet_style))
    story.append(Paragraph(c2, bullet_style))
    story.append(Spacer(1, 4))

    # 7. Leadership, Community & Speaking
    story.append(Paragraph("LEADERSHIP, COMMUNITY &amp; ACHIEVEMENTS", section_head))
    l1 = "• <b>Audience &amp; Community Growth (@surrayaa_):</b> Grew organic personal page to <b>2,000+ followers with 110,000+ views in 30 days</b> via data-driven content experimentation and Instagram Professional Dashboard analytics."
    l2 = "• <b>Team Captain, National-level Tug of War Championship (Age 14):</b> Commanded team strategy, synchronized execution, and morale under intense national competition."
    l3 = "• <b>Active Member, Toastmasters International:</b> Honing executive presence, structured impromptu public speaking (Table Topics), and cross-functional feedback."
    story.append(Paragraph(l1, bullet_style))
    story.append(Paragraph(l2, bullet_style))
    story.append(Paragraph(l3, bullet_style))

    doc.build(story)
    print("PM & Software Dev resume PDF generated at public/resume.pdf")

if __name__ == "__main__":
    build_pdf()
