#!/usr/bin/env python3
"""
create_resume_pdf.py
Generates public/resume.pdf formatted with Suraiya Ch's academic & technical profile.
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable

def generate_pdf():
    doc = SimpleDocTemplate(
        "public/resume.pdf",
        pagesize=letter,
        rightMargin=45,
        leftMargin=45,
        topMargin=45,
        bottomMargin=45
    )

    story = []
    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=colors.HexColor('#0d0d0d')
    )

    sub_style = ParagraphStyle(
        'DocSub',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#5e5e5e')
    )

    section_heading = ParagraphStyle(
        'SectionHead',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor('#ff1f1f'),
        spaceBefore=10,
        spaceAfter=4
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=colors.HexColor('#1c1917')
    )

    body_bold = ParagraphStyle(
        'BodyBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#0d0d0d')
    )

    # Header
    story.append(Paragraph("SURAIYA CH", title_style))
    story.append(Spacer(1, 3))
    story.append(Paragraph("Bengaluru, India • suraiya@bmsit.ac.in • github.com/suraiyach • linkedin.com/in/suraiyach", sub_style))
    story.append(Spacer(1, 8))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#ff1f1f'), spaceAfter=8))

    # Education
    story.append(Paragraph("EDUCATION", section_heading))
    edu_text = "<b>B.E. in Computer Science & Engineering</b> — BMS Institute of Technology & Management (BMSIT)<br/>" \
               "<i>3rd Year, 5th Semester • CGPA: 9.24 / 10 • 2023 – 2027</i><br/>" \
               "Relevant Coursework: Advanced Data Structures, Operating Systems, Database Management Systems, Computer Networks, Design & Analysis of Algorithms, Artificial Intelligence."
    story.append(Paragraph(edu_text, body_style))
    story.append(Spacer(1, 6))

    # Technical Skills
    story.append(Paragraph("TECHNICAL PROFICIENCIES", section_heading))
    skills_text = "<b>Languages:</b> C++, TypeScript, JavaScript, Python, SQL<br/>" \
                  "<b>Frameworks & Web:</b> React, Next.js, Node.js, Express, Tailwind CSS, WebGPU, GraphQL<br/>" \
                  "<b>Cloud & Systems:</b> Docker, Linux, Redis, PostgreSQL, Git, CI/CD, AWS, Microservices Architecture<br/>" \
                  "<b>Core Fundamentals:</b> Distributed Systems, High-Performance Storage, Algorithm Design & Optimization"
    story.append(Paragraph(skills_text, body_style))
    story.append(Spacer(1, 6))

    # Featured Projects
    story.append(Paragraph("FEATURED PROJECTS", section_heading))
    
    p1 = "<b>Synapse Inference Stream</b> | <i>React, TypeScript, Node.js, PyTorch</i><br/>" \
         "• Engineered sub-50ms distributed multimodal AI orchestration engine supporting backpressure queues.<br/>" \
         "• Implemented WebSocket bidirectional streaming pipelines, reducing inference round-trip latency by 42%."
    story.append(Paragraph(p1, body_style))
    story.append(Spacer(1, 5))

    p2 = "<b>Aura In-Memory KV Store</b> | <i>C++, Docker, Redis Protocol, Linux</i><br/>" \
         "• Built high-throughput zero-copy key-value storage engine with Raft consensus and atomic point-in-time snapshots.<br/>" \
         "• Benchmarked retrieval latency at under 0.8ms under 50k concurrent connection stress tests."
    story.append(Paragraph(p2, body_style))
    story.append(Spacer(1, 5))

    p3 = "<b>Pulse Real-Time Collaborative Canvas</b> | <i>Next.js, WebGPU, PostgreSQL, Tailwind</i><br/>" \
         "• Developed spatial multi-user whiteboard application with CRDT conflict-free replication.<br/>" \
         "• Utilized WebGPU compute shaders for fluid hardware-accelerated 60 FPS vector path rendering."
    story.append(Paragraph(p3, body_style))
    story.append(Spacer(1, 6))

    # Experience & Leadership
    story.append(Paragraph("EXPERIENCE & LEADERSHIP", section_heading))
    exp1 = "<b>Core Technical Lead & Developer</b> — BMSIT Open Source & Developer Society (2025 – Present)<br/>" \
           "• Conduct technical hands-on bootcamps for 200+ students on systems programming, Docker, and full-stack development.<br/>" \
           "• Mentor junior engineering teams for national hackathons and open-source contributions."
    story.append(Paragraph(exp1, body_style))
    story.append(Spacer(1, 5))

    exp2 = "<b>Software Engineering Research Intern</b> — AI Systems Engineering Collaborative (2024)<br/>" \
           "• Designed asynchronous data ingestion pipeline for real-time document analysis and vector embeddings generation."
    story.append(Paragraph(exp2, body_style))
    story.append(Spacer(1, 6))

    # Achievements & Certifications
    story.append(Paragraph("ACHIEVEMENTS & CERTIFICATIONS", section_heading))
    ach = "• <b>Competitive Coding:</b> 650+ algorithmic problems solved across LeetCode & Codeforces (Specialist Rating).<br/>" \
          "• <b>Hackathons:</b> 1st Place Podium Finish at Inter-Collegiate Engineering Hackathon.<br/>" \
          "• <b>Certifications:</b> DeepLearning.AI Deep Learning Specialization, AWS Cloud Practitioner, Stanford Online Algorithms Specialization."
    story.append(Paragraph(ach, body_style))

    doc.build(story)
    print("Resume PDF generated at public/resume.pdf")

if __name__ == "__main__":
    generate_pdf()
