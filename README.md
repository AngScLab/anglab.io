# Ang Lab website

Source for the Ang Lab website at Penn State College of Medicine. The site is built by GitHub Pages with Jekyll, so it needs no server and no paid hosting. Every page is generated from the plain text files in this repository; editing a file on GitHub and committing it updates the live site in about a minute.

## Publishing the site (first time)

The repository is `AngScLab/anglab.io`. GitHub serves it as a project site at `https://angsclab.github.io/anglab.io/` until the custom domain is added.

1. **Turn on Pages.** Go to *Settings > Pages*. Under *Build and deployment*, choose *Deploy from a branch*, select the `main` branch and the `/ (root)` folder, and save. The first build takes a minute or two.
2. **Copy the photos and downloads from Squarespace.** Go to the *Actions* tab, select *Fetch images from Squarespace*, and click *Run workflow*. This copies about 200 photos and the 3D print files from the current anglab.io into `assets/` and commits them. Run it before the Squarespace subscription ends, because the files are downloaded from Squarespace. If Actions asks you to enable workflows for the repository, accept first.
3. **Check the site** at `https://angsclab.github.io/anglab.io/`.

## Moving anglab.io to the new site

Do this only after the site looks right at the github.io address.

1. In `_config.yml`, change `url` to `"https://anglab.io"` and `baseurl` to `""`, and commit. (The site at the github.io address will look broken until step 3 is finished; this is expected.)
2. In the repository, open *Settings > Pages > Custom domain*, enter `anglab.io`, and save. GitHub adds a `CNAME` file to the repository.
3. Where the anglab.io domain is managed (Squarespace Domains, if the domain was bought there), replace the current website records with GitHub's:
   - Four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`
   - A `CNAME` record for `www` pointing to `angsclab.github.io`

   Please confirm these values against GitHub's current instructions before changing DNS: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>
4. When the domain check in *Settings > Pages* passes (this can take a few hours), tick *Enforce HTTPS*.
5. If you cancel the Squarespace website plan, keep the domain registration itself active.

Old Squarespace addresses (for example `/collaborator`, `/projects/pigmentations-kzmh4`, and the individual publication pages) redirect to their new pages, so existing links keep working.

**anglab.io/dashboard:** a custom domain set on this repository applies to this site only, so another repository (such as the work dashboard) will not appear at `anglab.io/dashboard` automatically. Two ways to get that address: put the dashboard's files in a `dashboard/` folder of this repository, or move the site into the organization's main Pages repository (`AngScLab.github.io`) and set the custom domain there, after which any other AngScLab repository with Pages turned on is served at `anglab.io/<repository-name>`. GitHub Pages sites are public, so private data should not be published either way.

## Editing content

Most content lives in the `_data` folder as simple lists. Copy an existing entry, change the text, and commit.

| What to change | File |
| --- | --- |
| Lab members and alumni | `_data/team.yml` (photos go in `assets/img/team/`) |
| Publications | `_data/publications.yml` (thumbnails go in `assets/img/publications/`) |
| Collaborators | `_data/collaborators.yml` |
| Current funding | `_data/funding.yml` |
| Downloads on the Resources page | `_data/resources.yml` (files go in `assets/files/`) |
| Menu | `_data/navigation.yml` |
| Address, phone, public email, social links | `_config.yml` |
| Project pages | `_projects/pigmentations.md`, `_projects/envtox.md`, `_projects/bioatlas.md` |
| Home page text | `index.html` |
| Home page banner (title, background, animated network settings) | `_data/hero.yml` |
| Photo galleries (A Glimpse) | `_glimpse/` (one file per gallery; photos in `assets/img/glimpse/<folder>/`) |

**New gallery:** create a folder of photos in `assets/img/glimpse/`, then copy one of the files in `_glimpse/`, give it a new name, and update `title`, `order`, `folder`, `cover`, and the `photos` list. Galleries are shown in `order` (1 first). Remove the `redirect_from` lines from the copy.

**New project page:** copy a file in `_projects/` and edit the text at the top (title, order, summary, images) and the body, which is written in Markdown.

**Pictures cut off in a tile:** circles and tiles show the middle of each picture by default. To keep a different part in view, add a position line with two percentages, left-to-right then top-to-bottom (`0%` is the left or top edge, `100%` the right or bottom edge):

- Team photos: `photo_position: 50% 20%` in the person's entry in `_data/team.yml`
- Home page circles: `thumb_position:` in the project file in `_projects/`
- Project page banners: `hero_position:` in the project file
- Projects page tiles: `card_position:`, or `card_fit: contain` to show the whole picture (with `card_bg:` set to the picture's background color)
- Gallery covers: `cover_position:` in the gallery file in `_glimpse/`
- Collaborator tiles: `image_position:` in `_data/collaborators.yml`

**Photo sizes:** photos of about 1500 pixels on the long side keep the site fast. Very large originals from a phone or camera should be resized before upload.

## Daphnia explorers

Two data explorers are served from this repository as plain files. Jekyll copies them unchanged, because their pages have no front matter.

| Address | Folder | Content |
| --- | --- | --- |
| `/DaphniaSpRNASeq/` | `DaphniaSpRNASeq/` | Daphnia Spatial Explorer, six chips (two 2025 and four 2026 Stereo-seq chips analyzed together) |
| `/DaphniaSingleCell/` | `DaphniaSingleCell/` | Daphnia Single-Cell Explorer |

Each folder holds one `index.html` and a `data/` folder that the page loads by relative path, so the folders work at the github.io address and at anglab.io without changes. To update an explorer, replace the whole folder. The analysis code is in `khaichung2807/daphniaSpRNASeq`. The site menu does not link to these pages.

## Optional: previewing on your own computer

GitHub builds the site for you, so this is only needed for offline previews. With Ruby installed:

```
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000`.

## What changed from the Squarespace site

- The Squarespace cart and login links were removed. The contact form was replaced by the address, phone, and map, because GitHub Pages cannot receive form submissions. A public email address can be added in `_config.yml`.
- The 11 separate publication pages, which reproduced article abstracts, are now one list with Vancouver-style citations, PMIDs, and links to the articles.
- The Environmental Toxicology page was rewritten as a summary that links to the two Daphnia papers, in place of the article abstracts it previously reproduced.
- Light copyediting on the other project pages: a repeated sentence in the pigmentation introduction was removed, a few grammatical errors were corrected, and allele names are formatted as *SLC24A5*<sup>A111T</sup>.
- Principal investigator names were added to the Collaborators page, and an ORCID link was added to the PI profile.
- The paper towel holder had no downloadable file on the old site; it is listed as "coming soon" until a file is added to `_data/resources.yml`.

## Repository layout

```
_config.yml          site settings
_data/               team, publications, collaborators, funding, resources, menu
_projects/           research project pages
_glimpse/            photo galleries
_layouts/, _includes/  page templates
assets/css, assets/js  styles and scripts
assets/img, assets/files  photos and downloads (filled by the fetch workflow)
DaphniaSpRNASeq/, DaphniaSingleCell/  Daphnia data explorers (static pages and data)
tools/               Squarespace migration script and file list
.github/workflows/   "Fetch images from Squarespace" (also runs when the file list in tools/ changes)
```
