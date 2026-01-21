// Recipe data - Foundation for all 4 parts
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta",
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry",
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking",
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad",
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat",
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian",
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles",
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza",
    },
];

// DOM Selection
const recipeContainer = document.querySelector("#recipe-container");

// Function to create recipe card HTML
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">
                    ${recipe.difficulty}
                </span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// Function to render recipes
const renderRecipes = (recipesToRender) => {
    const recipeCardsHTML = recipesToRender
        .map(createRecipeCard)
        .join("");

    recipeContainer.innerHTML = recipeCardsHTML;
};

// Initialize app
renderRecipes(recipes);

// ============================================
// RECIPE DATA
// ============================================

const recipes = [
    { title: "Pasta Alfredo", difficulty: "easy", time: 25 },
    { title: "Chicken Curry", difficulty: "medium", time: 45 },
    { title: "Veg Sandwich", difficulty: "easy", time: 15 },
    { title: "Paneer Butter Masala", difficulty: "medium", time: 40 },
    { title: "Beef Wellington", difficulty: "hard", time: 90 },
    { title: "Fried Rice", difficulty: "easy", time: 20 },
    { title: "Biryani", difficulty: "hard", time: 60 },
    { title: "Omelette", difficulty: "easy", time: 10 }
];

// ============================================
// STATE
// ============================================

let currentFilter = "all";
let currentSort = "none";

// ============================================
// DOM REFERENCES
// ============================================

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortButtons = document.querySelectorAll(".sort-btn");

// ============================================
// RENDER FUNCTIONS
// ============================================

const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card">
            <h2>${recipe.title}</h2>
            <div class="recipe-meta">
                <span class="badge">${recipe.difficulty}</span>
                ⏱ ${recipe.time} min
            </div>
        </div>
    `;
};

const renderRecipes = (recipeArray) => {
    recipeContainer.innerHTML = recipeArray
        .map(createRecipeCard)
        .join("");
};

// ============================================
// FILTER FUNCTIONS (PURE)
// ============================================

const filterByDifficulty = (recipes, difficulty) =>
    recipes.filter(recipe => recipe.difficulty === difficulty);

const filterByTime = (recipes, maxTime) =>
    recipes.filter(recipe => recipe.time <= maxTime);

const applyFilter = (recipes, filterType) => {
    switch (filterType) {
        case "easy":
            return filterByDifficulty(recipes, "easy");
        case "medium":
            return filterByDifficulty(recipes, "medium");
        case "hard":
            return filterByDifficulty(recipes, "hard");
        case "quick":
            return filterByTime(recipes, 30);
        default:
            return recipes;
    }
};

// ============================================
// SORT FUNCTIONS (PURE)
// ============================================

const sortByName = (recipes) =>
    [...recipes].sort((a, b) =>
        a.title.localeCompare(b.title)
    );

const sortByTime = (recipes) =>
    [...recipes].sort((a, b) => a.time - b.time);

const applySort = (recipes, sortType) => {
    switch (sortType) {
        case "name":
            return sortByName(recipes);
        case "time":
            return sortByTime(recipes);
        default:
            return recipes;
    }
};

// ============================================
// UPDATE DISPLAY
// ============================================

const updateDisplay = () => {
    let result = recipes;

    result = applyFilter(result, currentFilter);
    result = applySort(result, currentSort);

    renderRecipes(result);

    console.log(
        `Displaying ${result.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
    );
};

// ============================================
// UI HELPERS
// ============================================

const updateActiveButtons = () => {
    filterButtons.forEach(btn =>
        btn.classList.toggle(
            "active",
            btn.dataset.filter === currentFilter
        )
    );

    sortButtons.forEach(btn =>
        btn.classList.toggle(
            "active",
            btn.dataset.sort === currentSort
        )
    );
};

// ============================================
// EVENT HANDLERS
// ============================================

const handleFilterClick = (e) => {
    currentFilter = e.target.dataset.filter;
    updateActiveButtons();
    updateDisplay();
};

const handleSortClick = (e) => {
    currentSort = e.target.dataset.sort;
    updateActiveButtons();
    updateDisplay();
};

// ============================================
// EVENT LISTENERS
// ============================================

const setupEventListeners = () => {
    filterButtons.forEach(btn =>
        btn.addEventListener("click", handleFilterClick)
    );

    sortButtons.forEach(btn =>
        btn.addEventListener("click", handleSortClick)
    );
};

// ============================================
// INITIALIZATION
// ============================================

setupEventListeners();
updateDisplay();

const RecipeApp = (() => {


/* =====================
DISPLAY
====================== */
const updateDisplay = () => {
let data = [...recipes];


if (currentFilter !== 'all') {
data = data.filter(r => r.difficulty === currentFilter);
}


if (currentSort === 'name') {
data.sort((a, b) => a.title.localeCompare(b.title));
}


if (currentSort === 'time') {
data.sort((a, b) => a.time - b.time);
}


recipeContainer.innerHTML = data.map(createRecipeCard).join('');
};


/* =====================
EVENTS
====================== */
const handleToggleClick = (e) => {
if (!e.target.classList.contains('toggle-btn')) return;


const id = e.target.dataset.id;
const type = e.target.dataset.toggle;


const box = document.querySelector(`.${type}-container[data-id="${id}"]`);
box.classList.toggle('visible');


e.target.textContent = box.classList.contains('visible')
? (type === 'steps' ? '📋 Hide Steps' : '🥗 Hide Ingredients')
: (type === 'steps' ? '📋 Show Steps' : '🥗 Show Ingredients');
};


const setupEvents = () => {
filterButtons.forEach(btn =>
btn.addEventListener('click', e => {
currentFilter = e.target.dataset.filter;
updateDisplay();
})
);


sortButtons.forEach(btn =>
btn.addEventListener('click', e => {
currentSort = e.target.dataset.sort;
updateDisplay();
})
);


recipeContainer.addEventListener('click', handleToggleClick);
};


const init = () => {
setupEvents();
updateDisplay();
console.log("RecipeApp ready!");
};


return { init };


})();


RecipeApp.init();
