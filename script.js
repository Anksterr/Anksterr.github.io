const tweetInput = document.getElementById("tweetInput");
const postTweet = document.getElementById("postTweet");
const feed = document.getElementById("feed");
const charCount = document.getElementById("charCount");

/* Character counter */
tweetInput.addEventListener("input", () => {
  charCount.textContent = `${tweetInput.value.length} / 280`;
});

/* Function to create a tweet */
function createTweet(name, handle, text) {
  const tweet = document.createElement("div");
  tweet.classList.add("tweet");

  tweet.innerHTML = `
    <div class="user">
      ${name} <span class="handle">@${handle} · now</span>
    </div>
    <p>${text}</p>
    <div class="icons">
      <span class="comment">💬 0</span>
      <span class="retweet">🔁 0</span>
      <span class="like">❤️ 0</span>
    </div>
  `;

  /* Like counter */
  let likes = 0;
  const likeBtn = tweet.querySelector(".like");
  likeBtn.addEventListener("click", () => {
    likes++;
    likeBtn.textContent = `❤️ ${likes}`;
  });

  /* Retweet counter */
  let retweets = 0;
  const retweetBtn = tweet.querySelector(".retweet");
  retweetBtn.addEventListener("click", () => {
    retweets++;
    retweetBtn.textContent = `🔁 ${retweets}`;
  });

  feed.appendChild(tweet);
}

/* Default tweets (preloaded) */
const defaultTweets = [
  {
    name: "Elon Musk",
    handle: "elonmusk",
    text: "This reminds me of my eX. 🐧"
  },
  {
    name: "GLUG NIT Durgapur",
    handle: "glug_nitd",
    text: "Welcome to GLUG! Explore Linux, open source, and collaborative learning 🚀"
  },
  {
    name: "Open Source",
    handle: "opensource",
    text: "Open source is not just code, it’s a community ❤️"
  },
  {
    name: "Ankit Das",
    handle: "ankitdas",
    text: "Building a Twitter UI clone using HTML, CSS, and JavaScript for GLUG auditions 🔥"
  }
];

/* Load default tweets on page load */
defaultTweets.forEach(tweet => {
  createTweet(tweet.name, tweet.handle, tweet.text);
});

/* Post new tweet */
postTweet.addEventListener("click", () => {
  const text = tweetInput.value.trim();
  if (text === "") return;

  createTweet("Ankit Das", "ankitdas", text);
  feed.prepend(feed.lastChild);

  tweetInput.value = "";
  charCount.textContent = "0 / 280";
});
