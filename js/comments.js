const commentsWrapperEl = document.querySelector(".comments-wrapper");
const commentsSkeletonEl = document.querySelector(".comments-skeleton");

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
      commentsSkeletonEl.style.display = "none";
    });
}

fetchData("/comments?limit=12", createComments);

function createComments(data) {
  data?.comments?.forEach((item) => {
    const cardEl = document.createElement("div");
    cardEl.className = "comments-card";

    cardEl.innerHTML = `
        <div class="comments-card__header">
        <strong>${item.user.fullName}</strong> (@${item.user.username})
        </div>
        <div class="comments-card__body">
        <p>${item.body}</p>
        </div>
        <div class="comments-card__footer">
        👍 ${item.likes}
        </div>
    `;

    commentsWrapperEl.appendChild(cardEl);
  });
}

let offset = 0;
function seeMore() {
  offset++;
  fetchData(`/comments?limit=12&skip=${offset * 12}`, createComments);
}

const hamburger = document.querySelector(".navbar__icon");
const popupMenu = document.querySelector(".popup-menu");

hamburger.addEventListener("click", () => {
  popupMenu.classList.toggle("active");
});
