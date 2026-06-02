"""Generate resume PDF without ML/AI content."""
from pathlib import Path

from fpdf import FPDF

OUTPUT = Path(__file__).resolve().parent.parent / "resume" / "Ediga_Sai_Bhargav_Resume.pdf"


class ResumePDF(FPDF):
    def header(self):
        pass

    def section_title(self, title: str):
        self.set_font("Helvetica", "B", 11)
        self.set_text_color(8, 145, 178)
        self.cell(0, 8, title, new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(8, 145, 178)
        self.line(10, self.get_y(), 200, self.get_y())
        self.ln(4)

    def bullet(self, text: str):
        self.set_font("Helvetica", "", 10)
        self.set_text_color(40, 40, 40)
        self.set_x(self.l_margin)
        self.multi_cell(self.w - self.l_margin - self.r_margin, 5, f"- {text}")


def build():
    pdf = ResumePDF()
    pdf.set_auto_page_break(auto=True, margin=15)
    pdf.set_margins(15, 15, 15)
    pdf.add_page()

    pdf.set_font("Helvetica", "B", 18)
    pdf.set_text_color(20, 20, 30)
    pdf.cell(0, 10, "Ediga Sai Bhargav", new_x="LMARGIN", new_y="NEXT")

    pdf.set_font("Helvetica", "", 9)
    pdf.set_text_color(80, 80, 90)
    w = pdf.w - pdf.l_margin - pdf.r_margin
    pdf.multi_cell(
        w,
        5,
        "Email: sai.bhargav.ediga@gmail.com | Phone: +91 9177358858\n"
        "LinkedIn: linkedin.com/in/sai-bhargav-ediga-767a3833b | "
        "GitHub: github.com/SAIBHARGAV-07",
    )
    pdf.ln(6)

    pdf.section_title("PROFILE SUMMARY")
    pdf.set_font("Helvetica", "", 10)
    pdf.set_text_color(40, 40, 40)
    pdf.multi_cell(
        w,
        5,
        "Motivated Computer Science Engineering student with strong foundations in "
        "programming, frontend development, and problem-solving. Passionate about "
        "building responsive web applications and interactive projects. Seeking "
        "opportunities to apply technical skills and contribute to innovative "
        "software solutions.",
    )
    pdf.ln(4)

    pdf.section_title("EDUCATION")
    education = [
        (
            "B.Tech in Computer Science and Engineering (2024 - 2028)",
            "G. Pullaiah College of Engineering and Technology (GPCET), Kurnool",
            "CGPA: 8.4",
        ),
        (
            "Intermediate (2022 - 2024)",
            "Sri Chaitanya Junior College",
            "81.3%",
        ),
        (
            "Secondary Education (2022)",
            "Bhashyam School",
            "73%",
        ),
    ]
    for degree, school, score in education:
        pdf.set_font("Helvetica", "B", 10)
        pdf.set_text_color(30, 30, 40)
        pdf.cell(0, 5, f"{degree}  |  {score}", new_x="LMARGIN", new_y="NEXT")
        pdf.set_font("Helvetica", "", 9)
        pdf.set_text_color(80, 80, 90)
        pdf.cell(0, 5, school, new_x="LMARGIN", new_y="NEXT")
        pdf.ln(2)

    pdf.section_title("SKILLS")
    pdf.bullet("Programming: Python, SQL, C, Java, HTML, CSS, JavaScript")
    pdf.bullet(
        "Core Areas: Frontend Development, Web Development, "
        "Responsive UI Design, Problem Solving"
    )
    pdf.bullet("Tools & Platforms: GitHub, VS Code, Vercel")
    pdf.ln(4)

    pdf.section_title("PROJECTS")
    projects = [
        (
            "Student Learning Environment Platform",
            "https://project-sle.vercel.app/",
            [
                "Developed an interactive web-based learning platform focused on "
                "student engagement and accessibility.",
                "Built responsive frontend components using HTML, CSS, and JavaScript.",
                "Optimized UI performance and navigation for better usability.",
            ],
        ),
        (
            "Crypto Alpha - Cryptocurrency Tracking Platform",
            "https://project-crypto-alpha.vercel.app",
            [
                "Created a cryptocurrency tracking platform with dynamic UI components.",
                "Implemented responsive layouts for desktop and mobile devices.",
                "Enhanced user interaction through modern frontend development practices.",
            ],
        ),
        (
            "Flappy Bird Game Clone",
            "https://project-flappybird.vercel.app/",
            [
                "Developed a browser-based Flappy Bird clone using JavaScript, HTML, and CSS.",
                "Implemented game physics, collision detection, animations, and score tracking.",
                "Improved responsiveness and gameplay performance across browsers.",
            ],
        ),
    ]
    for title, url, bullets in projects:
        pdf.set_font("Helvetica", "B", 10)
        pdf.set_text_color(30, 30, 40)
        pdf.cell(0, 5, title, new_x="LMARGIN", new_y="NEXT")
        pdf.set_font("Helvetica", "I", 9)
        pdf.set_text_color(8, 145, 178)
        pdf.cell(0, 5, url, new_x="LMARGIN", new_y="NEXT")
        for b in bullets:
            pdf.bullet(b)
        pdf.ln(2)

    pdf.section_title("ACHIEVEMENTS")
    achievements = [
        "Maintained a CGPA of 8.4 in B.Tech Computer Science and Engineering.",
        "Built and deployed multiple responsive web applications on Vercel.",
        "Developed interactive frontend projects including games and data dashboards.",
    ]
    for a in achievements:
        pdf.bullet(a)

    pdf.output(str(OUTPUT))
    print(f"Wrote {OUTPUT}")


if __name__ == "__main__":
    build()
