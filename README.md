# AbroadIQ

A frontend web application built with React, Vite, Tailwind CSS, and DaisyUI to help Bangladeshi students and skilled/general workers explore study and career opportunities abroad, compare estimated cost and salary ranges in Bangladeshi Taka (`৳`), follow step-by-step migration roadmaps from scratch, receive simulated AI country recommendations, and find trusted local agencies.

## Features

- **User Dashboard & Dual-Track Planning:** Personalized dashboard header with quick-access cards for **Get Report**, **Step-by-Step Guide**, **Find Agencies**, and **Explore Countries**, supporting both **Study** and **Work** tracks.
- **From-Scratch Step-by-Step Migration Roadmap:** End-to-end chronological guides (Study & Work tracks) for every destination country—covering passport/document collection, attestation, language/skill tests, university or employer applications, visa biometrics, BMET clearance, and air ticket booking—with estimated timeframes, official BDT (`৳`) fee ranges, and interactive `localStorage` step completion tracking.
- **AI Career & Country Assessment (`Get Report`):**
  - Supports both **Student** (academic qualifications, specialization, graduation status, co-curriculars, yearly budget) and **Worker / Labor** (trade/skill sector, hands-on work experience, optional education, migration budget) applicants.
  - Includes one-click **AutoFill Demo** buttons tailored to both a Bangladeshi BRAC University student profile and a non-student technical worker profile.
  - Generates a structured AI assessment report featuring a **Suggested Country**, personalized financial estimates, **Advantages**, **Disadvantages**, and an interactive **Document Readiness Checklist** with a live progress bar.
- **BDT (`৳`) Currency Conversion & Realistic Ranges:** Displays realistic min–max BDT (`৳`) study cost and salary ranges while browsing, and converts itemized tuition, living expenses, and visa fees from USD with a transparent sample exchange rate indicator (`1 USD = ৳125`).
- **Bilingual Support (`EN` / `বাং`):** Seamless toggle switch between English and Bangla across the entire interface, including Bangla numerals (`০-৯`) and `Noto Sans Bengali` typography.
- **Side-by-Side Country Comparison:** Compare any two countries side-by-side across yearly study/living costs, tuition, expected salary ranges, part-time earning potential, visa fees, and intakes.
- **Trusted Agency Directory & AI Review Summaries:** Filter agencies by destination country, inspect ratings (`4.43/5 (992/1.2k reviews)`), read AI-summarized **Positive** and **Negative** user comment overviews, and open a floating contact modal with agency details.
- **Bookmarks & User Preferences:** Save favorite countries, agencies, and roadmap progress locally (`localStorage`) with a **Saved Only** filter, plus a **Settings** modal for default track and language preferences and persisted `forest` (dark) / `emerald` (light) theme switching.

## Tech Stack

- **Framework:** React 19 + Vite
- **Routing:** React Router DOM
- **Styling:** Tailwind CSS v4 + DaisyUI v5

## AI Usage Disclosure

In accordance with the hackathon preliminary round guidelines, AI tools were used as development and documentation assistants while building this frontend prototype:

- **Google Gemini:**
  - Assisted with configuring and troubleshooting Tailwind CSS v4, responsive Navbar and HeroBanner layouts, and portaled modals.
  - Helped structure React state management, `localStorage` persistence (bookmarks, theme, track preferences, and roadmap progress), and GitHub Pages deployment configuration (`vite.config.js`).
  - Assisted with implementing the USD-to-BDT currency conversion and range helpers, Bangla numeral formatting, and the React Context-based English-to-Bangla toggle switch.
  - Assisted with building the dual-track (Student vs. Worker) assessment form, interactive document readiness checklist, side-by-side country comparison table, bilingual step-by-step migration roadmaps (from paper collection to air ticket), and drafting this `README.md` documentation.
- **Anthropic Claude:**
  - Assisted with drafting initial UI component structures, sample dataset schemas (`countries.js` and `agencies.js`), and interactive card layouts.

All AI-generated code and documentation were reviewed, adapted, and integrated manually by the team.

## Getting Started

1. Clone the repository:
   ```bash
   git clone [https://github.com/niamhossain/abroadIQ.git](https://github.com/niamhossain/abroadIQ.git)
   cd abroadIQ