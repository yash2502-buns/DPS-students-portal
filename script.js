/* ================================================
   DPS NADERGUL — PORTAL LOGIC
   Sections marked ORIGINAL are unchanged from your
   existing file. Everything else is new/additive.
================================================ */

/* ---------------- ORIGINAL: grade ---------------- */

function selectGrade(grade)
{

    localStorage.setItem("grade",grade);

    window.location.href="stream.html";

}
// Show selected grade

if(document.getElementById("gradeHeading"))
{

    let grade = localStorage.getItem("grade");

    document.getElementById("gradeHeading").innerHTML =
    grade ? ("Grade " + grade) : "Select Your Stream";

}

/* ---------------- ORIGINAL: stream ---------------- */

function selectStream(stream)
{

    localStorage.setItem("stream",stream);

    window.location.href="subjects.html";

}

// Back button
// ---------- SUBJECT PAGE ----------

if(document.getElementById("coreSubjects"))
{

    let grade = localStorage.getItem("grade");
    let stream = localStorage.getItem("stream");

    document.getElementById("path").innerHTML =
    "🏠 Home  >  Grade " + grade + "  >  " + stream;

    let data = streamSubjects[stream];

    function createButtons(subjects, containerId)
    {

        let container = document.getElementById(containerId);

        subjects.forEach(function(subject){

            let button = document.createElement("button");

            button.innerHTML = subject;

            button.onclick = function(){

                selectSubject(subject);

            };

            container.appendChild(button);

        });

    }

    createButtons(data.core,"coreSubjects");

    createButtons(data.skill,"skillSubjects");

    createButtons(data.elective,"electiveSubjects");

}

/* selectSubject: original behaviour kept, now also records
   the subject into "Recently Viewed" (new, additive only) */
function selectSubject(subject)
{

    localStorage.setItem("subject",subject);

    addRecentlyViewed(subject);

    window.location.href="resources.html";

}
// Resources Page

if(document.getElementById("subjectTitle"))
{

    let grade = localStorage.getItem("grade");

    let stream = localStorage.getItem("stream");

    let subject = localStorage.getItem("subject");

    document.getElementById("resourcePath").innerHTML =
    "Home > Grade " + grade + " > " + stream + " > " + subject;

    document.getElementById("subjectTitle").innerHTML =
    subject;

}

// Open Resource

function openResource(type)
{

    localStorage.setItem("resource",type);

    window.location.href="viewer.html";

}

function goBack()
{

    window.location.href="index.html";

}

/* ---------------- ORIGINAL: viewer page, extended with
   a favourite ⭐ button on every file card ---------------- */

if(document.getElementById("heading"))
{

let grade=localStorage.getItem("grade");

let stream=localStorage.getItem("stream");

let subject=localStorage.getItem("subject");

let resource=localStorage.getItem("resource");

addRecentlyViewed(subject);

document.getElementById("heading").innerHTML=subject;

document.getElementById("resourcePath").innerHTML=

"Home > Grade "+grade+

" > "+stream+

" > "+subject+

" > "+resource;

let files=document.getElementById("files");

for(let i=1;i<=5;i++)
{

let key = subject + "|" + resource + "|" + i;
let fav = isFavourite(key);

files.innerHTML+=`

<div class="fileCard"

onclick="openPDF(${i})">

<div class="fileCardTop">

<h3>${resource} ${i}</h3>

<span class="favStar ${fav ? 'active' : ''}"
data-key="${key}"
onclick="event.stopPropagation(); handleFavClick(this)">${fav ? '★' : '☆'}</span>

</div>

<p>Uploaded by Department of ${subject}</p>

<span class="open">Open PDF →</span>

</div>

`;

}

}

/* openPDF was referenced by the file cards above but was never
   defined anywhere — that's a broken onclick handler. This is a
   static site with no real file storage yet, so this gives safe,
   non-breaking feedback instead of throwing a JS error. Swap the
   alert() for a real link/window.open() once files are hosted. */
function openPDF(num)
{

    let resource = localStorage.getItem("resource") || "resource";

    alert("Opening " + resource + " " + num + " — file preview will be available once documents are uploaded.");

}


/* ================================================
   NEW: FAVOURITES (localStorage only, no backend)
================================================ */

function getFavourites(){
    try {
        return JSON.parse(localStorage.getItem("favourites")) || [];
    } catch (e) {
        return [];
    }
}

function saveFavourites(list){
    localStorage.setItem("favourites", JSON.stringify(list));
}

