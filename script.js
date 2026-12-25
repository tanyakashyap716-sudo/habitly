const defaultHabits = [
    {
        id: 1,
        name: "Drink Water",
        emoji: "💧",
        completedDates: []
    },
    {
        id: 2,
        name: "Read 20 Pages",
        emoji: "📚",
        completedDates: []
    },
    {
        id: 3,
        name: "Morning Run",
        emoji: "🏃",
        completedDates: []
    },
    {
        id: 4,
        name: "Meditation",
        emoji: "🧘",
        completedDates: []
    },
    {
        id: 5,
        name: "Coding Practice",
        emoji: "💻",
        completedDates: []
    }
];

function loadHabits() {
    try {
        const savedHabits = localStorage.getItem("habits");

        if (savedHabits !== null) {
            const parsedHabits = JSON.parse(savedHabits);

            if (Array.isArray(parsedHabits)) {
                return parsedHabits;
            }
        }

        return defaultHabits;

    } catch (error) {
        console.log("Error loading habits:", error);
        return defaultHabits;
    }
}

let habits = loadHabits();

const habitsContainer = document.getElementById("habits-container");

function createHabitCard(habit) {

    const today = new Date().toLocaleDateString("en-CA");

    const isCompleted = habit.completedDates.includes(today);

    return `
        <article>
            <h3>${habit.emoji} ${habit.name}</h3>

            <button 
                type="button"
                class="complete-btn ${isCompleted ? "completed" : ""}"
                data-id="${habit.id}">
                ${isCompleted ? "Completed ✓" : "Complete"}
            </button>

            <button 
                type="button"
                class="delete-btn"
                data-id="${habit.id}">
                Delete
            </button>
        </article>
    `;
}



function renderHabits() {

    if (habits.length === 0) {
        habitsContainer.innerHTML =
            "<p class='empty-message'>No habits yet. Add your first habit! 🌱</p>";
    } else {
        habitsContainer.innerHTML = habits
            .map(createHabitCard)
            .join("");
    }

    updateSummary();
    saveHabits();
}

renderHabits();


let selectedEmoji = "📚";

const emojiButtons = document.querySelectorAll(".emoji-btn");
const habitInput = document.getElementById("habit-input");
const addButton = document.getElementById("add-btn");
const message = document.getElementById("message");

emojiButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedEmoji = button.textContent;

        emojiButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

    });

});

function addHabit() {
    const habitName = habitInput.value.trim();

    if (habitName === "") {
        message.textContent = "Please enter a habit name!";
        return;
    }

    const duplicate = habits.some(function(habit) {
        return habit.name.toLowerCase() === habitName.toLowerCase();
    });

    if (duplicate) {
        message.textContent = "This habit already exists!";
        return;
    }

    const newHabit = {
        id: Date.now(),
        name: habitName,
        emoji: selectedEmoji,
        completedDates: []
    };

    habits.push(newHabit);

    habitInput.value = "";

    message.textContent = "";

    renderHabits();
}

addButton.addEventListener("click", addHabit);

habitInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addHabit();
    }
});

habitsContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const habitId = Number(event.target.dataset.id);

        const confirmDelete = confirm("Are you sure you want to delete this habit?");

        if (confirmDelete) {

            const index = habits.findIndex(function(habit) {
                return habit.id === habitId;
            });

            if (index !== -1) {
                habits.splice(index, 1);
            }

            renderHabits();
        }
    }

});

habitsContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("complete-btn")) {

        const habitId = Number(event.target.dataset.id);

        const habit = habits.find(function(item) {
            return item.id === habitId;
        });

        const today = new Date().toLocaleDateString("en-CA");

        if (habit.completedDates.includes(today)) {

            habit.completedDates = habit.completedDates.filter(function(date) {
                return date !== today;
            });

        } else {

            habit.completedDates.push(today);

        }

        renderHabits();
    }

});


function updateSummary() {

    const today = new Date().toLocaleDateString("en-CA");

    const doneCount = habits.filter(function(habit) {
        return habit.completedDates.includes(today);
    }).length;

    document.getElementById("done-today").textContent =
        `${doneCount}/${habits.length}`;

}


function saveHabits() {
    try {
        localStorage.setItem("habits", JSON.stringify(habits));

    } catch (error) {
        console.log("Error saving habits:", error);
    }
}

const fallbackQuotes = [
    {
        quote: "Believe in yourself and keep going.",
        author: "Unknown"
    },
    {
        quote: "Small steps every day lead to big results.",
        author: "Unknown"
    },
    {
        quote: "Success starts with consistency.",
        author: "Unknown"
    }
];

async function getDailyQuote() {

    const quoteText = document.getElementById("quote-text");
    const quoteAuthor = document.getElementById("quote-author");

    quoteText.textContent = "Loading...";
    quoteAuthor.textContent = "";

    try {

        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `— ${data.author}`;

    } catch (error) {

        console.log("Quote API Error:", error);

        const randomIndex = Math.floor(
            Math.random() * fallbackQuotes.length
        );

        const quote = fallbackQuotes[randomIndex];

        quoteText.textContent = `"${quote.quote}"`;
        quoteAuthor.textContent = `— ${quote.author}`;

    }
}

getDailyQuote();

function updateDate() {
    const today = new Date();

    document.getElementById("today-date").textContent =
        today.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

updateDate();