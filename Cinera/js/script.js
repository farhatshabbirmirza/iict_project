/* =====================================================
   Cinera - ALL JAVASCRIPT (one file for the whole website)
   Parts of this file, in order:
   1. Movie data (used by the Details page)
   2. Shared code: mobile menu, header shadow, fade-in (every page)
   3. Details page code (details.html)
   4. Contact form code (contact.html)
   5. Explore page code (explore.html)
   6. Recommend page code (interactive.html)
   7. Header search code (every page)

   Every part first checks that its elements exist on the
   current page, so one file can safely be loaded everywhere.
   ===================================================== */


/* ---------- 1. MOVIE DATA ---------- */

const movies = [

  {
    id: "godfather",                      // used in the link: details.html?movie=godfather
    title: "The Godfather",
    genre: "Crime / Thriller",
    year: 1972,
    runtime: "2h 55m",
    rated: "R",
    rating: "9.2",
    director: "Francis Ford Coppola",
    synopsis: "A powerful crime family faces the weight of loyalty, succession and violence as the aging patriarch hands control to his reluctant son. Quiet intensity and moral tension define every scene.",
    poster: "images/the-godfather.jpg",
    cast: [
      { name: "Marlon Brando", role: "Vito Corleone" },
      { name: "Al Pacino", role: "Michael Corleone" },
      { name: "James Caan", role: "Sonny Corleone" }
    ],
    songs: [
      { title: "Speak Softly Love", artist: "Andy Williams", cover: "images/song-speak-softly-love.jpg" },
      { title: "The Godfather Waltz", artist: "Nino Rota", cover: "images/song-the-godfather-waltz.jpg" }
    ]
  },

    {
    id: "goodfellas",
    title: "Goodfellas",
    genre: "Crime / Drama",
    year: 1990,
    runtime: "2h 26m",
    rated: "R",
    rating: "8.7",
    director: "Martin Scorsese",
    synopsis: "A young man rises through the ranks of a New York crime family, drawn in by the money, the power and the loyalty. As paranoia and violence close in, the glamorous life he wanted begins to fall apart.",
    poster: "images/goodfellas.jpg",
    cast: [
      { name: "Ray Liotta", role: "Henry Hill" },
      { name: "Robert De Niro", role: "James Conway" },
      { name: "Joe Pesci", role: "Tommy DeVito" }
    ],
    songs: [
      { title: "Rags to Riches", artist: "Tony Bennett", cover: "images/song-rags-to-riches.jpg" },
      { title: "Layla", artist: "Derek and the Dominos", cover: "images/song-layla.jpg" }
    ]
  },

  {
    id: "shutterisland",
    title: "Shutter Island",
    genre: "Mystery / Thriller",
    year: 2010,
    runtime: "2h 18m",
    rated: "R",
    rating: "8.2",
    director: "Martin Scorsese",
    synopsis: "A U.S. Marshal travels to a remote island hospital for the criminally insane to investigate a patient's disappearance. As a storm traps him there, the line between the case and his own mind starts to blur.",
    poster: "images/shutter-island.jpg",
    cast: [
      { name: "Leonardo DiCaprio", role: "Teddy Daniels" },
      { name: "Mark Ruffalo", role: "Chuck Aule" },
      { name: "Ben Kingsley", role: "Dr. Cawley" }
    ],
    songs: [
      { title: "On the Nature of Daylight", artist: "Max Richter", cover: "images/song-on-the-nature-of-daylight.jpg" },
      { title: "Fog Tropes", artist: "Ingram Marshall", cover: "images/song-fog-tropes.jpg" }
    ]
  },

  {
    id: "rushhour",
    title: "Rush Hour",
    genre: "Comedy",
    year: 1998,
    runtime: "1h 38m",
    rated: "PG-13",
    rating: "7.0",
    director: "Brett Ratner",
    synopsis: "A fast-talking detective and a Hong Kong inspector are forced to team up to rescue a kidnapped girl. Their clashing styles lead to chaos, laughs and plenty of action.",
    poster: "images/rush-hour.jpg",
    cast: [
      { name: "Jackie Chan", role: "Inspector Lee" },
      { name: "Chris Tucker", role: "Detective Carter" },
      { name: "Tom Wilkinson", role: "Griffin" }
    ],
    songs: [
      { title: "War", artist: "Edwin Starr", cover: "images/song-war.jpg" },
      { title: "Don't Stop 'Til You Get Enough", artist: "Michael Jackson", cover: "images/song-don-t-stop-til-you-get-enough.jpg" }
    ]
  },

    {
    id: "homealone",
    title: "Home Alone",
    genre: "Comedy",
    year: 1990,
    runtime: "1h 43m",
    rated: "PG",
    rating: "7.7",
    director: "Chris Columbus",
    synopsis: "A young boy is accidentally left behind when his family flies off for Christmas. Alone in the house, he must defend it from two clumsy burglars using a series of clever and chaotic traps.",
    poster: "images/home-alone.jpg",
    cast: [
      { name: "Macaulay Culkin", role: "Kevin McCallister" },
      { name: "Joe Pesci", role: "Harry" },
      { name: "Daniel Stern", role: "Marv" }
    ],
    songs: [
      { title: "Somewhere in My Memory", artist: "John Williams", cover: "images/song-somewhere-in-my-memory.jpg" },
      { title: "Christmas (Baby Please Come Home)", artist: "Darlene Love", cover: "images/song-christmas-baby-please-come-home.jpg" }
    ]
  },

  {
    id: "hangover",
    title: "The Hangover",
    genre: "Comedy",
    year: 2009,
    runtime: "1h 40m",
    rated: "R",
    rating: "7.7",
    director: "Todd Phillips",
    synopsis: "Three friends wake up after a wild bachelor party in Las Vegas with no memory of the night and no sign of the groom. They have to piece together what happened before the wedding.",
    poster: "images/the-hangover.jpg",
    cast: [
      { name: "Bradley Cooper", role: "Phil" },
      { name: "Ed Helms", role: "Stu" },
      { name: "Zach Galifianakis", role: "Alan" }
    ],
    songs: [
      { title: "Can't Tell Me Nothing", artist: "Kanye West", cover: "images/song-can-t-tell-me-nothing.jpg" },
      { title: "Who Let the Dogs Out", artist: "Baha Men", cover: "images/song-who-let-the-dogs-out.jpg" }
    ]
  },

  {
    id: "lalaland",
    title: "La La Land",
    genre: "Romance / Musical",
    year: 2016,
    runtime: "2h 8m",
    rated: "PG-13",
    rating: "8.0",
    director: "Damien Chazelle",
    synopsis: "A jazz pianist and an aspiring actress fall in love while chasing their dreams in Los Angeles. As their careers begin to take off, they have to decide what they are willing to give up to keep both the dream and each other.",
    poster: "images/la-la-land.jpg",
    cast: [
      { name: "Ryan Gosling", role: "Sebastian" },
      { name: "Emma Stone", role: "Mia" },
      { name: "John Legend", role: "Keith" }
    ],
    songs: [
      { title: "City of Stars", artist: "Ryan Gosling and Emma Stone", cover: "images/song-city-of-stars.jpg" },
      { title: "Another Day of Sun", artist: "La La Land Cast", cover: "images/song-another-day-of-sun.jpg" }
    ]
  },

  {
    id: "titanic",
    title: "Titanic",
    genre: "Romance / Drama",
    year: 1997,
    runtime: "3h 14m",
    rated: "PG-13",
    rating: "7.9",
    director: "James Cameron",
    synopsis: "A young artist and a first-class passenger fall in love aboard the ill-fated ocean liner on its maiden voyage. Their romance is tested by class, family pressure and the disaster that waits in the North Atlantic.",
    poster: "images/titanic.jpg",
    cast: [
      { name: "Leonardo DiCaprio", role: "Jack Dawson" },
      { name: "Kate Winslet", role: "Rose DeWitt Bukater" },
      { name: "Billy Zane", role: "Cal Hockley" }
    ],
    songs: [
      { title: "My Heart Will Go On", artist: "Celine Dion", cover: "images/song-my-heart-will-go-on.jpg" },
      { title: "Never an Absolution", artist: "James Horner", cover: "images/song-never-an-absolution.jpg" }
    ]
  },

  {
    id: "prideandprejudice",
    title: "Pride and Prejudice",
    genre: "Romance / Drama",
    year: 2005,
    runtime: "2h 9m",
    rated: "PG",
    rating: "7.8",
    director: "Joe Wright",
    synopsis: "In rural England, the sharp-witted Elizabeth Bennet has no plans to marry for convenience. Her first impressions of the proud Mr. Darcy are poor, but pride and prejudice on both sides slowly give way to something deeper.",
    poster: "images/pride-and-prejudice.jpg",
    cast: [
      { name: "Keira Knightley", role: "Elizabeth Bennet" },
      { name: "Matthew Macfadyen", role: "Mr. Darcy" },
      { name: "Brenda Blethyn", role: "Mrs. Bennet" }
    ],
    songs: [
      { title: "Dawn", artist: "Dario Marianelli", cover: "images/song-dawn.jpg" },
      { title: "Liz on Top of the World", artist: "Dario Marianelli", cover: "images/song-liz-on-top-of-the-world.jpg" }
    ]
  },

  {
    id: "topgun",
    title: "Top Gun: Maverick",
    genre: "Action / Drama",
    year: 2022,
    runtime: "2h 10m",
    rated: "PG-13",
    rating: "8.2",
    director: "Joseph Kosinski",
    synopsis: "After more than thirty years of service, Maverick is still pushing the limits as a top naval test pilot. He is called back to train a new generation for a dangerous mission, and has to face his own past to lead them.",
    poster: "images/top-gun-maverick.jpg",
    cast: [
      { name: "Tom Cruise", role: "Pete 'Maverick' Mitchell" },
      { name: "Miles Teller", role: "Bradley 'Rooster' Bradshaw" },
      { name: "Jennifer Connelly", role: "Penny Benjamin" }
    ],
    songs: [
      { title: "Hold My Hand", artist: "Lady Gaga", cover: "images/song-hold-my-hand.jpg" },
      { title: "Danger Zone", artist: "Kenny Loggins", cover: "images/song-danger-zone.jpg" }
    ]
  },

  {
    id: "f1",
    title: "F1",
    genre: "Action / Sport",
    year: 2025,
    runtime: "2h 36m",
    rated: "PG-13",
    rating: "7.7",
    director: "Joseph Kosinski",
    synopsis: "A veteran driver returns to Formula 1 to help a struggling team and mentor its ambitious young star. On and off the track, the two rivals must learn to trust each other if the team is going to survive the season.",
    poster: "images/f1.jpg",
    cast: [
      { name: "Brad Pitt", role: "Sonny Hayes" },
      { name: "Damson Idris", role: "Joshua Pearce" },
      { name: "Javier Bardem", role: "Ruben Cervantes" }
    ],
    songs: [
      { title: "Don't Stop Me Now", artist: "Queen", cover: "images/song-don-t-stop-me-now.jpg" },
      { title: "Highway to Hell", artist: "AC/DC", cover: "images/song-highway-to-hell.jpg" }
    ]
  },

  {
    id: "oppenheimer",
    title: "Oppenheimer",
    genre: "Action / Drama",
    year: 2023,
    runtime: "3h",
    rated: "R",
    rating: "8.3",
    director: "Christopher Nolan",
    synopsis: "The story of J. Robert Oppenheimer and the secret wartime project to build the first atomic bomb. As success draws closer, the weight of the discovery and the politics around it begin to close in on him.",
    poster: "images/oppenheimer.jpg",
    cast: [
      { name: "Cillian Murphy", role: "J. Robert Oppenheimer" },
      { name: "Emily Blunt", role: "Kitty Oppenheimer" },
      { name: "Robert Downey Jr.", role: "Lewis Strauss" }
    ],
    songs: [
      { title: "Can You Hear the Music", artist: "Ludwig Goransson", cover: "images/song-can-you-hear-the-music.jpg" },
      { title: "Fission", artist: "Ludwig Goransson", cover: "images/song-fission.jpg" }
    ]
  }
];

