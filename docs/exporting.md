# Exporting

Choose **Export** to preview and download SVG or PNG. Use **File → Save project** for an editable project ZIP with all uploaded images.

<GuideFigure name="private-export" />

| Format | Best for | Behavior |
|---|---|---|
| Project ZIP | Backup and later editing | Includes the project plus every uploaded image |
| SVG | Documentation, scaling, print | Self-contained image with bundled and uploaded logos embedded |
| PNG | Chats, wikis, broad compatibility | Rendered at 3× when possible, within browser limits |

**Hide network details** is checked whenever the Export dialog opens. It replaces valid IP addresses, MAC addresses, URLs, and email addresses with `[hidden]` in both image formats. Expand **Also hide text** to add up to 30 literal terms, one per line. Matching is case-insensitive; punctuation such as `.` or `+` has no special meaning.

The preview uses the same filtered SVG as the download. Filtering changes only the image being exported. It does not edit the canvas, autosaved project, undo history, project ZIP, or conflict backup.

This is a review aid, not complete anonymization. Add hostnames, private domains, or other custom names explicitly. Text baked into an uploaded logo is unchanged, and a saved project ZIP always keeps the full project details.

Uploaded PNG, JPG, JPEG, WebP, and SVG files are stored on the Atlas server in their original format and referenced from the project. **Save project** includes every referenced upload. The active theme's CSS is embedded in exported SVG and PNG files, so custom card, chip, and text styling carries over; unsafe rules such as `@import` and external image URLs are omitted.

SVG and PNG exports work offline and do not contact the original file location. They cannot be imported to restore an editable project. Keep a project ZIP backup too.

Service links are dashboard-only. They remain in the project and browser storage but never appear in SVG or PNG exports. See [Dashboard and default project](/dashboard).
