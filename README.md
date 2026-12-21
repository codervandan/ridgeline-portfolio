# Ridgeline

**A forkable portfolio by [Daniel Quintana](https://github.com/codervandan).** A Pacific Northwest landscape that changes from daylight to moonlight, projects you can try in the browser, and a learning timeline that connects lessons to code.

![Ridgeline's illustrated Oregon landscape at sunset](assets/images/ridge-day.webp)

## Make your own

1. Use **Fork** to keep a link to the original repository or **Use this template** if your copy is marked as a GitHub template. A downloaded ZIP works too. Extract it first.
2. Open `index.html` in a modern browser. Everything runs locally, including the images, fonts, and three sample demos. No packages, server, or API keys are needed.
3. Edit [portfolio.js](portfolio.js) in a text editor. Save and refresh the page to see your changes.
4. Replace the title and description in [index.html](index.html) so link previews also show your name. Replace the favicon in [assets/mark.svg](assets/mark.svg) if you have a different mark.

The **Made by** line follows the name in your profile. Keep the original license notice with the code. Replace Daniel’s bio, project descriptions, work history, and contact details with your own before you publish.

## Personalize the content

| In `portfolio.js` | What to change |
| --- | --- |
| `name`, `initials`, `role`, `intro` | Use one string per line of the display name. Adjust `h1` in the stylesheet for long names. |
| `status`, `location`, `timeZone` | Give an IANA time zone such as `America/New_York`. An empty status or location hides that element. |
| `email`, `github`, `linkedin`, `contact` | Use a public email and complete HTTPS URLs. Empty social links disappear. |
| `projects` | Add, reorder, or delete objects. A project can have multiple code or demo links, or an empty links array. |
| `bio`, `experience` | Write short paragraphs. Set experience to `[]` to hide the work history. |
| `journey` | Add your milestones and a concrete example for each group. Set to `null` to hide the section and its navigation link. |
| `landscape` | Use wide images with clear space on the left and the subject on the right. The examples are about 2.3 to 1. |
| `repository` | Enter the public GitHub repository URL for the fork button, or leave it blank for automatic detection on standard GitHub Pages domains. |
| `template.archive` | Optionally link a downloadable copy on your own host. Leave it empty unless you host a ZIP. |

### Add a project

Save a 3 by 2 image in `assets/images` and add an object like this one to the `projects` array. Replace the example content and image path.

```js
{
  title: "Trail Log",
  category: "Personal project",
  image: "assets/images/spots.webp",
  summary: "A notebook for recording hikes offline.",
  stack: ["JavaScript", "IndexedDB"],
  problem: "I wanted to record a hike where cell service was unreliable.",
  solution: "I saved each entry on the device and added an export button.",
  detail: "I tested the save and restore flow with the network turned off.",
  links: [],
}
```

A link is a pair such as `["Source code", "https://github.com/your-name/your-project"]`. Projects can also include `note` and `demo`. The built-in demo names are `checkout`, `weather`, and `spots`. Leave out `demo` to show a plain case study. To add your own, implement a new branch in [scripts/demos.js](scripts/demos.js). The examples use local data. They make no purchases, collect no personal data, and call no client systems.

## Change the design

- [styles/site.css](styles/site.css) starts with two color palettes. Adjust the day and night variables together.
- [scripts/site.js](scripts/site.js) handles the project grid, keyboard-accessible dialogs, learning sections, email copy button, and theme. Only layout and theme preferences use browser storage.
- [index.html](index.html) contains the page sections and inline icons. All local paths are relative, so the project also works below a subdirectory.
- Use public information only. Every file you publish is visible to visitors. Leave private notes, restricted screenshots, API credentials, and customer details out of your repository.

## Publish

Commit the contents of this folder with `index.html` at the repository root. Under **Settings** and **Pages**, choose **Deploy from a branch**, the branch containing your files, and **/(root)**. Save and use the address GitHub displays after deployment. On another static host, select this folder as the site root and leave the build command blank.

A repository owner can enable **Template repository** in the repository’s general settings so people can start a project with a fresh history. A fork keeps the relationship to the original.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub template guide](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository)

## Check your copy

If you have Node.js 20 or later, run `node --test tests/portfolio.test.cjs`. The checks cover your configuration, image paths, project links, and sample demo logic. No dependencies are needed. In a browser, also test a narrow phone layout, both themes, keyboard navigation, contact links, and each case study.

## Credits and reuse

Ridgeline was built from scratch for Daniel Quintana with AI coding assistance. The illustrated landscapes and project covers were generated for this template. The [MIT License](LICENSE) covers the template code and accompanying illustrations to the extent rights are held. Daniel's experience and case studies are examples for you to replace.

[DM Sans](assets/fonts/dm-sans-OFL.txt) and [DM Mono](assets/fonts/dm-mono-OFL.txt) are bundled under their SIL Open Font Licenses. Brand marks belong to their respective owners. The learning timeline is a personal account of TripleTen coursework, with original summaries and links to Daniel’s own repositories.
