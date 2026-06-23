// Полная база данных: Неделя 1 и Неделя 2
const workoutPlan = {
    week1: {
        "Пн": {
            title: "Н1: Грудь + Бицепс + Средняя дельта",
            exercises: [
                { name: "Жим штанги лежа на горизонтальной скамье", desc: "3 * 6-8 повт. (около отказа)" },
                { name: "Жим штанги лежа на наклонной скамье", desc: "3 * 6-8 повт." },
                { name: "Отжимания на брусьях", desc: "2 * 6-8 повт." },
                { name: "Подъем штанги на бицепс стоя", desc: "3 * 6-8 повт." },
                { name: "Подъем гантелей молотом", desc: "3 * 6-8 повт." },
                { name: "Махи с гантелями в стороны", desc: "3 * 6-8 повт." },
                { name: "Пресс", desc: "2 подхода в любом упражнении" },
                { name: "Растяжка", desc: "В конце тренировки" }
            ]
        },
        "Вт": {
            title: "Н1: Спина + Трицепс",
            exercises: [
                { name: "Подтягивания", desc: "3 * 6-8 повт." },
                { name: "Тяга Т-грифа узким хватом с упором в груди", desc: "3 * 6-8 повт." },
                { name: "Тяга гантели одной рукой в наклоне", desc: "2 * 6-8 повт." },
                { name: "Гиперэкстензия", desc: "3 * 8-10 повт." },
                { name: "Жим штанги лежа узким хватом", desc: "3 * 6-8 повт." },
                { name: "Трицепсовый жим в блоке", desc: "3 * 6-8 повт." },
                { name: "Пресс", desc: "2 подхода" },
                { name: "Растяжка", desc: "В конце" }
            ]
        },
        "Чт": {
            title: "Н1: Ноги + Икры",
            exercises: [
                { name: "Разминка на велотренажере", desc: "10-15 минут" },
                { name: "Приседания в Смита", desc: "3 * 6-8 повт." },
                { name: "Обратные выпады", desc: "3 * 8 повт." },
                { name: "Сгибания ног лежа", desc: "4 * 8 повт." },
                { name: "Подъем на икры стоя на 1 ноге", desc: "4 * 15-20 повт." },
                { name: "Растяжка", desc: "В конце" }
            ]
        },
        "Пт": {
            title: "Н1: Спина + Плечи",
            exercises: [
                { name: "Тяга верхнего блока к груди широким параллельным хватом", desc: "3 * 6-8 повт." },
                { name: "Тяга нижнего блока широким хватом", desc: "3 * 6-8 повт." },
                { name: "Шраги со штангой или гантелями", desc: "3 * 15 повт." },
                { name: "Жим в тренажере Смита сидя", desc: "3 * 6-8 повт." },
                { name: "Отведение рук с нижнего троса в стороны", desc: "3 * 6-8 повт." },
                { name: "Разведение рук в наклоне на заднюю дельту", desc: "3 * 6-8 повт." },
                { name: "Пресс", desc: "2 подхода" },
                { name: "Растяжка", desc: "В конце" }
            ]
        }
    },
    week2: {
        "Пн": {
            title: "Н2: Грудь + Бицепс + Средняя дельта",
            exercises: [
                { name: "Жим гантелей лежа на горизонтальной скамье", desc: "3 * 8-12 повт." },
                { name: "Жим гантелей лежа на наклонной скамье", desc: "3 * 8-12 повт." },
                { name: "Сведение рук в тренажере бабочка", desc: "2 * 8-12 повт." },
                { name: "Подъем гантелей на бицепс сидя", desc: "3 * 8-12 повт." },
                { name: "Сгибания рук с гантелью в наклоне", desc: "3 * 8-12 повт." },
                { name: "Махи с гантелями в стороны", desc: "3 * 8-12 повт." },
                { name: "Пресс", desc: "2 подхода" },
                { name: "Растяжка", desc: "В конце" }
            ]
        },
        "Вт": {
            title: "Н2: Спина + Трицепс",
            exercises: [
                { name: "Подтягивания", desc: "3 * 8-12 повт." },
                { name: "Тяга нижнего блока широким хватом", desc: "3 * 8-12 повт." },
                { name: "Тяга нижнего блока узким хватом (спина немного вперед)", desc: "2 * 6-8 повт." },
                { name: "Гиперэкстензия", desc: "3 * 8-12 повт." },
                { name: "Трицепсовый жим в блоке", desc: "3 * 8-12 повт." },
                { name: "Протяжка на трицепс", desc: "3 * 8-12 повт." },
                { name: "Пресс", desc: "2 подхода" },
                { name: "Растяжка", desc: "В конце" }
            ]
        },
        "Чт": {
            title: "Н2: Ноги + Икры",
            exercises: [
                { name: "Разминка на велотренажере", desc: "10-15 минут" },
                { name: "Разгибания ног", desc: "3 * 8-12 повт." },
                { name: "Приседания в Гакк тренажере", desc: "3 * 8-12 повт." },
                { name: "Сгибания ног лежа", desc: "4 * 8-12 повт." },
                { name: "Подъем на носки в тренажере жим ногами или Гакке", desc: "4 * 20-25 повт." },
                { name: "Растяжка", desc: "В конце" }
            ]
        },
        "Пт": {
            title: "Н2: Спина + Плечи",
            exercises: [
                { name: "Тяга верхнего блока к груди узким параллельным хватом", desc: "3 * 8-12 повт." },
                { name: "Тяга гантели одной рукой в наклоне", desc: "3 * 8-12 повт." },
                { name: "Шраги со штангой или гантелями", desc: "3 * 20 повт." },
                { name: "Жим гантелей сидя", desc: "3 * 8-12 повт." },
                { name: "Махи с гантелью в стороны лежа на скамье боком", desc: "3 * 8-12 повт." },
                { name: "Тяга каната ко лбу", desc: "3 * 8-12 повт." },
                { name: "Пресс", desc: "2 подхода" },
                { name: "Растяжка", desc: "В конце" }
            ]
        }
    }
};

