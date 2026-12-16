# Revision site

## Put it online
1. On GitHub, create a public repository named `yourusername.github.io`.
2. Upload everything inside this folder (not the folder itself), keeping the subfolders.
3. Wait a few minutes, then open https://yourusername.github.io

## Add a lecture
1. Copy `linear-algebra/lecture02.html` to `linear-algebra/lecture03.html`.
2. In the new file, change the title, video link (VIDEO_LINK), notes and questions.
3. In `linear-algebra/index.html`, add:
   `<li><a href="lecture03.html">Lecture 3: Title</a></li>`

## Rename a subject
Change the name in `index.html` and in that subject's `index.html` and lecture pages.

## Play videos on your own computer
Double-clicking the HTML file gives YouTube "Error 153". Instead, open a terminal in this folder and run:

    python -m http.server 8000

Then open http://localhost:8000 in your browser. On GitHub Pages this step is not needed.
