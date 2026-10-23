# Suraish Kirshan | Interactive Developer Portfolio

A portfolio website where the whole page is a **laptop and a computer motherboard**. Each part of the board opens a different section of my portfolio.

**Live website:** https://master-suraish.github.io/

<!-- Add a screenshot after you take one:
![Portfolio preview](images/portfolio-preview.png)
-->

---

## About

I am Suraish Kirshan, a self-taught MERN stack developer from Karachi, Pakistan. I am pursuing a BS in Computer Science at Virtual University of Pakistan and I am a mentorship intern at Bano Qabil Incubation Center.

I built this portfolio to show my work in a way that is different from a normal scrolling page.

## How it works

The site starts with a short laptop boot-up intro (it has a skip button). After that, the visitor explores a motherboard. Clicking a part opens its section:

| Motherboard part | Section |
| --- | --- |
| CPU | Profile / About me |
| RAM | Skills |
| GPU | Experience and what I am learning |
| BIOS chip | Education, courses and certificates (with certificate viewer) |
| SSD | Projects |
| WLAN | Contact (Email, Resume, GitHub, LinkedIn, X) |
| CMOS battery | Client reviews (hidden until the first review is added) |

## Features

- Cinematic laptop intro with a skip button
- Custom SVG motherboard with clickable hotspots
- Certificate viewer
- Project cards with live and code links
- Downloadable resume
- Responsive layout for desktop and mobile
- Open Graph preview image and favicon for link sharing
- All content is managed from one file (`data.js`)

## Tech stack

- HTML5
- CSS3
- JavaScript (vanilla, no framework, no backend)
- SVG
- Hosted on GitHub Pages

## Project structure

```
Master-Suraish.github.io/
├── index.html        # page structure
├── style.css         # all styling
├── script.js         # logic (reads data from data.js)
├── data.js           # ALL portfolio content lives here
├── LICENSE
├── favicon.ico
├── favicon.png
├── og-image.jpg      # link preview image
├── resume/           # resume PDF
└── images/
    ├── Certificates/
    ├── Motherboard_Parts/
    ├── Projects/
    ├── my_picture.png
    └── laptop_screen.jpg
```

## Editing the content

Everything shown on the site is stored in `data.js`. To change something, edit that file only:

- **Add a project:** copy a block inside `projects`
- **Add a client project:** same block, set `isClientProject: true`
- **Add a review:** copy the example inside `reviews` (the Reviews part appears automatically)
- **Add a certificate or course:** copy a block inside `education`
- **Add a social link:** copy a block inside `socialLinks`

## Run locally

1. Download or clone the repository:
   ```bash
   git clone https://github.com/Master-Suraish/Master-Suraish.github.io.git
   ```
2. Open the folder in VS Code
3. Open `index.html` with the Live Server extension (or just open it in a browser)

## Deployment

Hosted for free with GitHub Pages:
Settings, then Pages, then Deploy from a branch, branch `main`, folder `/ (root)`.

## Projects shown in the portfolio

- **MindCare AI:** AI mental wellness companion (Alkhidmat x Alibaba AI Hackathon)
- **FoodHub:** full-stack MERN restaurant web app
- **BQICL:** real-time cricket auction system
- **RedBlood:** blood donation finder

## License

Copyright (c) 2026 Suraish Kirshan. All Rights Reserved.

You may view this code for learning and evaluation purposes only. Please do not copy, modify or republish this work as your own without written permission. See the `LICENSE` file.

## Contact

- Email: sureshkamar3000@gmail.com
- LinkedIn: https://www.linkedin.com/in/suraish-kirshan
- GitHub: https://github.com/Master-Suraish
- X: https://x.com/SuraishKirshan