function isFavourite(key){
    return getFavourites().some(function(f){ return f.key === key; });
}

function toggleFavourite(key, title, subject, type){
    let list = getFavourites();
    let idx = list.findIndex(function(f){ return f.key === key; });

    if(idx > -1){
        list.splice(idx, 1);
    } else {
        list.push({ key: key, title: title, subject: subject, type: type });
    }

    saveFavourites(list);
    return isFavourite(key);
}

function handleFavClick(el){
    let key = el.getAttribute("data-key");
    let parts = key.split("|");
    let subject = parts[0];
    let type = parts[1];
    let num = parts[2];
    let title = type + " " + num;

    let nowFav = toggleFavourite(key, title, subject, type);

    el.textContent = nowFav ? "★" : "☆";
    el.classList.toggle("active", nowFav);
}

/* Favourites page rendering */
if(document.getElementById("favouritesList")){

    let wrap = document.getElementById("favouritesList");
    let favs = getFavourites();

    if(favs.length === 0){
        wrap.innerHTML = "<p>No favourites yet. Tap the ☆ on any resource to save it here.</p>";
    } else {
        favs.forEach(function(item){

            let card = document.createElement("div");
            card.className = "fileCard";

            card.innerHTML =
                '<div class="fileCardTop">' +
                    "<h3>" + item.title + "</h3>" +
                    '<span class="favStar active" data-key="' + item.key + '" onclick="event.stopPropagation(); removeFavouriteCard(this)">★</span>' +
                "</div>" +
                "<p>" + item.subject + " • " + item.type + "</p>" +
                '<span class="open">Open PDF →</span>';

            card.addEventListener("click", function(){
                localStorage.setItem("subject", item.subject);
                localStorage.setItem("resource", item.type);
                window.location.href = "viewer.html";
            });

            wrap.appendChild(card);
        });
    }
}

function removeFavouriteCard(el){
    let key = el.getAttribute("data-key");
    toggleFavourite(key);

    let card = el.closest(".fileCard");
    if(card) card.remove();

    let wrap = document.getElementById("favouritesList");
    if(wrap && wrap.children.length === 0){
        wrap.innerHTML = "<p>No favourites yet. Tap the ☆ on any resource to save it here.</p>";
    }
}


/* ================================================
   NEW: RECENTLY VIEWED (localStorage only)
================================================ */

function addRecentlyViewed(subject){
    if(!subject) return;

    let list = [];
    try {
        list = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
    } catch(e) {
        list = [];
    }

    list = list.filter(function(s){ return s !== subject; });
    list.unshift(subject);
    list = list.slice(0, 5);

    localStorage.setItem("recentlyViewed", JSON.stringify(list));
}

/* Homepage: render Recently Viewed */
if(document.getElementById("recentlyViewedList")){

    let list = [];
    try {
        list = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
    } catch(e) {
        list = [];
    }

    let wrap = document.getElementById("recentlyViewedList");
    let section = document.getElementById("recently-viewed");

    if(list.length === 0){
        if(section) section.style.display = "none";
    } else {
        list.forEach(function(subject){
            let item = document.createElement("button");
            item.type = "button";
            item.className = "recentViewedItem";
            item.innerHTML = "→ " + subject;
            item.onclick = function(){ openQuickResource(subject, null); };
            wrap.appendChild(item);
        });
    }
}


/* ================================================
   NEW: QUICK ACCESS + RECENTLY ADDED navigation helpers
   These never produce a broken link — they always land
   on a page that already has enough data to render.
================================================ */

function openQuickAccessType(type){
    localStorage.setItem("resource", type);

    if(localStorage.getItem("grade") && localStorage.getItem("subject")){
        window.location.href = "viewer.html";
    } else if(localStorage.getItem("grade")){
        window.location.href = "subjects.html";
    } else {
        window.location.href = "stream.html";
    }
}

function openQuickResource(subject, type){
    localStorage.setItem("subject", subject);
    if(type) localStorage.setItem("resource", type);

    addRecentlyViewed(subject);

    if(localStorage.getItem("grade")){
        window.location.href = "viewer.html";
    } else {
        window.location.href = "stream.html";
    }
}

/* Homepage: render Recently Added from data.js */
if(document.getElementById("recentlyAddedGrid") && typeof recentlyAdded !== "undefined"){

    let grid = document.getElementById("recentlyAddedGrid");

    recentlyAdded.forEach(function(item){
        let card = document.createElement("div");
        card.className = "recentCard";
        card.onclick = function(){ openQuickResource(item.subject, item.type); };

        card.innerHTML =
            "<h3>" + item.subject + "</h3>" +
            "<p>" + item.title + "</p>" +
            '<span class="recentTag">' + item.date + "</span>";

        grid.appendChild(card);
    });
}


