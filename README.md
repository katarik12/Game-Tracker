# Game-Tracker
# GameTrack

A responsive, browser-based video game library that helps you organize
the games you own or want to play.

## Features

-   **Dashboard statistics:** View your total games, currently playing
    games, wishlist, and completed games.
-   **Add games:** Enter a game name, genre, platform, and playing
    status.
-   **Search:** Find games by name.
-   **Filter:** Narrow your library by genre.
-   **Update progress:** Change a game's playing status from its card.
-   **Delete games:** Remove games from your library.
-   **Local storage:** Your collection is saved in your browser using
    `localStorage`.
-   **Responsive design:** Use the interface on desktop, tablet, and
    mobile screens.

## Built With

-   HTML5
-   CSS3
-   JavaScript
-   Browser DOM APIs
-   `localStorage`

## Project Structure

Keep all three files in the same folder:

``` text
GameTrack/
├── Tracker.html
├── Tracker.css
└── Tracker.js
```

-   `Tracker.html` contains the page structure and interface.
-   `Tracker.css` contains the styling and responsive layouts.
-   `Tracker.js` handles game data, rendering, search, filtering, and
    user interactions.

## Getting Started

No installation or build tools are required.

1.  Clone or download this repository.
2.  Open the project folder.
3.  Make sure `Tracker.html`, `Tracker.css`, and `Tracker.js` are in the
    same directory.
4.  Open `Tracker.html` in a modern web browser.

You can also use the **Live Server** extension in Visual Studio Code to
run the project locally.

## How to Use

1.  Open GameTrack in your browser.
2.  Review the dashboard statistics and sample games.
3.  Select **Add a game**.
4.  Enter the game name and choose its genre, platform, and status.
5.  Submit the form to add it to your library.
6.  Use the search box or genre filter to find games.
7.  Change a game's status using its status dropdown.
8.  Use the delete option on a game card to remove it.

## Data Storage

GameTrack saves the game collection in your browser's `localStorage`
using the key:

``` text
gametrack-games-v1
```

Your collection is stored locally in that browser. It is not synced to
an online account or shared automatically between devices. Clearing the
browser's site data may remove the saved collection.

## Team

**Group Pineapple**

-   Raghav Gupta
-   Kartikayn Dutt
-   Bhavya Satija
-   Pushkar

## Future Improvements

Possible future additions include:

-   Game cover images
-   Sorting options
-   Import and export of the game library
-   More detailed game information
-   User accounts and cloud synchronization
-   Integration with external game catalogues

These are ideas for future development and are not included in the
current version.

------------------------------------------------------------------------

Developed as a Web Development mini-project at Bennett University.