const dietPlan = [
    { name: "1. Завтрак", desc: "120г крупы + 3 яйца (+2 белка) + 15г сыра + овощи", macros: "Б: 30г | Ж: 25г | У: 87г" },
    { name: "2. Перекус 1", desc: "25г протеина на 400мл молока (1%) + 1 банан", macros: "Б: 25г | Ж: 6г | У: 49г" },
    { name: "3. Обед", desc: "130г крупы + 200г мяса/рыбы + овощи + 1 ст.л. масла", macros: "Б: 47г | Ж: 19г | У: 92г" },
    { name: "4. Перекус 2", desc: "30г протеина на 400мл молока (1%)", macros: "Б: 29г | Ж: 6г | У: 19г" },
    { name: "5. Ужин", desc: "120г крупы + 200г нежирной рыбы + овощи + 1/2 ст.л. масла", macros: "Б: 45г | Ж: 14г | У: 85г" },
    { name: "6. Перед сном", desc: "30г протеина на воде + 20г ягод", macros: "Б: 30г | Ж: 2г | У: 11г" }
];

// Состояние приложения (тянем дефолтные значения или сохраненные)
let currentWeek = localStorage.getItem("app_current_week") || "1";
let currentDay = "Пн";
let currentTab = "train"; 

document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    updateWeekButtonsUI();
    render();
});

function initTabs() {
    // Клик по выбору недели
    document.querySelector(".week-container").addEventListener("click", (e) => {
        if (e.target.classList.contains("week-btn")) {
            currentWeek = e.target.dataset.week;
            localStorage.setItem("app_current_week", currentWeek);
            updateWeekButtonsUI();
            render();
        }
    });

    // Клики по дням недели
    document.getElementById("daysContainer").addEventListener("click", (e) => {
        if (e.target.classList.contains("day-btn")) {
            document.querySelectorAll(".day-btn").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            currentDay = e.target.dataset.day;
            render();
        }
    });

    // Переключатель Тренировка / Питание
    const btnTrain = document.getElementById("btnTrain");
    const btnDiet = document.getElementById("btnDiet");

    btnTrain.addEventListener("click", () => {
        btnTrain.classList.add("active");
        btnDiet.classList.remove("active");
        currentTab = "train";
        render();
    });

    btnDiet.addEventListener("click", () => {
        btnDiet.classList.add("active");
        btnTrain.classList.remove("active");
        currentTab = "diet";
        render();
    });
}

function updateWeekButtonsUI() {
    document.querySelectorAll(".week-btn").forEach(btn => {
        if (btn.dataset.week === currentWeek) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

function render() {
    const contentList = document.getElementById("contentList");
    const sectionTitle = document.getElementById("sectionTitle");
    contentList.innerHTML = "";

    if (currentTab === "train") {
        // Выбираем план в зависимости от недели: week1 или week2
        const weekKey = "week" + currentWeek;
        const dayData = workoutPlan[weekKey][currentDay];
        
        if (!dayData) {
            sectionTitle.innerText = "Сегодня день отдыха! 🙌";
            return;
        }
        sectionTitle.innerText = dayData.title;

        dayData.exercises.forEach((ex, index) => {
            // Ключ сохранения теперь учитывает НЕДЕЛЮ: train_w1_Пн_0
            const key = `train_w${currentWeek}_${currentDay}_${index}`;
            const isChecked = localStorage.getItem(key) === "true";
            
            const card = createCard(ex.name, ex.desc, isChecked, key);
            contentList.appendChild(card);
        });
    } else {
        sectionTitle.innerText = `Питание (Неделя ${currentWeek} - ${currentDay})`;
        dietPlan.forEach((item, index) => {
            // Ключ для питания тоже разделен по неделям и дням
            const key = `diet_w${currentWeek}_${currentDay}_${index}`;
            const isChecked = localStorage.getItem(key) === "true";
            
            const card = createCard(item.name, `${item.desc} | ${item.macros}`, isChecked, key);
            contentList.appendChild(card);
        });
    }
}

function createCard(title, desc, isChecked, storageKey) {
    const card = document.createElement("div");
    card.className = `task-card ${isChecked ? 'checked' : ''}`;
    
    card.innerHTML = `
        <div class="task-info">
            <div class="task-title">${title}</div>
            <div class="task-desc">${desc}</div>
        </div>
        <div class="checkbox-view"></div>
    `;

    card.addEventListener("click", () => {
        const currentlyChecked = card.classList.contains("checked");
        if (currentlyChecked) {
            card.classList.remove("checked");
            localStorage.setItem(storageKey, "false");
        } else {
            card.classList.add("checked");
            localStorage.setItem(storageKey, "true");
        }
    });

    return card;
}