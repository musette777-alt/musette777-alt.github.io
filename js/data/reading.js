/* ==========================================================================
   READING  (shown on the home page)
   No limits: add as many books and poems as you like.
   Copy a line, paste it on a new line in the list, change the details.

   books   The books you're reading now
             title   The book's title
             author  Optional
             cover   Optional. The cover picture's file name, put in the
                     folder images/books/ (a small JPEG is plenty)
             url     Optional. A link to the book
   poems   Favourite poems you've read recently
             title   The poem's title
             poet    The poet
             source  Optional. Where you read it, e.g. a journal or book
             note    Optional. A line or two on why it stayed with you
             url     Optional. A link to read the poem
   ========================================================================== */

window.READING = {
  books: [
    { title: "Dear Mothership", cover: "dear-mothership.jpg", author: "Marcus Wicker", url: "" },
    { title: "Black Lake", cover: "black-lake.jpg", author: "Emily Skaja", url: "" },
    { title: "Crime and Punishment", cover: "crime-and-punishment.jpg", author: "Fyodor Dostoyevsky", url: "" },
  ],
  poems: [
    { title: "Incident Report", poet: "Paul Tran", source: "Poetry", note: "", url: "https://www.poetryfoundation.org/poetrymagazine/poems/150942/incident-report" },
    { title: "Post-Independence", poet: "Maryhilda Obasiota Ibe", source: "Poetry", note: "", url: "https://www.poetryfoundation.org/poetrymagazine/poems/1795707/post-independence" },
    { title: "God is Dog Spelled Backwards", poet: "Daniella Toosie-Watson", source: "Poetry Northwest", note: "", url: "https://www.poetrynw.org/issues/winter-spring-2024/" },
  ]
};
