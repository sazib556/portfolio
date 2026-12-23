# MD. SAZIB - Portfolio Website

A premium, fully responsive personal portfolio website for **MD. SAZIB** (Professional Web Developer). Built with HTML, CSS, Bootstrap 5, and Vanilla JavaScript.

## Features

- Modern dark premium UI with light/dark theme toggle
- Fully responsive (desktop, laptop, tablet, mobile)
- Hero, About, Skills, Projects, Experience, Education, Training, Languages, Contact sections
- Functional contact form with `mailto` fallback (no fake success message)
- **Edit Portfolio** panel to update content without touching code
- **Profile picture upload** with preview, save, remove, and export
- **Project image upload** per project
- Persistent storage:
  - Text/data: `localStorage`
  - Images: `IndexedDB` (persists after refresh on the same browser/device)
- Export/Import portfolio data as JSON backup
- CV download button (uses local PDF path)
- SEO meta tags, favicon, scroll reveal, scroll-to-top, active nav

## Project Structure

```text
sazib_portfolio/
├── index.html
├── style.css
├── responsive.css
├── data.js
├── script.js
├── README.md
└── assets/
    ├── cv/
    │   └── (place your CV PDF here)
    ├── icons/
    │   └── favicon.svg
    └── images/
        ├── profile-default.svg
        └── projects/
            ├── project-courier.svg
            ├── project-rideshare.svg
            └── project-task.svg
```

## How to Run

1. Open the folder `C:\Users\HP\Desktop\JavaScript\sazib_portfolio`
2. Double-click `index.html` to open in your browser.

For best results (recommended), run a local server:

- VS Code: install "Live Server" extension, right-click `index.html` → **Open with Live Server**
- Or with Node (if available): `npx serve .` then open the shown URL

## How to Edit Personal Information

### Option A: Using the built-in editor (no code)

1. Click the **Edit Portfolio** button (bottom-right).
2. Update fields in **Personal**, **About**, **Skills**, **Projects**, **Experience**, **Education**, **Media** tabs.
3. Click **Save Changes**.
4. Changes are saved in your browser (`localStorage`).

Notes:

- Saved edits are **device/browser-specific**.
- Use **Media > Data Backup > Export Data** to backup your settings as JSON.
- Use **Import Data** to restore on another browser/device.

### Option B: Permanent change in code (for deployment)

Edit default content in `data.js` (`DEFAULT_PORTFOLIO_DATA`). This becomes the default for everyone.

## How to Upload & Save a New Profile Picture

1. Click **Edit Portfolio** → **Media** tab.
2. Under "Profile Picture", click **Upload Photo**.
3. Select a JPG/PNG/WEBP image (max 2MB). A preview will appear.
4. Click **Save Photo** to store it in **IndexedDB** (persists after refresh).
5. Use **Remove** to restore the default image.
6. Use **Export** to download a backup of the uploaded photo.

Important:

- Browser-stored images are **device/browser-specific** (they won't automatically appear on other devices or after deploying unless you also update the project file).
- For a **permanent** deployed photo: replace `assets/images/profile-default.svg` with your own image (e.g. `profile.jpg`) and update the path in `data.js` (`personal.profileImage`).

## How to Add New Projects

### In the editor

1. **Edit Portfolio** → **Projects** → **Add Project**.
2. Fill in title, category, technologies, description, features, and URLs.
3. Upload a project image (saved in IndexedDB) if desired.
4. Click **Save Changes**.

### Permanently in code

Add a new object to the `projects` array in `data.js` and place the image in `assets/images/projects/`.

## How to Replace the CV PDF

1. Place your PDF at: `assets/cv/MD-Sazib-CV.pdf`
2. The **Download CV** buttons will work automatically.
3. To use a different filename/path, update it in:
   - `data.js` → `personal.cvPath`, or
   - **Edit Portfolio > Media > CV file path** (browser-only unless you also update `data.js`)

## Contact Form

The form uses a **mailto fallback** (opens your email app with the message pre-filled). It does not fake a successful server submission.
To receive messages directly from the website, connect a form service (e.g. Formspree / EmailJS) and update the form handler in `script.js`.

## Deploy Online

You can deploy this as a static site:

- **GitHub Pages**: push the folder to a repo, enable Pages (root).
- **Netlify**: drag-and-drop the folder or connect the repo.
- **Vercel**: import the repo as a static project.

Before deploying, make sure to:

- Put your real CV PDF in `assets/cv/`
- Replace the default profile image for a permanent photo
- Update any permanent defaults in `data.js`

## Browser Storage Note

- Text/content edits: `localStorage`
- Uploaded images: `IndexedDB`
- These are per-browser and per-device. Export your data/image for backup or moving to another device.

## Client Reviews & Ratings (PHP + MySQL)

### What was added

- Public **Client Reviews & Ratings** section on index.html (summary, distribution, approved reviews, submission form).
- Secure PHP API (pi/) for public review submit/fetch and admin moderation.
- Admin dashboard (dmin/) with login + Reviews & Ratings management.
- MySQL schema: database/portfolio_reviews.sql.

### Database setup

1. Create DB/tables:
   `sql
-- run this file in MySQL
database/portfolio_reviews.sql
`
   (or via terminal: mysql -u root -p < database/portfolio_reviews.sql)
2. Update DB credentials in config/config.php (db.host/name/user/pass).

### Admin (portfolio owner)

- URL: /admin/login.php
- Default username: dmin
- Default password: Sazib@12345
- **Change these before deployment** in config/config.php (dmin.username and dmin.password_hash).
- Generate a new hash:
  `ash
php -r "echo password_hash('YOUR_NEW_PASSWORD', PASSWORD_DEFAULT);"
`

### How visitors submit reviews

1. Open the portfolio and scroll to **Client Reviews & Ratings**.
2. Fill name, email, rating (1-5 stars), message (company/photo optional).
3. Click **Submit Review**. The review is saved as pending and awaits owner approval.

### How owner approves reviews

1. Login at /admin/login.php.
2. Open **Reviews & Ratings** (sidebar).
3. View pending reviews, then **Approve** / **Reject** / **Delete**.
4. Only approved reviews appear on the public portfolio; average rating updates automatically from approved reviews.

### Security notes

- Prepared SQL statements, server-side validation, CSRF tokens, session admin auth.
- Image upload validation (JPG/PNG/WEBP, max 2MB, safe filename) and upload folder hardened.
- Rate limiting + duplicate/spam checks; IP stored as salted hash (not raw IP).
- Public API never exposes customer email.

### Local run (required for reviews backend)

Use a PHP+MySQL server (XAMPP/WAMP/Laragon):

1. Place project in web root (e.g. htdocs/sazib_portfolio).
2. Import database/portfolio_reviews.sql.
3. Set credentials in config/config.php.
4. Open http://localhost/sazib_portfolio/.

> Note: The portfolio UI still opens as a static file, but review submit/fetch/admin actions require PHP+MySQL.
