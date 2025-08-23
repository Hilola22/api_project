const userWrapperEl = document.querySelector(".users-wrapper");
const userSkeletonEl = document.querySelector(".users-skeleton");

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
        userSkeletonEl.style.display = "none"
    });
}

fetchData("/users?limit=8", createUsers);

console.log(userWrapperEl);
function createUsers(data) {
  data?.users?.forEach((item) => {
    const cardEl = document.createElement("div");
    cardEl.className = "user-card";

    cardEl.innerHTML = `
        <div class="user-card__image">
            <img loading="lazy" src="${item.image}" alt="">
            </div>
        <div class="user-card__body">
            <h3>${item.firstName} ${item.lastName}</h3>
            <p>${item.age} years old</p>
            <p>${item.email}</p>
            <p>${item.university}</p>
        </div>`;

    userWrapperEl.appendChild(cardEl);
  });
}


let offset = 0;
function seeMore() {
    offset++;
    fetchData(`/users?limit=8&skip=${offset*8}`, createUsers)
}

const hamburger = document.querySelector(".navbar__icon");
const popupMenu = document.querySelector(".popup-menu");

hamburger.addEventListener("click", () => {
  popupMenu.classList.toggle("active");
});