/* ================================================
   NEW: SEARCH
================================================ */

if(document.getElementById("portalSearch")){

    let input = document.getElementById("portalSearch");
    let resultsBox = document.getElementById("searchResults");

    input.addEventListener("input", function(){

        let query = input.value.trim().toLowerCase();
        resultsBox.innerHTML = "";

        if(query.length === 0){
            resultsBox.classList.remove("open");
            return;
        }

        let source = (typeof SEARCH_INDEX !== "undefined") ? SEARCH_INDEX : [];

        let matches = source.filter(function(item){
            return item.title.toLowerCase().indexOf(query) !== -1 ||
                   item.subject.toLowerCase().indexOf(query) !== -1 ||
                   item.type.toLowerCase().indexOf(query) !== -1;
        }).slice(0, 8);

        if(matches.length === 0){
            resultsBox.innerHTML = '<p class="noResults">No resources found.</p>';
            resultsBox.classList.add("open");
            return;
        }

        matches.forEach(function(item){
            let card = document.createElement("div");
            card.className = "searchResultCard";
            card.onclick = function(){ openQuickResource(item.subject, item.type); };

            card.innerHTML =
                "<h3>" + item.subject + "</h3>" +
                "<p>" + item.title + "</p>" +
                '<span class="recentTag">' + item.type + "</span>";

            resultsBox.appendChild(card);
        });

        resultsBox.classList.add("open");
    });

    document.addEventListener("click", function(e){
        if(e.target !== input && !resultsBox.contains(e.target)){
            resultsBox.classList.remove("open");
        }
    });
}


/* ================================================
   NEW: DARK MODE
================================================ */

(function initTheme(){
    let saved = localStorage.getItem("theme");
    if(saved === "dark"){
        document.documentElement.setAttribute("data-theme", "dark");
    }
})();

function toggleTheme(){
    let isDark = document.documentElement.getAttribute("data-theme") === "dark";

    if(isDark){
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
    }

    updateThemeToggleLabel();
}

function updateThemeToggleLabel(){
    let btn = document.getElementById("themeToggle");
    if(!btn) return;

    let isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.innerHTML = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}


/* ================================================
   NEW: SIDEBAR ENHANCEMENTS
   - fixes the old stray/duplicate "active" markup
   - auto-highlights the current page (works even on
     favourites.html, which the original sidebar didn't
     have a link for)
   - injects Favourites / Recently Viewed links + the
     theme toggle once, so every page stays in sync
     without having to hand-edit every HTML file
================================================ */

(function enhanceSidebar(){

    let sidebar = document.querySelector(".sidebar");
    if(!sidebar) return;

    // Clean up any legacy stray "active" anchors sitting outside the sidebar
    document.querySelectorAll("a.active").forEach(function(a){
        if(!sidebar.contains(a)){ a.remove(); }
    });

    let currentPage = window.location.pathname.split("/").pop() || "index.html";

    // Highlight whichever original nav link matches the current page
    sidebar.querySelectorAll("a[href]").forEach(function(link){
        let linkPage = link.getAttribute("href").split("#")[0];
        if(linkPage === currentPage){
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // Inject Favourites / Recently Viewed links once
    if(!document.getElementById("favouritesLink")){

        let divider = document.createElement("hr");
        divider.className = "sidebarDivider";
        sidebar.appendChild(divider);

        let favLink = document.createElement("a");
        favLink.href = "favourites.html";
        favLink.id = "favouritesLink";
        favLink.innerHTML = "⭐ Favourites";
        if(currentPage === "favourites.html"){ favLink.classList.add("active"); }
        sidebar.appendChild(favLink);

        let recentLink = document.createElement("a");
        recentLink.href = "index.html#recently-viewed";
        recentLink.id = "recentlyViewedLink";
        recentLink.innerHTML = "🕘 Recently Viewed";
        sidebar.appendChild(recentLink);
    }

    // Inject the theme toggle once
    if(!document.getElementById("themeToggle")){
        let toggle = document.createElement("button");
        toggle.type = "button";
        toggle.id = "themeToggle";
        toggle.className = "themeToggle";
        toggle.onclick = toggleTheme;
        sidebar.appendChild(toggle);
        updateThemeToggleLabel();
    }

})();
