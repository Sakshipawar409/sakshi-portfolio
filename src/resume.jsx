import React from 'react';

const Resume = () => {
return (
<div>

    <div className="pt-16 max-w-4xl mx-auto px-6 py-12 text-stone-900 ">
        <h1 className="text-4xl font-bold mb-16 text-center">Resume</h1>

        <section className="mb-10 text-center">
            <p className="text-sm sm:text-base">
                <strong>Phone:</strong> +91 7796675030 | <strong>Email:</strong> sakshipawar1242004@gmail.com
            </p>
            <p className="text-sm sm:text-base mt-1">
                <a href="https://github.com/Sakshipawar409" className="text-orange-800 hover:underline" target="_blank" rel="noreferrer">GitHub</a> |{" "}
                <a href="https://www.linkedin.com/in/sakshi-pawar-44b454258" className="text-orange-800 hover:underline" target="_blank" rel="noreferrer">LinkedIn</a>
            </p>
        </section>

        <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Education</h2>
            <ul className="list-disc list-inside space-y-2">
                <li><strong>B.Tech in Information Technology</strong> – UMIT (2022–2026) | CGPA: 7.715</li>
                <li><strong>HSC</strong> – Loknete Subrao Kadam Jr. College of Arts, Commers & Science | 73.50%</li>
                <li><strong>SSC</strong> – Bhuteshwar Vidya Mandir Ambavade | 85.80%</li>
            </ul>
        </section>

        <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Projects</h2>
            <ul className="list-disc list-inside space-y-3">
                <li>
                    <strong>Phishing Detector System</strong> (Jan–Apr 2025): Built a system using ML & FastAPI achieving 97% accuracy. Includes Chrome extension, Flask backend, and Firebase auth.
                </li>
                <li>
                    <strong>Aahar</strong> (Oct 2023): Health platform with BMI tracker, Voice Journal, and Health Bot using React, JS, CSS, Firebase.
                </li>
            </ul>
        </section>

        <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Skills</h2>
            <p className="mb-2"><strong>Languages:</strong> C, C++, HTML, CSS, JS, Python</p>
            <p className="mb-2"><strong>Frameworks:</strong> React</p>
            <p className="mb-2"><strong>Databases:</strong> MySQL, PostgresSQl</p>
            <p className="mb-2"><strong>Tools:</strong>  VS Code, Dev C++, PostgreSQL, MySQL, Canva, Excel,PowerPoint, GitHub.</p>
            <p><strong>Core Concept:</strong> Data Structure and Algorithms, Operating System, DBMS, OOPs, Computer Network</p>
        </section>

        <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Relevant Coursework</h2>
            <p className="mb-2"><strong>Theory & Lab:</strong> DSA, OS, DBMS, OOP, ML, CAO, SE, AI</p>
        </section>

        <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Positions of Responsibility</h2>
            <ul className="list-disc list-inside space-y-3">
                <li><strong>Technical Representative – GFG (Aug 2023 – Jun 2025):</strong></li>
            </ul>
        </section>

        <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Certifications</h2>
            <ul className="list-disc list-inside space-y-2">
                <li>Udemy: C++ – Abdul Bari [Jun 2025]</li>
                <li>IBM: Computer Network Basic [Jul 2024]</li>
                <li>IBM: AI Fundamental [Oct 2024]</li>
            </ul>
        </section>

        <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Achievements</h2>
            <ul className="list-disc list-inside space-y-2">
                <li>Smile Foundation Scholarship Awarded by Deutsche Bank for academic excellence (Full B.Tech
duration: 1st to Final Year)</li>
            </ul>
        </section>

        <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Extra Curricular Activities</h2>
            <ul className="list-disc list-inside space-y-2">
                <li>Volunteered at ICCC 2025 – supported logistics for technical paper events</li>
                <li>Trained Hindustani classical vocalist – cleared Gandharva Mahavidyalaya Level 5 (Madhyama Purna)</li>
            </ul>
        </section>

        <div className="text-center mt-10">
            <a
                href="https://drive.google.com/drive/folders/1qwpyGEDXlFpnHBW8IDm2dMfE2ClbU8m7?usp=sharing"
                download
                className="inline-block bg-stone-900 dark:bg-white text-white dark:text-stone-900 px-6 py-2 rounded-full font-medium hover:opacity-90 transition"
            >
                Download Full Resume (PDF)
            </a>
        </div>
    </div>
</div>
);
};

export default Resume;
