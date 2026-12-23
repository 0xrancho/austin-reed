# The Austin-Reed Family Heritage Archive

The family tree of the Austin and Reed lines, traced as far back as records allow.

Open the site, click anyone to re-centre the tree on them, and press **Evidence** to see every record behind that person: what it says, how sure we are (Proven, Likely or Weak), and where the original is held.

Only people who have died are shown.

Built from `~/personal/genealogy/austin-reed/` with:

    python3 ~/personal/genealogy/build-site.py <dir with index.html> ~/personal/genealogy/austin-reed ~/personal/austin-reed

Then build the crawlable index pages (stories, one page per person, timeline, name index, sitemap):

    python3 ~/personal/genealogy/build-index.py ~/personal/genealogy/austin-reed ~/personal/austin-reed https://0xrancho.github.io/austin-reed/

Themed chapters live in `~/personal/genealogy/austin-reed/chapters/*.md` (format in `chapters/BRIEF.md`).
