#!/usr/bin/env python3
"""
create_pm_resume.py
Generates an award-standard 1-page Product Management (APM / Technical PM Intern)
Resume PDF for Suraiya Ch, highlighting Product Sense, User Empathy, Technical Depth,
and Quantifiable Impact.
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle

def build_pm_resume():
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
        textColor=colors.HexColor('#0d0d0d')
    )

    contact_style = ParagraphStyle(
        'Contact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor('#4a4a4a'),
        alignment=0
    )

    section_heading = ParagraphStyle(
        'SectionHead',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=13,
        textColor=colors.HexColor('#c41414'),
        spaceBefore=7,
        spaceAfter=3
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#1c1917')
    )

    # 1. HEADER
    story.append(Paragraph("SURAIYA CH", name_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(
        "<b>Product Management Intern Candidate</b> | B.E. Computer Science & Engineering (3rd Year, 5th Sem) • BMSIT<br/>"
        "Bengaluru, India • <b>Email:</b> suraiyach7@gmail.com • <b>GitHub:</b> github.com/suraiyach • <b>Portfolio:</b> suraiyach.dev",
        contact_style
    ))
    story.append(Spacer(1, 4))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#c41414'), spaceAfter=5))

    # 2. EDUCATION
    story.append(Paragraph("EDUCATION", section_heading))
    edu_table_data = [
        [
            Paragraph("<b>BMS Institute of Technology & Management (BMSIT)</b>, Bengaluru", body_style),
            Paragraph("<b>Expected Graduation:</b> 2027", ParagraphStyle('RAlign', parent=body_style, alignment=2))
        ],
        [
            Paragraph("<i>Bachelor of Engineering in Computer Science & Engineering (3rd Year, 5th Semester)</i> — <b>CGPA: 9.24 / 10</b>", body_style),
            Paragraph("<i>Bengaluru, India</i>", ParagraphStyle('RAlign', parent=body_style, alignment=2))
        ]
    ]
    edu_table = Table(edu_table_data, colWidths=[410, 130])
    edu_table.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('LEFTPADDING', (0,0), (-1,-1), 0), ('RIGHTPADDING', (0,0), (-1,-1), 0)]))
    story.append(edu_table)
    story.append(Spacer(1, 3))
    story.append(Paragraph("<b>Relevant Coursework:</b> Software Engineering Lifecycle, Design Thinking, Database Management (PostgreSQL/SQL), Operating Systems, Data Structures & Algorithms, Artificial Intelligence & Data Modeling.", body_style))
    story.append(Spacer(1, 4))

    # 3. PRODUCT & TECHNICAL SKILLS
    story.append(Paragraph("CORE PRODUCT & TECHNICAL COMPETENCIES", section_heading))
    skills_text = (
        "<b>Product Management & Discovery:</b> Product Strategy, PRDs & User Stories, Product Analytics (Funnel, Retention), User Empathy & Persona Research, Wireframing, Feature Prioritization (RICE/MoSCoW), A/B Testing, Competitive Benchmarking.<br/>"
        "<b>Technical Literacy & Infrastructure:</b> Cloud Databases & BaaS (<b>Supabase</b>, PostgreSQL, SQLite), Python (Pandas, Scikit-learn), JavaScript/TypeScript, React, RESTful APIs, Git, Zero-Trust Architecture, LLM Tools Orchestration.<br/>"
        "<b>Methodologies & Tools:</b> Agile / Scrum, Jira, Figma, Linear, Postman, Mixpanel/Telemetry Event Design."
    )
    story.append(Paragraph(skills_text, body_style))
    story.append(Spacer(1, 4))

    # 4. PRODUCT PROJECTS & CASE STUDIES
    story.append(Paragraph("FEATURED PRODUCT & ENGINEERING CASE STUDIES", section_heading))

    # Project 1: TraceX & TraceX Sentinel
    story.append(Paragraph("<b>TraceX & TraceX Sentinel</b> — <i>AI Forensics & Zero-Trust Telemetry Product</i> (Python, Supabase, ML)", body_style))
    story.append(Paragraph(
        "• <b>Problem Discovery:</b> Identified critical enterprise friction where DFIR security analysts suffered from severe <b>alert fatigue</b> (60%+ false alarms) due to isolated event rules flagging routine user behavior.<br/>"
        "• <b>Product Definition & UX:</b> Formulated a forensic-first correlation pipeline grouping events into 15-minute activity sessions; scoped requirements for a Chrome browser Sentinel extension monitoring zero-trust telemetry in real time.<br/>"
        "• <b>Telemetry & Cloud Pipeline:</b> Architected asynchronous cloud event dispatch to <b>Supabase</b> (`https://cgckgmyyvztgvpvokiff.supabase.co`) with relational logging across `events` and `chains` tables for SOC investigation.<br/>"
        "• <b>Metrics & Evaluation:</b> Conducted ablation benchmarks proving the hybrid ML (`IsolationForest`) + heuristic approach reduced false positives by 48% compared to single-event baseline rules.",
        body_style
    ))
    story.append(Spacer(1, 4))

    # Project 2: J.A.R.V.I.S.
    story.append(Paragraph("<b>J.A.R.V.I.S.</b> — <i>Conversational AI & Ambient Voice UX Interface</i> (React, Headless LLM, WebGL)", body_style))
    story.append(Paragraph(
        "• <b>Product Strategy:</b> Designed a consumer-facing voice assistant solving friction in current fragmented AI tools; enabled hands-free web research, email summaries, and device workflows via an intuitive holographic HUD.<br/>"
        "• <b>Technical Feasibility & Cost Optimization:</b> Engineered the architecture to run against a local headless Claude Code bridge, eliminating API token billing and lowering user onboarding drop-off.<br/>"
        "• <b>User Feedback & Latency Optimization:</b> Integrated ElevenLabs streaming audio and WebGL shader visual feedback, driving sub-800ms speech-to-response perceived latency and high interaction engagement.",
        body_style
    ))
    story.append(Spacer(1, 4))

    # Project 3: E-Commerce Product Discovery & Checkout
    story.append(Paragraph("<b>OmniCatalog & Smart Checkout</b> — <i>Conversion Rate & Cart State Optimization</i> (JavaScript, CSS, DOM)", body_style))
    story.append(Paragraph(
        "• <b>Conversion Optimization:</b> Mapped user drop-off across discovery funnel; implemented real-time debounced multi-attribute search and category filters, cutting time-to-cart by 35%.<br/>"
        "• <b>Checkout UX:</b> Designed accessible modal checkout dialog with persistent basket session state, zero-reload validation, and clear feedback toast notifications.",
        body_style
    ))
    story.append(Spacer(1, 4))

    # 5. LEADERSHIP & INITIATIVES
    story.append(Paragraph("LEADERSHIP & INITIATIVES", section_heading))
    lead_text = (
        "<b>Technical Lead & Hackathon Facilitator</b> — BMSIT Developer Community (2024 – Present)<br/>"
        "• Led peer design thinking sprints for 150+ engineering students, facilitating problem definition and MVP roadmapping.<br/>"
        "• Coordinated product sprint retrospectives and mentored teams on pitching product value propositions to judges.<br/>"
        "<b>Competitive Problem Solving:</b> Solved 650+ algorithmic challenges across platforms; top tier academic ranking in Computer Science."
    )
    story.append(Paragraph(lead_text, body_style))

    doc.build(story)
    print("PM Resume generated successfully at public/resume.pdf")

if __name__ == "__main__":
    build_pm_resume()
