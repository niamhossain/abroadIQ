# AbroadIQ

A frontend web application built with React, Vite, Tailwind CSS, and DaisyUI to help students and job seekers in Bangladesh explore study and work abroad options, compare estimated costs in BDT (৳), and find local agencies.

## Features

- **Study & Work Modes:** Switch between study abroad budgets and work abroad earning goals.
- **Country Cost Breakdown:** Compare estimated tuition, rent, food, transport, visa fees, and earning potential converted into Bangladeshi Taka (`৳`).
- **Bilingual Support (English & Bangla):** Toggle seamlessly between English and Bangla across the interface, including Bangla numerals (`০-৯`) and typography (`Noto Sans Bengali`).
- **Region & Budget Filtering:** Filter countries by region and annual cost/salary ranges.
- **Agency Directory:** Browse agencies filtered by destination country and services offered.
- **Theme Switcher:** Light and dark mode support powered by DaisyUI.

## Tech Stack

- **Framework:** React 19 + Vite
- **Routing:** React Router DOM
- **Styling:** Tailwind CSS v4 + DaisyUI v5

## AI Usage Disclosure

In accordance with the hackathon preliminary round guidelines, AI tools were used as development and documentation assistants while building the frontend prototype:

- **Google Gemini:**
  - Assisted with setting up and troubleshooting Tailwind CSS v4, DaisyUI v5 themes, responsive Navbar breakpoints, and component layout/sizing.
  - Helped debug React state management, component file imports, and GitHub Pages deployment configuration (`vite.config.js`).
  - Assisted with implementing the USD-to-BDT currency conversion helper and building the React Context-based English-to-Bangla toggle switch and translations.
  - Assisted in drafting and formatting this `README.md` documentation.
- **Anthropic Claude:**
  - Assisted with drafting and structuring UI components, sample dataset schemas (`countries.js` and `agencies.js`), and interactive card layouts.

All AI-generated code and documentation were reviewed, adapted, and integrated manually by the team.

## Getting Started

1. Clone the repository:
   ```bash
   git clone [https://github.com/niamhossain/abroadIQ.git](https://github.com/niamhossain/abroadIQ.git)
   cd abroadIQ