/* Works out which of our four genres a movie belongs to.
   It looks for a keyword in the movie's genre text, e.g. "Romance / Drama" -> "romance". */
function getCategory(movie) {
  const text = movie.genre.toLowerCase();
  if (text.includes("romance")) { return "romance"; }
  if (text.includes("comedy")) { return "comedy"; }
  if (text.includes("action")) { return "action"; }
  return "crime";   // Crime, Mystery and Thriller films
}

/* ---------- 2. SHARED CODE (every page) ---------- */

function setupSite() {

  // Mobile menu: show or hide the links when the Menu button is clicked
  const menuButton = document.querySelector(".menu-toggle");
  const navList = document.querySelector(".nav-list");

  if (menuButton && navList) {
    menuButton.addEventListener("click", function () {
      // "toggle" adds the class "open" if it is missing, removes it if it is there
      const isOpen = navList.classList.toggle("open");

      // Tell screen readers whether the menu is open
      menuButton.setAttribute("aria-expanded", isOpen);
    });
  }

  // Header shadow: add the "scrolled" class after scrolling 20 pixels down
  const header = document.querySelector(".site-header");

  if (header) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }

  // Fade-in on scroll: an "observer" tells us when an element appears on screen
  const fadeItems = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Add "visible" so the CSS fades the element in
        entry.target.classList.add("visible");
        // Stop watching it - we only need to fade it in once
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });   // 15% of the element must be visible

  fadeItems.forEach(function (item) {
    observer.observe(item);
  });
}


