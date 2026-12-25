# Pranesh Kumar A — Portfolio Website

Black and red portfolio for a graphic designer, retoucher and video editor from Tiruppur, Tamil Nadu.
Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Folder map

```
pranesh-portfolio/
├── index.html                 the page (all text and sections)
├── README.md                  this guide
├── .nojekyll                  tells GitHub Pages to publish files as they are
├── assets/
│   ├── css/style.css          colours, fonts, layout
│   ├── js/main.js             animations + project, gallery and services lists
│   ├── images/                your photo, video poster, project images
│   └── video/                 musafir-hero-loop.mp4
├── mine/                      PRIVATE. Your original files. Do NOT upload.
└── website-demo-image/        screenshots only. Do NOT upload.
```

Upload to GitHub: `index.html`, `README.md`, `.nojekyll` and the `assets` folder.
Leave out `mine` and `website-demo-image`. Everything on GitHub is public.

## How to edit (no coding needed)

Use the search box (Ctrl+F, or Cmd+F on Mac) inside the file. Change only the words.
Do not delete the symbols around them, such as `< >`, quotes `' "` or commas.

| To change | File | Search for |
|---|---|---|
| Your name or role text | `index.html` | `Pranesh Kumar A` |
| Email address | `index.html` | `praneshabi19@gmail.com` (it appears 3 times, change all) |
| Instagram or Behance links | `index.html` | `instagram.com` or `behance.net` |
| About paragraphs | `index.html` | `I am Pranesh Kumar A` |
| Numbers (4+ years, 15 retouches...) | `index.html` | `data-n=` (change both the number in `data-n` and the number between the tags) |
| Experience (jobs) | `index.html` | `id="exp"` |
| Toolkit section | `index.html` | `id="tools"` |
| Education line | `index.html` | `NIFT-TEA` |
| Video projects (Best work) | `assets/js/main.js` | `const W=[` |
| Design gallery projects | `assets/js/main.js` | `const G=[` |
| Services list | `assets/js/main.js` | `const S=[` |
| Colours | `assets/css/style.css` | `:root{` |

### Change colours
At the top of `assets/css/style.css` you will see `--bg` (background, black), `--ink` (text, off-white) and `--red` (accent).
Change the code after the colon, for example `--red:#ff2d1f;`.

### Add or replace a project image
1. Copy your image into `assets/images/`, for example `logo-design.jpg`. Use simple names with no spaces.
2. Open `assets/js/main.js` and find `const G=[`.
3. On the project's line, change `img:''` to `img:'assets/images/logo-design.jpg'`.
4. Keep the quotes and the comma.

File names are case-sensitive on GitHub: `Logo.jpg` and `logo.jpg` are different files.

### Change the Musafir video
Replace `assets/video/musafir-hero-loop.mp4` with your new video, keeping exactly the same name.
Also replace `assets/images/musafir-hero-poster.jpg` (the picture shown while the video loads).
Keep the video under about 10 MB. A file above 25 MB cannot be uploaded through the GitHub web page.

### Change your photo
Replace `assets/images/pranesh-portrait.webp` with a new photo of the same name.
It works best as a full-body photo with a transparent background (a cut-out), as it is now.

## Put it online with GitHub Pages (step by step)

1. **Create an account** at github.com (free).
2. **Create a repository.** Click the **+** at the top right, then **New repository**.
   - Name it `yourusername.github.io`, using your own GitHub username. Your site then opens at `yourusername.github.io`.
   - Choose **Public**, then click **Create repository**.
3. **Upload the files.** On the new repository page click **uploading an existing file** (or **Add file**, then **Upload files**).
   - Open this folder on your computer and select what is inside: `index.html`, `README.md`, `.nojekyll` and the `assets` folder.
   - Drag them onto the GitHub page. Do not drag the outer `pranesh-portfolio` folder. `index.html` must sit at the top level.
   - Do not upload `mine` or `website-demo-image`.
   - Click **Commit changes**.
4. **Turn on Pages.** Open **Settings**, then **Pages**.
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Choose branch **main** and folder **/ (root)**, then click **Save**.
5. **Wait up to 10 minutes**, then open `https://yourusername.github.io`.

### Update the site later
- **Edit on GitHub:** open the file, click the pencil icon, make your change, then click **Commit changes**.
- **Upload new files:** use **Add file**, then **Upload files**. A file with the same name replaces the old one.
- To upload into a folder, open that folder on GitHub first (for example `assets/images`), then upload.
- Wait a few minutes and refresh the site. If a change does not appear, press Ctrl+F5.

### If something goes wrong
- **404 page:** `index.html` is not at the top level of the repository. Move it there.
- **Image or video missing:** check that the file name matches exactly, including capital letters, and that the path starts with `assets/`.
- **Page looks broken after an edit:** you probably deleted a quote or comma. On GitHub open the file, click **History**, open the last good version and copy it back.

### Your own web address (optional)
Buy a name such as `praneshkumar.in` from a registrar. Then in **Settings**, then **Pages**, enter it under **Custom domain** and follow the DNS steps GitHub shows.

## Notes
- The page loads fonts from Google Fonts and the animation library (GSAP) from cdnjs, so visitors need internet access.
- Contact is by email only, `praneshabi19@gmail.com`, plus the Instagram and Behance links.
- The design gallery cards show dark gradient cards until you add your own project images.

© 2026 Pranesh Kumar A
