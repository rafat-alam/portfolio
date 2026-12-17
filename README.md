# Rafat Alam • Portfolio

Extract the entire ZIP. Open **index.html** in your browser to preview the site.
To edit it, open the extracted folder in VS Code, save your changes and refresh
the browser. The site uses plain HTML, CSS and JavaScript and needs no installation.

## Editing guide

| To change | Open | Find |
| --- | --- | --- |
| Intro, role and links | index.html | `<!-- Home -->` |
| Projects and dates | index.html | `<!-- Projects -->` |
| Leadership roles | index.html | `<!-- Experience -->` |
| Ratings and rankings | index.html | `<!-- Achievements -->` |
| Education, coursework and languages | index.html | `<!-- About -->` |
| Technology and skill lists | index.html | `<!-- Skills -->` |
| Email, phone and location | index.html | `<!-- Contact -->` |
| Accent and text colors | css/style.css | `:root` |
| Mobile layout | css/style.css | `@media` |
| Menu and active section | js/navigation.js | `highlightSection` |
| Animation speed and density | js/particles.js | `settings` |
| Animation colors | js/particles.js | `palette` |
| Résumé | assets/Rafat-Alam.pdf | Replace the PDF using the same filename |

## Common changes

- To add a project, copy a complete `<details open>…</details>` block inside
  the projects section. Edit its title, dates, description, bullet points and tags.
  Remove the word `open` if you want it collapsed initially.
- To link a specific project, insert a link inside its article. The original
  résumé points all three projects to the same GitHub profile.
- To update the problems solved total, search for `1,250+` in both the introduction
  and the achievements section. Update the résumé separately if needed.
- To change contact details, search the whole HTML file for the old values.
  Update the displayed text as well as the `mailto:` and `tel:` destinations.
- To reduce drawing work, lower the ring counts in the animation settings.
  The pause control and the system's reduced motion setting are supported.

## Hosting

For a static host, put index.html and the assets, css and js folders together
at the root of the published directory. Preserve filenames and capitalization.
Local edits are independent of the existing hosted site.

Before sharing publicly, review the phone number, email and location in both
the page and the downloadable résumé.
