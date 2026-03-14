const categoriesItems = document.querySelectorAll("#categories .item");

console.log(`У списку ${categoriesItems.length} категорії.`);

categoriesItems.forEach((category) => {
  const categoryTitle = category.querySelector("h2").textContent;

  const elementsCount = category.querySelectorAll("ul li").length;

  console.log(`Категорія: ${categoryTitle}`);
  console.log(`Кількість елементів: ${elementsCount}`);
});

const ingredients = [
  "Картопля",
  "Гриби",
  "Часник",
  "Помідори",
  "Зелень",
  "Приправи",
];

const ingredientsList = document.querySelector("#ingredients");
const elements = ingredients.map((ingredient) => {
  const listItem = document.createElement("li");
  listItem.textContent = ingredient;
  return listItem;
});

ingredientsList.append(...elements);

const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
];

const galleryRef = document.querySelector("#gallery");
const markup = images.reduce((acc, { url, alt }) => {
  return (
    acc +
    `<li class="gallery-item"><img src="${url}" alt="${alt}" class="gallery-img"></li>`
  );
}, "");

galleryRef.insertAdjacentHTML("beforeend", markup);

let counterValue = 0;

const valueSpan = document.querySelector("#value");
const decrementBtn = document.querySelector('button[data-action="decrement"]');
const incrementBtn = document.querySelector('button[data-action="increment"]');

const updateInterface = () => {
  valueSpan.textContent = counterValue;
};

const increment = () => {
  counterValue += 1;
  updateInterface();
};

const decrement = () => {
  counterValue -= 1;
  updateInterface();
};

decrementBtn.addEventListener("click", decrement);
incrementBtn.addEventListener("click", increment);
