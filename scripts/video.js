// load categories from api

const loadCategories = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/phero-tube/categories"
  );
  const data = await res.json();
  displayCategories(data.categories);
};

// display categories from api

const displayCategories = (categories) => {
  const categoriesSection = document.getElementById("categories");
  //   console.log(categories);

  categories.forEach((categories) => {
    console.log(categories);

    const button = document.createElement("button");

    button.classList = "btn btn-gray";

    button.innerText = categories.category;

    categoriesSection.appendChild(button);
  });
};

loadCategories();

// load videos

const loadVideos = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/phero-tube/videos"
  );
  const data = await res.json();

  displayVideos(data);
};

// display videos

const displayVideos = (data) => {};

loadVideos();