/* ---------- 3. DETAILS PAGE (details.html) ---------- */

function setupDetailsPage() {

  // Only run on the details page
  if (!document.getElementById("movie-title")) {
    return;
  }

  // Work out which movie to show: read the part of the link after the "?"
  const params = new URLSearchParams(window.location.search);
  const movieId = params.get("movie");   // e.g. "godfather" (or null if missing)

  // Look through the movies list for a matching id
  let movie = movies.find(function (m) {
    return m.id === movieId;
  });

  // If nothing matched (or no id was given), show the first movie
  if (!movie) {
    movie = movies[0];
  }

  // Gets the first letters of a name: "Al Pacino" -> "AP"
  function getInitials(name) {
    return name
      .split(" ")
      .map(function (word) { return word[0]; })
      .slice(0, 2)
      .join("");
  }

  // Builds a link to search for a song on YouTube
  function youtubeLink(song) {
    const search = encodeURIComponent(song.title + " " + song.artist);
    return "https://www.youtube.com/results?search_query=" + search;
  }

  // Builds a link to search for a song on Spotify
  function spotifyLink(song) {
    const search = encodeURIComponent(song.title + " " + song.artist);
    return "https://open.spotify.com/search/" + search;
  }

  // The two icons are small SVG pictures stored here so we can reuse them
  const youtubeIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>';

  const spotifyIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      // outline circle + three curved "sound wave" lines (drawn with strokes, no fill)
      '<circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M6.5 9.2c3.8-1.1 8.200-.7 11.500 1.300M7.200 12.600c3.200-.9 6.400-.5 9.100 1.100M8 15.800c2.500-.7 4.800-.4 6.800.8" ' +
            'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '</svg>';

  // Change the browser tab title
  document.title = movie.title + " | Cinera";

  // Text pieces: find each element by its id and put the movie's info inside
  document.getElementById("movie-genre").textContent = movie.genre;
  document.getElementById("movie-title").textContent = movie.title;
  document.getElementById("movie-meta").textContent =
    movie.year + " · " + movie.runtime + " · " + movie.rated;
  document.getElementById("movie-rating").textContent = "★ " + movie.rating;
  document.getElementById("movie-director-line").textContent =
    "Directed by " + movie.director;
  document.getElementById("movie-synopsis").textContent = movie.synopsis;
  document.getElementById("info-director").textContent = movie.director;
  document.getElementById("info-year").textContent = movie.year;
  document.getElementById("info-runtime").textContent = movie.runtime;
  document.getElementById("info-genre").textContent = movie.genre;

  // Poster image (alt text describes the image for screen readers)
  const poster = document.getElementById("movie-poster");
  poster.src = movie.poster;
  poster.alt = "Poster for " + movie.title;

  // Build the cast cards
  const castRow = document.getElementById("cast-row");

  movie.cast.forEach(function (actor) {
    castRow.innerHTML +=
      '<div class="cast-card">' +
        '<div class="cast-initials">' + getInitials(actor.name) + '</div>' +
        '<div>' +
          '<h3>' + actor.name + '</h3>' +
          '<p>as ' + actor.role + '</p>' +
        '</div>' +
      '</div>';
  });

  // Build the song cards (a cover and two icon links for each song)
  const songsGrid = document.getElementById("songs-grid");

  movie.songs.forEach(function (song) {
    songsGrid.innerHTML +=
      '<article class="song-card">' +
        '<img class="song-cover" src="' + song.cover + '" ' +
             'alt="Cover art for ' + song.title + '">' +
        '<div class="song-text">' +
          '<h3>' + song.title + '</h3>' +
          '<p>' + song.artist + '</p>' +
          '<div class="song-links">' +
            '<a class="icon-link" href="' + youtubeLink(song) + '" ' +
               'target="_blank" rel="noopener" ' +
               'aria-label="Listen to ' + song.title + ' on YouTube">' + youtubeIcon + '</a>' +
            '<a class="icon-link" href="' + spotifyLink(song) + '" ' +
               'target="_blank" rel="noopener" ' +
               'aria-label="Listen to ' + song.title + ' on Spotify">' + spotifyIcon + '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  });

  // Related films: the other movies from the same genre group, each linking to its own details page
  const relatedGrid = document.getElementById("related-grid");
  if (relatedGrid) {
    const myCategory = getCategory(movie);
    const related = movies.filter(function (m) {
      return m.id !== movie.id && getCategory(m) === myCategory;
    });

    related.forEach(function (m) {
      const link = document.createElement("a");
      link.className = "movie-card";
      link.href = "details.html?movie=" + m.id;

      const img = document.createElement("img");
      img.src = m.poster;
      img.alt = "Poster for " + m.title;

      const info = document.createElement("div");
      info.className = "movie-card-info";
      info.innerHTML = "<h3></h3><p></p>";
      info.querySelector("h3").textContent = m.title;
      info.querySelector("p").textContent = m.genre + " · " + m.year;

      link.appendChild(img);
      link.appendChild(info);
      relatedGrid.appendChild(link);
    });
  }
}


/* ---------- 4. CONTACT FORM (contact.html) ---------- */

function setupContactForm() {

  const form = document.getElementById("contact-form");

  // Only run on the contact page
  if (!form) {
    return;
  }

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const successMessage = document.getElementById("form-success");

  // Show an error under a field
  function showError(input, message) {
    const errorBox = document.getElementById(input.id + "-error");
    errorBox.textContent = message;
    input.setAttribute("aria-invalid", "true");
  }

  // Clear an error
  function clearError(input) {
    const errorBox = document.getElementById(input.id + "-error");
    errorBox.textContent = "";
    input.removeAttribute("aria-invalid");
  }

  // Functions to check the fields and return true or false
  function checkName() {
    if (nameInput.value.trim() === "") {
      showError(nameInput, "Please enter your name."); return false;
    }
    clearError(nameInput); return true;
  }

  function checkEmail() {
    const email = emailInput.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
      showError(emailInput, "Please enter your email address.");
      return false;
    }
    if (!pattern.test(email)) {
      showError(emailInput, "Please enter a valid email, like name@example.com.");
      return false;
    }
    clearError(emailInput); return true;
  }

  function checkSubject() {
    if (subjectInput.value.trim() === "") {
      showError(subjectInput, "Please enter a subject."); return false;
    }
    clearError(subjectInput); return true;
  }

  function checkMessage() {
    const text = messageInput.value.trim();
    if (text === "") {
      showError(messageInput, "Please write a message."); return false;
    }
    if (text.length < 10) {
      showError(messageInput, "Your message should be at least 10 characters long."); return false;
    }
    clearError(messageInput); return true;
  }

  // Run the checks when the Send button is pressed
  form.addEventListener("submit", function (event) {
    event.preventDefault();   // page doesn't reload
    const nameOk = checkName();
    const emailOk = checkEmail();
    const subjectOk = checkSubject();
    const messageOk = checkMessage();

    if (nameOk && emailOk && subjectOk && messageOk) {
      successMessage.textContent = "Thank you! This is a student project so nothing has been actually sent.";
      successMessage.classList.add("visible");
      form.reset();
    } else {
      successMessage.textContent = "";
      successMessage.classList.remove("visible");
    }
  });

  // Also check a field when the user leaves it, not only when Send is pressed
  nameInput.addEventListener("blur", checkName);
  emailInput.addEventListener("blur", checkEmail);
  subjectInput.addEventListener("blur", checkSubject);
  messageInput.addEventListener("blur", checkMessage);
}


/* ---------- 5. EXPLORE PAGE (explore.html) ---------- */

function setupExplorePage() {

  // Only run on the explore page
  if (!document.getElementById("stage")) {
    return;
  }

  // ===== THE DATA =====
  // One object per filmmaker. To add someone, copy a block and change the values.
  // Portrait image:   images/director-<id>.jpg
  // Famous-film image: images/work-<id>.jpg   (if missing, a coloured stand-in shows)
  var people = [
    { id: "hitchcock", name: "Alfred Hitchcock",  title: "Director and Producer",         roles: ["Director", "Producer"],           timeline: "1899 - 1980",  work: "Psycho",              hue: 0 },
    { id: "spielberg", name: "Steven Spielberg",  title: "Director and Producer",         roles: ["Director", "Producer"],           timeline: "Born 1946",    work: "Jaws",                hue: 200 },
    { id: "scorsese",  name: "Martin Scorsese",   title: "Director, Writer and Producer", roles: ["Director", "Writer", "Producer"], timeline: "Born 1942",    work: "The Irishman",        hue: 215 },
    { id: "de-niro",   name: "Robert De Niro",    title: "Actor, Producer and Director",  roles: ["Actor", "Producer", "Director"],  timeline: "Born 1943",    work: "Goodfellas",          hue: 45 },
    { id: "tarantino", name: "Quentin Tarantino", title: "Director and Writer",           roles: ["Director", "Writer"],             timeline: "Born 1963",    work: "Pulp Fiction",        hue: 35 },
    { id: "burton",    name: "Tim Burton",        title: "Director and Producer",         roles: ["Director", "Producer"],           timeline: "Born 1958",    work: "Edward Scissorhands", hue: 270 },
    { id: "peele",     name: "Jordan Peele",      title: "Director, Writer and Producer", roles: ["Director", "Writer", "Producer"], timeline: "Born 1979",    work: "Get Out",             hue: 10 },
    { id: "nolan",     name: "Christopher Nolan", title: "Director, Writer and Producer", roles: ["Director", "Writer", "Producer"], timeline: "Born 1970",    work: "Interstellar",        hue: 205 }
  ];

  // ===== 2. PAGE ELEMENTS =====
  var stage        = document.getElementById("stage");
  var prevBtn      = document.getElementById("prevBtn");
  var nextBtn      = document.getElementById("nextBtn");

  // ===== 3. REEL SETTINGS AND STATE =====
  var GAP = 22;                 // space between cards in pixels
  var SCROLL_SPEED = 55;        // how fast the reel moves, pixels per second
  var CURVE_ANGLE = 38;         // how much the outer cards turn (degrees)

  var items = [];               // the card elements on the stage
  var offset = 0;               // how far the reel has moved
  var currentSpeed = 0;         // current speed (eases up and down smoothly)
  var pending = 0;              // distance still to move after an arrow click
  var hoveredItem = null;       // the card the mouse is over
  var looping = true;           // false when there are too few cards to scroll
  var cardWidth = 230;
  var step = 252;               // card width + gap
  var total = 0;                // length of the whole looping row
  var startX = 0;               // where the first card sits when not looping
  var lastTime = 0;

  // People who prefer less motion get no automatic scrolling
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ===== 4. BUILD THE CARDS =====
  function makeCard(person) {
    var card = document.createElement("div");
    card.className = "poster-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-pressed", "false");
    card.setAttribute("aria-label", person.name + ", " + person.title + ". Press to see " + person.work + ".");

    // Front = the person. Back = their most famous film.
    card.innerHTML =
      '<div class="flip">' +
        '<div class="face front">' +
          '<div class="fallback" style="background: linear-gradient(160deg, #5B0F18, #0B0B0B);"><span class="fb-title">' + person.name + '</span></div>' +
          '<img src="images/director-' + person.id + '.jpg" alt="Portrait of ' + person.name + '">' +
          '<div class="caption"><strong>' + person.name + '</strong><span>' + person.title + '</span><span>' + person.timeline + '</span></div>' +
        '</div>' +
        '<div class="face back">' +
          '<div class="fallback" style="background: linear-gradient(160deg, hsl(' + person.hue + ', 70%, 38%), hsl(' + (person.hue + 40) + ', 65%, 14%));"><span class="fb-title">' + person.work + '</span></div>' +
          '<img src="images/work-' + person.id + '.jpg" alt="Poster for ' + person.work + '">' +
          '<div class="caption"><strong>' + person.work + '</strong><span>A defining film for ' + person.name + '</span></div>' +
        '</div>' +
      '</div>';

    // If an image file is missing, remove it so the coloured stand-in shows
    card.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () { this.remove(); });
    });

    // Click (or Enter / Space) turns the card over
    function toggleFlip() {
      var nowFlipped = card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", nowFlipped ? "true" : "false");
    }
    function turnBack() {
      card.classList.remove("flipped");
      card.setAttribute("aria-pressed", "false");
    }

    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleFlip();
      }
    });

    // Hovering pauses the reel; moving away turns the card back to the portrait
    card.addEventListener("mouseenter", function () { hoveredItem = card; });
    card.addEventListener("mouseleave", function () { hoveredItem = null; turnBack(); });
    card.addEventListener("focus", function () { hoveredItem = card; });
    card.addEventListener("blur", function () { hoveredItem = null; turnBack(); });

    card.hover = 0; // 0 = normal, 1 = fully pulled forward
    return card;
  }

  function buildReel(list) {
    stage.innerHTML = "";
    items = [];
    hoveredItem = null;
    offset = 0;
    pending = 0;

    if (list.length === 0) { return; }

    var stageWidth = stage.clientWidth;

    // Measure one card to learn its width
    var probe = makeCard(list[0]);
    stage.appendChild(probe);
    cardWidth = probe.offsetWidth;
    stage.removeChild(probe);
    step = cardWidth + GAP;

    // With 4 or more people the reel loops forever. With fewer, the cards sit in the middle.
    looping = list.length >= 4;

    // Repeat the list until the row is long enough to fill the screen
    var repeats = 1;
    if (looping) {
      while (list.length * repeats * step < stageWidth + step * 2 && repeats < 8) {
        repeats++;
      }
    }

    for (var r = 0; r < repeats; r++) {
      list.forEach(function (person) {
        var card = makeCard(person);
        stage.appendChild(card);
        items.push(card);
      });
    }

    total = items.length * step;
    startX = (stageWidth - (items.length * step - GAP)) / 2;
  }

  // ===== 5. POSITION EVERY CARD EACH FRAME =====
  function mod(a, n) {
    return ((a % n) + n) % n;
  }

  function layoutCards(dt) {
    var stageWidth = stage.clientWidth;
    var half = stageWidth / 2;

    items.forEach(function (card, i) {
      // Where is this card along the row?
      var x;
      if (looping) {
        x = mod(i * step - offset, total) - step;  // wraps round so the reel never ends
      } else {
        x = startX + i * step;
      }

      // d is how far the card is from the middle: -1 at the left edge, 0 centre, +1 right edge
      var d = (x + cardWidth / 2 - half) / half;
      if (d > 1.4) { d = 1.4; }
      if (d < -1.4) { d = -1.4; }

      // Ease the hover effect in and out
      var target = (card === hoveredItem) ? 1 : 0;
      card.hover += (target - card.hover) * Math.min(1, dt * 8);

      // THE CURVE: outer cards turn inwards and sit slightly closer, the centre sits further back
      var angle = -d * CURVE_ANGLE * (1 - card.hover * 0.9);
      var depth = Math.abs(d) * 110 - 110 + card.hover * 140;
      var scale = 1 + card.hover * 0.18;

      card.style.transform =
        "translate3d(" + x + "px, 0, " + depth + "px) rotateY(" + angle + "deg) scale(" + scale + ")";
      card.style.zIndex = card.hover > 0.05 ? 10 : 1;
    });
  }

  // ===== 6. THE ANIMATION LOOP =====
  function frame(time) {
    var dt = (time - lastTime) / 1000;
    lastTime = time;
    if (dt > 0.05) { dt = 0.05; }   // avoid big jumps if the tab was in the background

    // Slow to a stop when a card is hovered, speed back up when it is not
    var targetSpeed = (hoveredItem || reduceMotion || !looping) ? 0 : SCROLL_SPEED;
    currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 5);
    offset += currentSpeed * dt;

    // Arrow button movement (eases through the distance that is left)
    if (pending !== 0) {
      var move = Math.min(Math.abs(pending), 900 * dt) * (pending > 0 ? 1 : -1);
      offset += move;
      pending -= move;
    }

    layoutCards(dt);
    requestAnimationFrame(frame);
  }

  // ===== 7. CONNECT EVERYTHING =====
  // Arrows push the reel by about two cards
  prevBtn.addEventListener("click", function () { pending -= step * 2; });
  nextBtn.addEventListener("click", function () { pending += step * 2; });

  // Rebuild if the window size changes
  window.addEventListener("resize", function () { buildReel(people); });

  // Start
  buildReel(people);
  requestAnimationFrame(function (time) {
    lastTime = time;
    frame(time);
  });
}


