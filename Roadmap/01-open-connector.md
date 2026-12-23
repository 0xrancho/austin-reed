# 01 · Open connector

**Status:** Planned

## What it is

A simple, read-only connector that anyone can add to ChatGPT, Claude or their own agent. It serves two kinds of reader:

1. **Family researchers.** They ask about an Austin, Warnick, Reed or Ealy ancestor and get back what the archive knows. Each answer carries the claim, how sure we are of it (Proven, Likely, Tradition, Weak), the record behind it, and where the original is held. They can then carry the research on themselves.
2. **Builders.** They want to make an archive like this one for their own family, so they can fetch the methods and tools that made this site.

The connector only reads. Nobody can change the archive through it.

## What it serves

**Research data.** The site already publishes most of this as files:

- people: name, dates, parents, spouses, graded facts
- `evidence.json`: per person, each claim with its record, citation, repository, link and grade
- `stories.json`: the narrative chapters and their sources
- `appears.json`: which stories each person appears in
- an open-leads list: questions the records have not settled yet, so a researcher knows where to dig

**Methods.** These are written for a person or an agent to follow:

- how claims are graded, and the rule that a grade only rises when someone has read the original record
- finding books through library catalogues, then reading the page images themselves; site search and OCR never decide what a source covers
- the free sources used: Internet Archive full text, Library of Congress newspapers, state archives, county histories, FamilySearch under your own sign-in
- the privacy rule: only people who have died are shown, applied by date and a written rule, never by a list of names
- how library and archive requests were worded, and what came back

**Tools.** These let a builder reproduce the site:

- the site generator: the tree page, person pages, story pages, name index, sitemap
- the data format (`people` / `evidence` / `stories`), with a blank starter file
- the map look (brand stylesheet and map artwork)
- the experience pages (survey animation, double cousins, lineage), with notes on adapting them

## Shape, simplest first

1. **Static index (no server).** Add `llms.txt` and a short `connector.md` at the site root. Together they point to the JSON files and the methods, so any agent that can browse can use the archive today.
2. **Small MCP server.** A read-only remote MCP endpoint over the same JSON, which ChatGPT and Claude accept as a custom connector. Tools:
   - `search` and `fetch`, the pair ChatGPT expects for research
   - `get_person`, `get_evidence`, `get_story`, `open_leads`
   - `list_methods`, `get_method`, `get_tool`

   It runs on a free static or edge host and reads the published files. It holds no secrets and no private data.
3. **Builder kit.** Publish the generator and a template repo with a blank data file, so "make me one of these" works end to end.

## Before it ships

- [ ] Choose the host and URL for the MCP endpoint
- [ ] Choose licences: one for the content (e.g. CC BY) and one for the code (e.g. MIT)
- [ ] Move the generator into a public repo and keep only curated research in it. Raw research notes stay private: they hold working material about living relatives.
- [ ] Re-check the privacy rule against everything served, not only the pages
- [ ] Credit the libraries and archives whose scans appear, and follow their reuse terms
- [ ] Write the methods docs from the working notes
