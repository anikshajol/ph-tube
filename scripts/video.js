// load categories from api

const loadCategories = async () => {
  try {
    const res = await fetch(
      "https://openapi.programming-hero.com/api/phero-tube/categories"
    );
    const data = await res.json();
    displayCategories(data.categories);
  } catch (error) {
    console.log(error);
  }
};

const removeActiveClass = () => {
  const activeBtn = document.getElementsByClassName("category-btn");
  // console.log(activeBtn);
  for (let btn of activeBtn) {
    // console.log(btn);
    btn.classList.remove("active");
  }
};

const loadCategoriesById = async (id) => {
  try {
    const res = await fetch(
      `https://openapi.programming-hero.com/api/phero-tube/category/${id}`
    );
    const data = await res.json();
    const activeBtn = document.getElementById(`btn-${id}`);
    // console.log(activeBtn);
    removeActiveClass();
    activeBtn.classList.add("active");
    currentVideos = data.category || []; // <-- save
    displayVideos(currentVideos);
  } catch (error) {
    console.log(error);
  }
};

// display categories from api

const displayCategories = (categories) => {
  const categoriesSection = document.getElementById("categories");
  //   console.log(categories);
  categoriesSection.innerHTML = "";
  categories.forEach((cat) => {
    // console.log(categories);

    const div = document.createElement("div");

    div.innerHTML = `<button id="btn-${cat.category_id}" class='btn category-btn btn-ghost' onClick="loadCategoriesById(${cat.category_id})" >${cat.category}</button>`;

    categoriesSection.appendChild(div);
  });
};

loadCategories();

// load videos

// const res = await fetch(
//       searchText
//         ? `https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`
//         : `https://openapi.programming-hero.com/api/phero-tube/videos?title=`
//     );

let currentVideos = [];

const loadVideos = async (searchText = "") => {
  try {
    const res = await fetch(
      `https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`
    );
    const data = await res.json();
    currentVideos = data.videos || [];
    displayVideos(currentVideos);
  } catch (error) {
    console.log(error);
  }
};
console.log(currentVideos);

let isAscending = true;

document.getElementById("sort-btn").addEventListener("click", () => {
  const sorted = [...currentVideos].sort((a, b) =>
    isAscending
      ? convertStringToNumbers(b?.others?.views) -
        convertStringToNumbers(a?.others?.views)
      : convertStringToNumbers(a?.others?.views) -
        convertStringToNumbers(b?.others?.views)
  );
  displayVideos(sorted);
  // console.log(sorted);

  isAscending = !isAscending;
});

// load details

const loadVideoDetails = async (videoId) => {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`
  );
  const data = await res.json();
  displayVideoDetails(data.video);
};

// display

const displayVideoDetails = (video) => {
  console.log(video);

  const modalContainer = document.getElementById("modal-content");

  document.getElementById("modal-btn").click(); //way 1

  //way 2

  // document.getElementById("my_modal_1").showModal();

  modalContainer.innerHTML = `
  <img src="${video.thumbnail}" alt="" />
  <p>${video.description}</p>
  `;
};

// display videos

const displayVideos = (videos) => {
  // console.log(videos);
  const videosSection = document.getElementById("videos");
  videosSection.innerHTML = "";

  if (videos.length === 0) {
    videosSection.classList.remove("grid");
    videosSection.innerHTML = `
    <div class='flex flex-col justify-center items-center' >
      <img src="../images/Icon.png" alt="" />
      <h2 class ='text-lg ' >Oops!! Sorry, There is no content here</h2>
    </div>
    
    `;

    return;
  } else {
    videosSection.classList.add("grid");
  }

  videos.forEach((video) => {
    // console.log(video);

    const div = document.createElement("div");

    div.classList = "card bg-base-100 shadow-sm";

    div.innerHTML = `
    <figure class='relative'>
    <img
      src=${video.thumbnail}
      alt=${video.title} class="w-full h-48 object-cover rounded-t-md" />
      ${
        video.others.posted_date?.length == 0
          ? ""
          : `<span class='absolute right-0 bottom-2 bg-black text-white p-1 text-sm rounded'>${getTimeString(
              video.others.posted_date
            )}</span>`
      }
  </figure>

  <div class="card-body ">
  <div class='flex gap-3 items-center mb-4'>
      <div class="avatar">
        <div class="ring-primary ring-offset-base-100 w-12 rounded-full ring-2 ring-offset-2">
        <img src=${video.authors[0].profile_picture} />
        </div>
    </div>
    <h2 class="card-title">
   ${video.title}
   </h2>
  
  </div>
   
    <div class="card-actions ">

      <div class="badge badge-outline">${video.authors[0].profile_name}</div>
      <div class="badge">${
        video.authors[0].verified
          ? `<img src="../images/Group 3.png" class="w-full" />`
          : " "
      }</div>
    </div>
     <div class="badge badge-outline">${video.others.views} Views</div>
  </div>

  <button class='btn btn btn-error' onClick="loadVideoDetails('${
    video.video_id
  }')" >Details</button>
    `;
    videosSection.appendChild(div);
  });
};

document.getElementById("searchInput").addEventListener("keyup", (e) => {
  loadVideos(e.target.value);
});

loadVideos();