/* ---------- 6. RECOMMEND PAGE (interactive.html) ---------- */

function setupInteractivePage() {

  // Only run on the recommend page
  if (!document.getElementById("genreRow")) {
    return;
  }

  // ===== THE DATA =====
  // Four genres, each with its top three movies (in order: 1, 2, 3).
  // "link" opens the Details page for that movie (details.html?movie=<id>, ids come from the movie data above).
  // Poster images go in images/<id>.jpg
  // Genre collage images go in images/genre-<genre id>.jpg
  // "hue" (0-360) only sets the colour of the stand-in poster if an image file is missing.
  var genres = [
    {
      id: "romance",
      number: "01",
      label: "Romance",
      height: 560,
      background: "linear-gradient(170deg, #5B0F18 0%, #0B0B0B 80%)",
      movies: [
        { id: "la-la-land",          title: "La La Land",          year: 2016, director: "Damien Chazelle", stars: "Ryan Gosling, Emma Stone",                    link: "details.html?movie=lalaland", hue: 260 },
        { id: "titanic",             title: "Titanic",             year: 1997, director: "James Cameron",   stars: "Leonardo DiCaprio, Kate Winslet",             link: "details.html?movie=titanic", hue: 200 },
        { id: "pride-and-prejudice", title: "Pride and Prejudice", year: 2005, director: "Joe Wright",      stars: "Keira Knightley, Matthew Macfadyen",          link: "details.html?movie=prideandprejudice", hue: 95 }
      ]
    },
    {
      id: "crime-horror-thriller",
      number: "02",
      label: "Crime / Horror / Thriller",
      height: 450,
      background: "linear-gradient(190deg, #0B0B0B 20%, #5B0F18 100%)",
      movies: [
        { id: "the-godfather",  title: "The Godfather",  year: 1972, director: "Francis Ford Coppola", stars: "Marlon Brando, Al Pacino, James Caan",    link: "details.html?movie=godfather", hue: 30 },
        { id: "shutter-island", title: "Shutter Island", year: 2010, director: "Martin Scorsese",      stars: "Leonardo DiCaprio, Mark Ruffalo",         link: "details.html?movie=shutterisland", hue: 215 },
        { id: "goodfellas",     title: "Goodfellas",     year: 1990, director: "Martin Scorsese",      stars: "Robert De Niro, Ray Liotta, Joe Pesci",   link: "details.html?movie=goodfellas", hue: 0 }
      ]
    },
    {
      id: "comedy",
      number: "03",
      label: "Comedy",
      height: 560,
      background: "linear-gradient(150deg, #5B0F18 0%, #0B0B0B 75%)",
      movies: [
        { id: "home-alone",   title: "Home Alone",   year: 1990, director: "Chris Columbus", stars: "Macaulay Culkin, Joe Pesci, Daniel Stern",     link: "details.html?movie=homealone", hue: 350 },
        { id: "rush-hour",    title: "Rush Hour",    year: 1998, director: "Brett Ratner",   stars: "Jackie Chan, Chris Tucker",                    link: "details.html?movie=rushhour", hue: 45 },
        { id: "the-hangover", title: "The Hangover", year: 2009, director: "Todd Phillips",  stars: "Bradley Cooper, Ed Helms, Zach Galifianakis",  link: "details.html?movie=hangover", hue: 190 }
      ]
    },
    {
      id: "action",
      number: "04",
      label: "Action",
      height: 450,
      background: "linear-gradient(200deg, #0B0B0B 15%, #5B0F18 100%)",
      movies: [
        { id: "top-gun-maverick", title: "Top Gun: Maverick", year: 2022, director: "Joseph Kosinski",   stars: "Tom Cruise, Miles Teller, Jennifer Connelly", link: "details.html?movie=topgun", hue: 210 },
        { id: "f1",               title: "F1",                year: 2025, director: "Joseph Kosinski",   stars: "Brad Pitt, Damson Idris",                      link: "details.html?movie=f1", hue: 15 },
        { id: "oppenheimer",      title: "Oppenheimer",       year: 2023, director: "Christopher Nolan", stars: "Cillian Murphy, Emily Blunt, Robert Downey Jr.", link: "details.html?movie=oppenheimer", hue: 25 }
      ]
    }
  ];

  // ===== 2. PAGE ELEMENTS =====
  var genreRow      = document.getElementById("genreRow");

  var openCard = null;   // the genre card that is currently flipped open (or null)

  // ===== 3. BUILD ONE POLAROID MOVIE CARD =====
  function makeMovieItem(movie, rank) {
    var item = document.createElement("div");
    item.className = "movie-item";

    item.innerHTML =
      '<span class="rank">' + rank + '</span>' +
      '<a class="polaroid" href="' + movie.link + '">' +
        '<div class="polaroid-photo">' +
          '<div class="fallback" style="background: linear-gradient(160deg, hsl(' + movie.hue + ', 70%, 38%), hsl(' + (movie.hue + 40) + ', 65%, 14%));">' + movie.title + '</div>' +
          '<img src="images/' + movie.id + '.jpg" alt="Poster for ' + movie.title + '">' +
        '</div>' +
        '<div class="polaroid-text">' +
          '<strong>' + movie.title + '<span class="year">' + movie.year + '</span></strong>' +
          '<span class="line">Directed by ' + movie.director + '</span>' +
          '<span class="line">Starring ' + movie.stars + '</span>' +
        '</div>' +
      '</a>';

    // If the poster file is missing, remove it so the coloured stand-in shows
    item.querySelector("img").addEventListener("error", function () {
      this.remove();
    });

    return item;
  }

  // ===== 4. BUILD ONE GENRE CARD =====
  function makeGenreCard(genre) {
    var card = document.createElement("div");
    card.className = "genre-card";
    card.style.setProperty("--card-height", genre.height + "px");
    card.style.setProperty("--front-bg", genre.background);

    card.innerHTML =
      '<div class="card-inner">' +
        // FRONT: a real button, so the keyboard works too
        '<button type="button" class="face front" aria-label="' + genre.label + ': show the top three movies">' +
          '<img class="front-img" src="images/genre-' + genre.id + '.jpg" alt="">' +
          '<span class="front-number">' + genre.number + '</span>' +
          '<span class="front-bottom">' +
            '<span class="front-label">' + genre.label + '</span>' +
            '<span class="front-hint">Click to flip</span>' +
          '</span>' +
        '</button>' +
        // BACK: the top three movies
        '<div class="face back" aria-hidden="true">' +
          '<div class="back-header">' +
            '<div><h2>' + genre.label + '</h2><p>Our top three movies</p></div>' +
            '<button type="button" class="btn btn-primary back-btn">Back to genres</button>' +
          '</div>' +
          '<div class="movie-list"></div>' +
        '</div>' +
      '</div>';

    // If the collage file is missing, remove it so the gradient background shows
    card.querySelector(".front-img").addEventListener("error", function () {
      this.remove();
    });

    // Add the three polaroid cards
    var list = card.querySelector(".movie-list");
    genre.movies.forEach(function (movie, index) {
      list.appendChild(makeMovieItem(movie, index + 1));
    });

    // Clicking the front opens the card; the back button closes it
    card.querySelector(".front").addEventListener("click", function () {
      openGenre(card);
    });
    card.querySelector(".back-btn").addEventListener("click", closeGenre);

    card.genre = genre;   // remember which genre this card belongs to
    return card;
  }

  // ===== 5. OPEN AND CLOSE =====
  function openGenre(card) {
    if (openCard && openCard !== card) {
      openCard.classList.remove("open");      // close any other open card first
    }
    openCard = card;
    genreRow.classList.add("has-open");
    card.classList.add("open");
    card.querySelector(".back").setAttribute("aria-hidden", "false");

    // Move keyboard focus to the "Back to genres" button
    setTimeout(function () { card.querySelector(".back-btn").focus(); }, 100);
  }

  function closeGenre() {
    if (!openCard) { return; }
    var card = openCard;
    card.classList.remove("open");
    card.querySelector(".back").setAttribute("aria-hidden", "true");
    genreRow.classList.remove("has-open");
    openCard = null;

    // Put keyboard focus back on the card that was closed
    setTimeout(function () { card.querySelector(".front").focus(); }, 100);
  }

  // ===== 6. KEYBOARD =====
  // Pressing Escape closes an open card
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { closeGenre(); }
  });

  // ===== 7. START =====
  genres.forEach(function (genre) {
    genreRow.appendChild(makeGenreCard(genre));
  });

  // If the link has ?genre=crime (from the Home page tiles), open that card straight away.
  // The Home page uses short names, the cards use longer ids, so we translate them here.
  const genreIds = {
    romance: "romance",
    crime: "crime-horror-thriller",
    comedy: "comedy",
    action: "action"
  };
  const wanted = genreIds[new URLSearchParams(window.location.search).get("genre")];

  if (wanted) {
    const cards = genreRow.querySelectorAll(".genre-card");
    cards.forEach(function (card) {
      if (card.genre.id === wanted) {
        openGenre(card);
      }
    });
  }
}


