const tg = window.Telegram.WebApp;
tg.expand();
tg.ready();

function saveFilters() {
    const data = {
        action: "update_filters",
        keywords: document.getElementById("keywords").value.trim(),
        exclude: document.getElementById("exclude").value.trim(),
        location: document.getElementById("location").value.trim(),
        price_min: parseInt(document.getElementById("price_min").value) || 0,
        price_max: parseInt(document.getElementById("price_max").value) || 99999
    };
    tg.sendData(JSON.stringify(data));
    tg.showAlert("Фильтры сохранены!");
}

function buySubscription() {
    tg.openInvoice({ type: "stars", amount: 400, description: "Подписка 30 дней" });
}
