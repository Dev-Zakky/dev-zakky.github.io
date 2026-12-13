# Zakky Mahroof: Personal Portfolio

A fast, interactive portfolio website built with plain HTML, CSS and JavaScript. There's no framework, no build step and nothing to install.

**All the text on the site lives in one file: `data.js`.** To change the site, you edit that file only.

---

## 1. What's in this folder

```
zakky-portfolio/
├── index.html        The page structure (you rarely need to touch this)
├── data.js           ← YOUR CONTENT: edit this file
├── css/style.css     Colours, fonts, layout and animations
├── js/main.js        Builds the page from data.js and runs the effects
├── assets/
│   ├── zakky.webp    Your profile photo
│   └── favicon.svg   The small icon in the browser tab
└── README.md         This guide
```

---

## 2. See the site on your computer

1. Unzip the folder.
2. Double-click **`index.html`**. It opens in your browser.

That's all. After any edit, save the file and press **F5** in the browser to refresh.

**Recommended editor (free):** [Visual Studio Code](https://code.visualstudio.com/). Open the folder with *File → Open Folder*. If you want the page to refresh by itself every time you save, install the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**.

---

## 3. Edit your content (`data.js`)

Open `data.js`. Every part of the site is labelled with a comment.

| I want to… | Do this in `data.js` |
|---|---|
| Change any text | Edit the words between the quotes `'...'` |
| Hide a whole section | Under `sections`, change `true` to `false` |
| Remove a job, skill, project or certificate | Delete its whole `{ ... },` block, including the comma |
| Add a job, skill, project or certificate | Copy an existing `{ ... },` block, paste it and change the text |
| Change the typing words in the top section | Edit the `roles` list |
| Add a project screenshot | Put the image in `assets/`, then set `image: 'assets/my-shot.png'` |
| Add project links | Set `live: 'https://...'` and/or `code: 'https://github.com/...'` |
| Add your GitHub to the contact section | Remove the `//` in front of the GitHub line under `links` and put in your username |
| Change your photo | Replace `assets/zakky.webp` with a new **square** image of the same name, or change `photo:` to the new file name |

**Two rules that prevent most mistakes:**

- Text goes inside single quotes. If your text has an apostrophe, put a backslash before it: `'I\'m a developer'`.
- Items in a list are separated by commas. The last item can have a comma or not.

If the page goes blank after an edit, a quote or comma is probably missing. Press **F12** in the browser, open the **Console** tab, and the red error shows the line number in `data.js`.

### Change the colours

Open `css/style.css`. The first rule, `:root`, holds the colours:

```css
--bg:#060914;     /* page background */
--blue:#3d5bff;   /* main accent */
--cyan:#22d3ee;   /* second accent */
--vio:#8b5cf6;    /* violet in the photo ring */
```

Change the hex codes and refresh. To pick colours, search "color picker" on Google.

---

## 4. Put it on GitHub

### Option A: in the browser (no software needed)

1. Create a free account at [github.com](https://github.com).
2. Click **+** (top right) → **New repository**.
3. Name it **`YOUR-USERNAME.github.io`**, replacing `YOUR-USERNAME` with your exact GitHub username, for example `zakkymahroof.github.io`. This special name gives you the cleanest web address.
4. Set it to **Public**, then click **Create repository**.
5. On the new page, click **uploading an existing file**.
6. Open the unzipped `zakky-portfolio` folder, select **everything inside it** (not the folder itself) and drag it into the browser. GitHub keeps the `css`, `js` and `assets` folders.
7. Click **Commit changes**.

### Option B: with Git (the command line)

```bash
cd zakky-portfolio
git init
git add .
git commit -m "First version of my portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

Later, to publish an edit:

```bash
git add .
git commit -m "Update projects"
git push
```

---

## 5. Host it free with GitHub Pages (recommended)

1. In your repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
4. Wait 1–2 minutes and refresh the page. A box appears saying **"Your site is live at…"**.

Your site address will be:

- `https://YOUR-USERNAME.github.io/` if you named the repo `YOUR-USERNAME.github.io`, or
- `https://YOUR-USERNAME.github.io/REPO-NAME/` for any other repo name.

Every time you push or upload a change, the site updates by itself within a minute or two.

> **Shortcut for quick text edits:** open `data.js` on github.com, click the ✏️ pencil icon, make your change and click **Commit changes**. The live site updates without touching your computer.

---

## 6. Other free hosts (pick one if you prefer)

All of these are free for a personal site and include HTTPS.

**Netlify (easiest drag-and-drop)**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the whole `zakky-portfolio` folder onto the page. It's live in seconds.
3. Create a free account to keep the site, then in **Site configuration → Change site name** choose something like `zakkymahroof` → `zakkymahroof.netlify.app`.
4. Better still, connect it to your GitHub repo (**Add new site → Import an existing project**) so every push updates the site.

**Vercel**
1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. **Add New → Project**, pick your repository and click **Deploy**. No settings are needed.
3. Your site will be at `your-project.vercel.app`.

**Cloudflare Pages**
1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Pick your repository. Leave the build command empty and set the output directory to `/`.
3. Your site will be at `your-project.pages.dev`.

---

## 7. Optional: your own domain name

The hosting above is completely free. A custom name like `zakkymahroof.com` is optional and costs roughly USD 10 a year from a registrar such as Cloudflare, Namecheap or Porkbun. Free alternatives are your `github.io`, `netlify.app`, `vercel.app` or `pages.dev` address.

If you buy one, with GitHub Pages:
1. **Settings → Pages → Custom domain**: type your domain and click **Save**.
2. At your registrar, add the DNS records GitHub shows you: four `A` records for the root domain, plus a `CNAME` for `www` pointing to `YOUR-USERNAME.github.io`.
3. When it's verified, tick **Enforce HTTPS**.

---

## 8. Get found on Google (free)

1. Put your site link on your LinkedIn (**Contact info → Website**), your CV, Medium bio and GitHub profile.
2. Add the site to [Google Search Console](https://search.google.com/search-console) and request indexing for your homepage.
3. The page title and description are in the `<head>` of `index.html` (`<title>` and `<meta name="description">`). Keep them up to date.

---

## 9. Checklist before you share it

- [ ] Replaced the project placeholder images with real screenshots, or left the designed placeholders
- [ ] Added GitHub links for your projects (`code:` in `data.js`)
- [ ] Added your GitHub profile to `links`
- [ ] Checked it on your phone
- [ ] Added the live link to LinkedIn

---

Built with HTML, CSS and vanilla JavaScript. Fonts: Sora and Inter from Google Fonts.
