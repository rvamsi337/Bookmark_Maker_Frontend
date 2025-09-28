# Bookmark Maker Web Page

A simple web application to save and manage bookmarks. Built with HTML, CSS, JavaScript, and event handling concepts.

## Features

- Add bookmarks with site name and site URL.
- Open bookmarked sites in a new browser tab.
- Validation for input fields:
  - Error message if **site name** is empty.
  - Error message if **site URL** is empty.
- Live validation when inputs are cleared after typing.
- Bookmarks displayed as a list of clickable links.

## How to Use

1. Enter a site name in the **Site Name** input field.
2. Enter a valid URL in the **Site URL** input field.
3. Click the **Submit** button.
4. Bookmark will appear in the list below:
   - Each item includes the site name as a clickable link.
   - Clicking the link opens the site in a new tab.
5. If inputs are empty, error messages will be shown below each input field.

## Form Elements

- **Form:** `id="bookmarkForm"`
- **Inputs:**
  - Site Name → `id="siteNameInput"`
  - Site URL → `id="siteUrlInput"`
- **Button:** `id="submitBtn"`
- **Error Messages:**
  - Site Name → `id="siteNameErrMsg"`
  - Site URL → `id="siteUrlErrMsg"`

## Output Container

- Bookmarks List → `id="bookmarksList"`

## Technologies

- HTML5
- CSS3
- JavaScript (ES6)

## File Structure

/bookmark-maker  
│── index.html  
│── style.css  
│── script.js  
└── README.md  
