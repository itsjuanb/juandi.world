# The Gallery

Open `index.html` to preview. To add this to GitHub Pages, copy the whole `gallery/` folder to the root of the itsjuanb.github.io repository. Link to `/gallery/` from the main site. The gallery already links back to https://itsjuanb.github.io/. No build step or dependencies are required.

## Photos and captions

- Edit the `titles` and `albums` objects in `gallery.js`. The first caption comes from the mockup. The others and the album groupings are drafts. The order of the Featured links in `index.html` controls their viewing order.
- Add the IDs of any photos you edited to `editedPhotos` in `gallery.js`. For example, `new Set(['ridges'])` would add an “edited” label to that photo in the viewer. The set starts empty.
- To expand a collection, place a WebP copy in `photos/`, add its filename without the extension to the album array, and give it a title and an alt description. A new grid tile also needs a smaller image in `tiles/` and a link with a matching `data-photo` in `index.html`.
- The display files are optimized copies with metadata removed. Keep the original photos separately. Info uses `tiles/aircondenserinfo.webp` and Collections uses `tiles/xmaslightsbg.webp`.

## Typography

Anton and Bodoni Moda are bundled with their licenses. The gallery uses Juana when installed on the viewing device. For consistent Juana across devices, put licensed regular and italic webfonts in `fonts/` and append a URL to each Juana src list in `style.css` before its semicolon, for example `, url("fonts/Juana-Regular.woff2") format("woff2")` and `, url("fonts/Juana-Italic.woff2") format("woff2")`. Match the filenames exactly.
