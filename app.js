const tg = window.Telegram.WebApp;
tg.expand();
tg.ready();

async function saveFilters() {
    const data = {
        action: "update_filters",
        keywords: document.getElementById("keywords").value.trim(),
        exclude: document.getElementById("exclude").value.trim(),
        location: document.getElementById("location").value.trim(),
        price_min: parseInt(document.getElementById("price_min").value) || 0,
        price_max: parseInt(document.getElementById("price_max").value) || 99999
    };
    
    tg.sendData(JSON.stringify(data));
    tg.showAlert("✅ Фильтры сохранены!\nБот начнёт присылать новые объявления.");
    
    // Логирование в интерфейсе
    document.getElementById("log").innerHTML = "Фильтры отправлены в бота...";
}

function buySubscription() {
    tg.openInvoice({
        type: "stars",
        amount: 400,
        description: "Подписка Vinted Parser — 30 дней"
    });
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById("status").textContent = "✅ Мини-приложение готово";
});
