const postsWrapperEl = document.querySelector(".posts-wrapper");
const postsSkeletonEl = document.querySelector(".posts-skeleton");

function fetchData(endpoint, callback) {
  const promise = fetch(`https://dummyjson.com${endpoint}`);
  promise
    .then((response) => {
      if (!response.ok) {
        throw new Error("Something went wrong");
      }
      return response.json();
    })
    .then((res) => callback(res))
    .catch((err) => console.log(err))
    .finally(() => {
      postsSkeletonEl.style.display = "none";
    });
}

fetchData("/posts?limit=8", createPosts);

console.log(postsWrapperEl);
function createPosts(data) {
  data?.posts?.forEach((item) => {
    const cardEl = document.createElement("div");
    cardEl.className = "post-card";

    cardEl.innerHTML = `
      <div class="post-card__body">
        <h3>${item.title}</h3>
        <p><i>${item.body}</i></p>
        <p class="items">
          👁️Views: ${item.views} 
          👍Likes: ${item.reactions.likes} 
          👎Dislikes: ${item.reactions.dislikes}
        </p>
      </div>
    `;

    postsWrapperEl.appendChild(cardEl);
  });
}

let offset = 0;
function seeMore() {
  offset++;
  fetchData(`/posts?limit=8&skip=${offset * 8}`, createPosts);
}

const hamburger = document.querySelector(".navbar__icon");
const popupMenu = document.querySelector(".popup-menu");

hamburger.addEventListener("click", () => {
  popupMenu.classList.toggle("active");
});