/* ---------- 7. HEADER SEARCH (every page) ---------- */

function setupHeaderSearch() {

  const form = document.getElementById("header-search-form");
  if (!form) {
    return;
  }

  const input = document.getElementById("header-search-input");
  const list = document.getElementById("header-search-results");
  let justClosed = false;

  // Returns the movies whose title contains the typed text (not case sensitive)
  function findByName(text) {
    const query = text.toLowerCase().trim();
    if (query === "") {
      return [];
    }
    return movies.filter(function (movie) {
      return movie.title.toLowerCase().includes(query);
    });
  }

  function closeList() {
    list.hidden = true;
    list.innerHTML = "";
  }

  // Shows up to 6 matches under the search box
  function showMatches() {
    const text = input.value;
    const found = findByName(text);
    list.innerHTML = "";

    if (text.trim() === "") {
      closeList();
      return;
    }

    if (found.length === 0) {
      const empty = document.createElement("li");
      empty.className = "no-match";
      empty.textContent = "No movie found";
      list.appendChild(empty);
    } else {
      found.slice(0, 6).forEach(function (movie) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = "details.html?movie=" + movie.id;
        link.innerHTML = "<strong></strong><span></span>";
        link.querySelector("strong").textContent = movie.title;
        link.querySelector("span").textContent = movie.year + " · " + movie.genre;
        item.appendChild(link);
        list.appendChild(item);
      });
    }
    list.hidden = false;
  }

  input.addEventListener("input", showMatches);

  // Enter opens the first match; if nothing matches, the list shows "No movie found"
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const found = findByName(input.value);
    if (found.length > 0) {
      window.location.href = "details.html?movie=" + found[0].id;
    } else {
      showMatches();
    }
  });

  // Keyboard: Escape closes the list, the down arrow moves into the results
  form.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      justClosed = true;   // stops the focus handler below from reopening the list
      closeList();
      input.focus();
      justClosed = false;
    } else if (event.key === "ArrowDown") {
      const links = list.querySelectorAll("a");
      const active = document.activeElement;
      let index = Array.prototype.indexOf.call(links, active);
      if (links.length > 0) {
        event.preventDefault();
        links[Math.min(index + 1, links.length - 1)].focus();
      }
    } else if (event.key === "ArrowUp") {
      const links = list.querySelectorAll("a");
      let index = Array.prototype.indexOf.call(links, document.activeElement);
      if (index > 0) {
        event.preventDefault();
        links[index - 1].focus();
      } else if (index === 0) {
        event.preventDefault();
        input.focus();
      }
    }
  });

  // Clicking anywhere else closes the list
  document.addEventListener("click", function (event) {
    if (!form.contains(event.target)) {
      closeList();
    }
  });

  // Reopen the list when the box is focused and already has text
  input.addEventListener("focus", function () {
    if (!justClosed && input.value.trim() !== "") {
      showMatches();
    }
  });
}


/* ---------- START EVERYTHING ---------- */

setupDetailsPage();       // fill the details page first, so its new cards can fade in
setupContactForm();
setupExplorePage();
setupInteractivePage();
setupHeaderSearch();
setupSite();
