#!/usr/bin/env python3
"""
generate_exact_resume_pdf.py
Compiles Suraiya C H's exact resume into an ATS-friendly, professional PDF at public/resume.pdf.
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
        rightMargin=40,
        leftMargin=40,
        topMargin=36,
        bottomMargin=36
    )

    story = []
    styles = getSampleStyleSheet()

    # Custom typography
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
        fontSize=9,
        leading=13,
        textColor=colors.HexColor('#44403c'),
        alignment=0
    )

    section_head = ParagraphStyle(
        'SecHead',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        textColor=colors.HexColor('#b35478'), # Deep rose accent
        spaceBefore=7,
        spaceAfter=3
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.8,
        leading=12,
        textColor=colors.HexColor('#262626')
    )

    bullet_style = ParagraphStyle(
        'Bullet',
        parent=body_style,
        leftIndent=12,
        firstLineIndent=-12,
        spaceAfter=2
    )

    # 1. Header
    story.append(Paragraph("SURAIYA C H", name_style))
    story.append(Spacer(1, 3))
    story.append(Paragraph(
        "suraiyach7@gmail.com &nbsp;|&nbsp; +91 8618507870 &nbsp;|&nbsp; Bengaluru, Karnataka &nbsp;|&nbsp; Instagram: <b>@surrayaa_</b>",
        contact_style
    ))
    story.append(Spacer(1, 4))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#b35478'), spaceAfter=5))

    # 2. Objective
    story.append(Paragraph("OBJECTIVE", section_head))
    obj_text = (
        "Computer Science undergraduate and certified in Digital Marketing and Product Management, "
        "seeking a <b>Marketing Growth &amp; Community Internship</b> (hybrid/remote). "
        "Brings hands-on experience growing a <b>2,000+ follower Instagram page to 110K+ monthly views</b>, "
        "paired with strong communication and leadership skills to build and engage online communities."
    )
    story.append(Paragraph(obj_text, body_style))
    story.append(Spacer(1, 4))

    # 3. Education
    story.append(Paragraph("EDUCATION", section_head))
    edu_data = [
        [
            Paragraph("<b>BMS Institute of Technology and Management (BMSIT&M)</b>, Bengaluru", body_style),
            Paragraph("<b>2024 – 2028 (Expected)</b>", ParagraphStyle('RAlign', parent=body_style, alignment=2))
        ],
        [
            Paragraph("<i>B.E. in Computer Science and Engineering (3rd Year)</i>", body_style),
            Paragraph("<i>Bengaluru, India</i>", ParagraphStyle('RAlign', parent=body_style, alignment=2))
        ]
    ]
    t = Table(edu_data, colWidths=[400, 132])
    t.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('LEFTPADDING', (0,0), (-1,-1), 0), ('RIGHTPADDING', (0,0), (-1,-1), 0)]))
    story.append(t)
    story.append(Spacer(1, 4))

    # 4. Certifications
    story.append(Paragraph("CERTIFICATIONS", section_head))
    c1 = "• <b>Basics of Digital Marketing</b> – UniAthena, in partnership with Cambridge International Qualifications (CIQ), UK (Sept 2026) — <i>Blockchain ID: 4622-3917-8644</i>"
    c2 = "• <b>Become a Product Manager | Learn the Skills &amp; Get the Job</b> – Udemy (Instructors: Cole Mercer, Evan Kimbrell) (Sept 2026 – 13 hours) — <i>Cert: UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161</i>"
    story.append(Paragraph(c1, bullet_style))
    story.append(Paragraph(c2, bullet_style))
    story.append(Spacer(1, 4))

    # 5. Social Media & Community Growth
    story.append(Paragraph("SOCIAL MEDIA & COMMUNITY GROWTH", section_head))
    sm1 = "• <b>Creator &amp; Strategist, Instagram (@surrayaa_):</b> Grew organic community to <b>2,000+ followers with 110,000+ views in 30 days</b>, managed and analyzed end-to-end via Instagram's Professional Dashboard."
    sm2 = "• <b>End-to-End Content Lifecycle:</b> Conceptualize, shoot, script, and edit short-form video (lifestyle / fashion / reels); analyze view completion rates and engagement metrics to optimize posting schedules and content hooks."
    sm3 = "• <b>Community Engagement:</b> Actively foster audience loyalty through responsive interactive stories, polls, and direct messaging, achieving high repeat engagement."
    story.append(Paragraph(sm1, bullet_style))
    story.append(Paragraph(sm2, bullet_style))
    story.append(Paragraph(sm3, bullet_style))
    story.append(Spacer(1, 4))

    # 6. Leadership & Achievements
    story.append(Paragraph("LEADERSHIP & ACHIEVEMENTS", section_head))
    l1 = "• <b>Team Captain, National-level Tug of War Championship (Age 14):</b> Led team strategy, synchronized execution, and morale under intense competitive pressure at the national level."
    l2 = "• <b>Active Member, Toastmasters International:</b> Honing public speaking, structured impromptu storytelling, and constructive evaluation in a global peer-feedback environment."
    story.append(Paragraph(l1, bullet_style))
    story.append(Paragraph(l2, bullet_style))
    story.append(Spacer(1, 4))

    # 7. Relevant Skills
    story.append(Paragraph("RELEVANT SKILLS", section_head))
    sk1 = "• <b>Growth &amp; Content:</b> Short-form video production (Reels), Copywriting, Hook Strategy, Community Growth &amp; Engagement (Instagram, Discord, WhatsApp)."
    sk2 = "• <b>Analytics &amp; Data:</b> Social Media Analytics, Instagram Insights, Meta Professional Dashboard, Google Analytics, MS Excel, A/B Content Testing."
    sk3 = "• <b>Marketing &amp; Product Thinking:</b> Multi-channel targeting, customer journey mapping, user needs discovery, feature prioritization, RICE scoring, product specs."
    sk4 = "• <b>Creative &amp; Technical Tools:</b> Canva, Meta Business Suite, Video Editing Tools, Computer Science problem-solving mindset."
    story.append(Paragraph(sk1, bullet_style))
    story.append(Paragraph(sk2, bullet_style))
    story.append(Paragraph(sk3, bullet_style))
    story.append(Paragraph(sk4, bullet_style))
    story.append(Spacer(1, 4))

    # 8. Why Me
    story.append(Paragraph("WHY ME", section_head))
    why_text = (
        "A rare mix for a growth &amp; community role: hands-on proof of building a real audience (<b>2,000+ followers, 110K+ monthly views</b>) "
        "backed by formal training in digital marketing and product thinking, plus leadership and communication skills sharpened through "
        "national-level team captaincy and Toastmasters. Comfortable using data to understand what makes an audience engage, and eager to "
        "bring that same energy to a brand's community."
    )
    story.append(Paragraph(why_text, body_style))

    doc.build(story)
    print("Exact resume generated at public/resume.pdf")

if __name__ == "__main__":
    build_pdf()
