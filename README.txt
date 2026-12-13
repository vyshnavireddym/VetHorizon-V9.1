VETHORIZON V9 — setup notes
===========================
1) TURN ON THE CONTACT FORM (2 minutes)
   - Open contact.html and find:  value="YOUR_ACCESS_KEY_HERE"
   - Replace it with your Web3Forms access key (the key web3forms.com emailed you / shows in its dashboard).
   - In the Web3Forms dashboard, you can also restrict the key to your domain: vethorizon.in
   - Test it once yourself. Visitors then see "Thank you! Your response has been received."
   (The access key is meant to be public in the page; do not share your Web3Forms login.)

2) PUBLISH (GitHub -> Cloudflare Pages)
   - Create a GitHub repository and upload everything in this folder (index.html must be at the top level).
   - Cloudflare dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git -> pick the repository.
   - Build command: leave empty.   Output directory: / (root).
   - Add your custom domain vethorizon.in under the Pages project's Custom domains.
   - Free visitor stats: enable Cloudflare Web Analytics for the project (no code needed).

3) ADD A BLOG POST (3 a month)
   - Open blogs.html, find the comment "ADD A POST", copy the article block, paste it above that comment and edit it.
   - Link it to a LinkedIn post, a PDF, or a new page you create (copy about.html as a starting point).

4) EDIT TEXT
   - Every page is plain HTML. Search for the sentence you want to change and edit it.

5) TO CHECK BEFORE LAUNCH
   - Confirm you may name Dr. Pascal Pineau and Institut Pasteur publicly.
   - Confirm you may use the dairy.jpg and lab.jpg photos (keep the licence/credit if one is required).
   - The GARC rabies certificate has no link yet; add one in about.html when you have it.
   - Open the site with Live Server (not by double-clicking a file).

Files: 6 pages, style.css, script.js, assets/ (logo, mark, og share image, 3 photos), sitemap.xml, robots.txt.
All animal/medical artwork is original line art drawn for this site (inline SVG), so there are no copied plates.
