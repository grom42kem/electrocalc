let appliances = [];
let applianceCounter = 0;
let lastCalculationResult = null;
let editingResultId = null;

const STORAGE_KEY = 'electroCalcResults';
const LANGUAGE_KEY = 'electroCalcLanguage';
const CURRENCY_KEY = 'electroCalcCurrency';
let currentLanguage = 'en';
let currentCurrency = 'USD';

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    addAppliance();
    loadSavedResults();
});

// Определить и установить язык
function initLanguage() {
    // Проверить сохраненный язык
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
    const savedCurrency = localStorage.getItem(CURRENCY_KEY);
    
    if (savedLanguage) {
        currentLanguage = savedLanguage;
    } else {
        // Определить язык браузера
        const browserLang = navigator.language || navigator.userLanguage;
        currentLanguage = browserLang.toLowerCase().startsWith('ru') ? 'ru' : 'en';
    }
    
    // Установить валюту
    if (savedCurrency) {
        currentCurrency = savedCurrency;
    } else {
        currentCurrency = defaultCurrencyByLanguage[currentLanguage];
    }
    
    applyLanguage(currentLanguage);
    applyCurrency(currentCurrency);
}

// Переключить язык
function switchLanguage(lang) {
    const previousLanguage = currentLanguage;
    currentLanguage = lang;
    localStorage.setItem(LANGUAGE_KEY, lang);
    
    // Если валюта не была изменена пользователем вручную, меняем на дефолтную для языка
    const savedCurrency = localStorage.getItem(CURRENCY_KEY);
    if (!savedCurrency || currentCurrency === defaultCurrencyByLanguage[previousLanguage]) {
        currentCurrency = defaultCurrencyByLanguage[lang];
        localStorage.setItem(CURRENCY_KEY, currentCurrency);
        applyCurrency(currentCurrency);
    }
    
    applyLanguage(lang);
}

// Применить переводы
function applyLanguage(lang) {
    const t = translations[lang];
    if (!t) return;
    
    // Обновить атрибут lang
    document.documentElement.lang = lang;
    
    // Обновить title страницы
    document.title = t.appTitle;
    
    // Обновить все элементы с data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (t[key]) {
            // Для элементов с {days} заменяем на актуальное значение
            if (key === 'periodConsumption') {
                const days = document.getElementById('displayPeriodDays').textContent;
                element.childNodes[0].textContent = t[key].replace('{days}', days);
            } else {
                element.textContent = t[key];
            }
        }
    });
    
    // Обновить placeholder'ы
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            element.placeholder = t[key];
        }
    });
    
    // Обновить title (подсказки)
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        const key = element.getAttribute('data-i18n-title');
        if (t[key]) {
            element.title = t[key];
        }
    });
    
    // Обновить активную кнопку языка
    document.querySelectorAll('.btn-language').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById('btn' + lang.charAt(0).toUpperCase() + lang.slice(1)).classList.add('active');
    
    // Перерисовать динамические элементы
    redrawAppliances();
    loadSavedResults();
}

// Получить текущий перевод
function t(key) {
    return translations[currentLanguage][key] || key;
}

// Применить валюту
function applyCurrency(currency) {
    currentCurrency = currency;
    const select = document.getElementById('currency');
    if (select) {
        select.value = currency;
    }
    
    // Обновить значение по умолчанию для цены
    const priceInput = document.getElementById('pricePerKwh');
    if (priceInput && priceInput.value === '5.50') {
        // Изменить дефолтное значение в зависимости от валюты
        if (currency === 'USD') {
            priceInput.value = '0.12';
        } else if (currency === 'EUR') {
            priceInput.value = '0.30';
        } else if (currency === 'RUB') {
            priceInput.value = '5.50';
        } else if (currency === 'GBP') {
            priceInput.value = '0.25';
        } else if (currency === 'CNY' || currency === 'JPY') {
            priceInput.value = '1.00';
        }
    }
}

// Получить символ текущей валюты
function getCurrencySymbol() {
    return currencies[currentCurrency]?.symbol || currentCurrency;
}

// Обработка изменения валюты
function onCurrencyChange() {
    const select = document.getElementById('currency');
    currentCurrency = select.value;
    localStorage.setItem(CURRENCY_KEY, currentCurrency);
    
    // Перерисовать результаты если они есть
    if (lastCalculationResult) {
        displayResults(lastCalculationResult);
    }
    
    // Перерисовать сохраненные результаты
    loadSavedResults();
}

// Перерисовать приборы с новым языком
function redrawAppliances() {
    const applianceItems = document.querySelectorAll('.appliance-item');
    applianceItems.forEach((item, index) => {
        const h4 = item.querySelector('h4');
        const applianceNum = index + 1;
        h4.childNodes[0].textContent = `${t('appliance')} #${applianceNum} `;
        
        const deleteBtn = h4.querySelector('.btn');
        if (deleteBtn) {
            deleteBtn.textContent = t('delete');
        }
        
        const labels = item.querySelectorAll('label');
        if (labels[0]) labels[0].textContent = t('name');
        if (labels[1]) labels[1].textContent = t('power');
        if (labels[2]) labels[2].textContent = t('hoursPerDay');
        
        const inputs = item.querySelectorAll('input');
        if (inputs[0]) inputs[0].placeholder = t('namePlaceholder');
        if (inputs[1]) inputs[1].placeholder = t('powerPlaceholder');
        if (inputs[2]) inputs[2].placeholder = t('hoursPerDayPlaceholder');
    });
}

// Получить результаты из localStorage
function getResultsFromStorage() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Ошибка чтения из localStorage:', error);
        return [];
    }
}

// Сохранить результаты в localStorage
function saveResultsToStorage(results) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
        return true;
    } catch (error) {
        console.error('Ошибка сохранения в localStorage:', error);
        alert('Ошибка сохранения данных. Возможно, переполнено хранилище браузера.');
        return false;
    }
}

// Добавить новый прибор
function addAppliance() {
    applianceCounter++;
    const applianceId = `appliance-${applianceCounter}`;
    
    const applianceHTML = `
        <div class="appliance-item" id="${applianceId}">
            <h4>
                ${t('appliance')} #${applianceCounter}
                <button class="btn btn-danger btn-sm" onclick="removeAppliance('${applianceId}')">${t('delete')}</button>
            </h4>
            <div class="appliance-grid">
                <div class="form-group">
                    <label>${t('name')}</label>
                    <input type="text" class="appliance-name" placeholder="${t('namePlaceholder')}">
                </div>
                <div class="form-group">
                    <label>${t('power')}</label>
                    <input type="number" class="appliance-power" step="0.1" min="0" placeholder="${t('powerPlaceholder')}">
                </div>
                <div class="form-group">
                    <label>${t('hoursPerDay')}</label>
                    <input type="number" class="appliance-hours" step="0.5" min="0" max="24" placeholder="${t('hoursPerDayPlaceholder')}">
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('appliancesList').insertAdjacentHTML('beforeend', applianceHTML);
}

// Удалить прибор
function removeAppliance(applianceId) {
    const element = document.getElementById(applianceId);
    if (element) {
        element.remove();
    }
}

// Собрать данные о приборах
function collectAppliances() {
    const applianceItems = document.querySelectorAll('.appliance-item');
    const collected = [];
    
    applianceItems.forEach(item => {
        const name = item.querySelector('.appliance-name').value || 'Без названия';
        const power = parseFloat(item.querySelector('.appliance-power').value) || 0;
        const hours = parseFloat(item.querySelector('.appliance-hours').value) || 0;
        
        if (power > 0 && hours > 0) {
            collected.push({
                name: name,
                powerKw: power,
                hoursPerDay: hours
            });
        }
    });
    
    return collected;
}

// Выполнить расчет
function calculate() {
    const pricePerKwh = parseFloat(document.getElementById('pricePerKwh').value);
    const periodDays = parseInt(document.getElementById('periodDays').value) || 30;
    const appliances = collectAppliances();
    
    // Валидация
    if (!pricePerKwh || pricePerKwh <= 0) {
        alert(t('enterValidPrice'));
        return;
    }
    
    if (appliances.length === 0) {
        alert(t('addAtLeastOneAppliance'));
        return;
    }
    
    try {
        let totalMonthlyConsumption = 0;
        const applianceDetails = appliances.map(appliance => {
            const { name, powerKw, hoursPerDay } = appliance;
            
            // Потребление в день (кВт⋅ч)
            const dailyConsumption = powerKw * hoursPerDay;
            // Потребление в месяц (30 дней)
            const monthlyConsumption = dailyConsumption * 30;
            // Стоимость в месяц
            const monthlyCost = monthlyConsumption * pricePerKwh;

            totalMonthlyConsumption += monthlyConsumption;

            return {
                name,
                powerKw,
                hoursPerDay,
                dailyConsumption: dailyConsumption.toFixed(2),
                monthlyConsumption: monthlyConsumption.toFixed(2),
                monthlyCost: monthlyCost.toFixed(2)
            };
        });

        const monthlyTotal = (totalMonthlyConsumption * pricePerKwh).toFixed(2);
        
        // Расчет за период
        const periodConsumption = (totalMonthlyConsumption / 30) * periodDays;
        const periodTotal = (periodConsumption * pricePerKwh).toFixed(2);

        const result = {
            pricePerKwh,
            appliances: applianceDetails,
            totalMonthlyConsumption: totalMonthlyConsumption.toFixed(2),
            monthlyTotal,
            periodDays: periodDays,
            periodConsumption: periodConsumption.toFixed(2),
            periodTotal
        };

        lastCalculationResult = result;
        displayResults(result);
        
    } catch (error) {
        console.error('Ошибка:', error);
        alert(t('errorCalculating'));
    }
}

// Отобразить результаты
function displayResults(result) {
    // Показать секцию результатов
    document.getElementById('results').style.display = 'block';
    
    const currSymbol = getCurrencySymbol();
    
    // Обновить суммарные показатели
    document.getElementById('totalMonthlyConsumption').textContent = 
        `${result.totalMonthlyConsumption} kWh`;
    document.getElementById('monthlyTotal').textContent = 
        `${currSymbol}${result.monthlyTotal}`;
    document.getElementById('displayPeriodDays').textContent = result.periodDays;
    document.getElementById('periodConsumption').textContent = 
        `${result.periodConsumption} kWh`;
    document.getElementById('periodTotal').textContent = 
        `${currSymbol}${result.periodTotal}`;
    
    // Заполнить таблицу приборов
    const tbody = document.querySelector('#appliancesTable tbody');
    tbody.innerHTML = '';
    
    result.appliances.forEach(appliance => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${appliance.name}</td>
            <td>${appliance.powerKw}</td>
            <td>${appliance.hoursPerDay}</td>
            <td>${appliance.dailyConsumption}</td>
            <td>${appliance.monthlyConsumption}</td>
            <td>${currSymbol}${appliance.monthlyCost}</td>
        `;
        tbody.appendChild(row);
    });
    
    // Прокрутить к результатам
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Сохранить результат
function saveResult() {
    if (!lastCalculationResult) {
        alert(t('calculateFirst'));
        return;
    }
    
    try {
        const results = getResultsFromStorage();
        
        if (editingResultId) {
            // Обновляем существующий результат
            const index = results.findIndex(r => r.id === editingResultId);
            if (index !== -1) {
                results[index] = {
                    ...results[index],
                    ...lastCalculationResult
                };
            }
            alert(t('resultUpdated'));
        } else {
            // Создаем новый результат
            const newResult = {
                id: Date.now(),
                date: new Date().toISOString(),
                ...lastCalculationResult
            };
            results.push(newResult);
            alert(t('resultSaved'));
        }
        
        saveResultsToStorage(results);
        editingResultId = null;
        loadSavedResults();
        
    } catch (error) {
        console.error('Ошибка:', error);
        alert(t('errorSaving'));
    }
}

// Загрузить сохраненные результаты
function loadSavedResults() {
    try {
        const results = getResultsFromStorage();
        displaySavedResults(results);
        
        // Показать/скрыть кнопку печати в зависимости от наличия результатов
        const printButton = document.getElementById('printSavedButton');
        if (printButton) {
            printButton.style.display = results.length > 0 ? 'inline-flex' : 'none';
        }
    } catch (error) {
        console.error('Ошибка:', error);
        document.getElementById('savedResults').innerHTML = 
            '<div class="empty-state"><p>Ошибка загрузки результатов</p></div>';
    }
}

// Отобразить сохраненные результаты
function displaySavedResults(results) {
    const container = document.getElementById('savedResults');
    
    if (results.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>${t('noSavedResultsText')}</p>
            </div>
        `;
        return;
    }
    
    // Сортировать по дате (новые сначала)
    results.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const locale = currentLanguage === 'ru' ? 'ru-RU' : 'en-US';
    
    container.innerHTML = results.map(result => {
        const date = new Date(result.date);
        const formattedDate = date.toLocaleString(locale, translations[currentLanguage].dateFormat);
        
        const currSymbol = getCurrencySymbol();
        
        const appliancesHTML = result.appliances.map(app => `
            <li>
                <strong>${app.name}</strong>: 
                ${app.powerKw} kW × ${app.hoursPerDay} ${currentLanguage === 'ru' ? 'ч/день' : 'h/day'} = 
                ${app.monthlyConsumption} kWh/${currentLanguage === 'ru' ? 'мес' : 'mo'} (${currSymbol}${app.monthlyCost}/${currentLanguage === 'ru' ? 'месяц' : 'month'})
            </li>
        `).join('');
        
        return `
            <div class="saved-result-item">
                <div class="saved-result-header">
                    <div class="saved-result-date">${formattedDate}</div>
                    <div class="saved-result-actions">
                        <button class="btn btn-warning btn-sm" onclick="editResult(${result.id})">
                            ${t('edit')}
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteResult(${result.id})">
                            ${t('delete')}
                        </button>
                    </div>
                </div>
                <div class="saved-result-details">
                    <div class="saved-result-detail">
                        <strong>${t('pricePerKwhLabel')}</strong>
                        ${currSymbol}${result.pricePerKwh}
                    </div>
                    <div class="saved-result-detail">
                        <strong>${t('consumptionMonthLabel')}</strong>
                        ${result.totalMonthlyConsumption || 'N/A'} kWh
                    </div>
                    <div class="saved-result-detail">
                        <strong>${t('costMonthLabel')}</strong>
                        ${currSymbol}${result.monthlyTotal}
                    </div>
                    <div class="saved-result-detail">
                        <strong>${t('periodLabel')}</strong>
                        ${result.periodDays} ${currentLanguage === 'ru' ? 'дней' : 'days'}
                    </div>
                    <div class="saved-result-detail">
                        <strong>${t('consumptionPeriodLabel')}</strong>
                        ${result.periodConsumption || 'N/A'} kWh
                    </div>
                    <div class="saved-result-detail">
                        <strong>${t('costPeriodLabel')}</strong>
                        ${currSymbol}${result.periodTotal}
                    </div>
                </div>
                <div class="saved-result-appliances">
                    <h5>${t('appliancesCount').replace('{count}', result.appliances.length)}</h5>
                    <ul>${appliancesHTML}</ul>
                </div>
            </div>
        `;
    }).join('');
}

// Редактировать результат
function editResult(id) {
    try {
        const results = getResultsFromStorage();
        const result = results.find(r => r.id === id);
        
        if (!result) {
            alert(t('resultNotFound'));
            return;
        }
        
        // Установить режим редактирования
        editingResultId = id;
        
        // Заполнить форму данными из результата
        document.getElementById('pricePerKwh').value = result.pricePerKwh;
        document.getElementById('periodDays').value = result.periodDays;
        
        // Очистить список приборов
        document.getElementById('appliancesList').innerHTML = '';
        applianceCounter = 0;
        
        // Добавить приборы из результата
        result.appliances.forEach(appliance => {
            addAppliance();
            const lastAppliance = document.querySelector('.appliance-item:last-child');
            lastAppliance.querySelector('.appliance-name').value = appliance.name;
            lastAppliance.querySelector('.appliance-power').value = appliance.powerKw;
            lastAppliance.querySelector('.appliance-hours').value = appliance.hoursPerDay;
        });
        
        // Прокрутить к форме
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        alert(t('dataLoadedForEditing'));
        
    } catch (error) {
        console.error('Ошибка:', error);
        alert(t('errorLoadingForEdit'));
    }
}

// Удалить результат
function deleteResult(id) {
    if (!confirm(t('confirmDelete'))) {
        return;
    }
    
    try {
        let results = getResultsFromStorage();
        results = results.filter(r => r.id !== id);
        saveResultsToStorage(results);
        loadSavedResults();
    } catch (error) {
        console.error('Ошибка:', error);
        alert(t('errorDeleting'));
    }
}

// Экспорт результатов в JSON файл
function exportResults() {
    try {
        const results = getResultsFromStorage();
        
        if (results.length === 0) {
            alert(t('noDataToExport'));
            return;
        }
        
        const dataStr = JSON.stringify(results, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `electro-calc-results-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        alert(t('resultsExported'));
    } catch (error) {
        console.error('Ошибка экспорта:', error);
        alert(t('errorExporting'));
    }
}

// Импорт результатов из JSON файла
function importResults() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (event) => {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                
                if (!Array.isArray(importedData)) {
                    throw new Error('Неверный формат файла');
                }
                
                // Проверка структуры данных
                const isValid = importedData.every(item => 
                    item.id && item.date && item.pricePerKwh && Array.isArray(item.appliances)
                );
                
                if (!isValid) {
                    throw new Error('Файл содержит некорректные данные');
                }
                
                const currentResults = getResultsFromStorage();
                
                // Объединение данных (избегаем дубликатов по ID)
                const existingIds = new Set(currentResults.map(r => r.id));
                const newResults = importedData.filter(r => !existingIds.has(r.id));
                
                const mergedResults = [...currentResults, ...newResults];
                saveResultsToStorage(mergedResults);
                loadSavedResults();
                
                alert(t('resultsImported').replace('{count}', newResults.length));
            } catch (error) {
                console.error('Ошибка импорта:', error);
                alert(t('errorImporting'));
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

// Очистить все результаты
function clearAllResults() {
    if (!confirm(t('confirmClearAll'))) {
        return;
    }
    
    try {
        localStorage.removeItem(STORAGE_KEY);
        loadSavedResults();
        alert(t('allResultsDeleted'));
    } catch (error) {
        console.error('Ошибка:', error);
        alert(t('errorClearing'));
    }
}

// Распечатать сохраненные результаты
function printSavedResults() {
    const results = getResultsFromStorage();
    
    if (results.length === 0) {
        alert(t('noSavedResultsToPrint'));
        return;
    }
    
    // Добавить дату печати к секции сохраненных результатов
    const locale = currentLanguage === 'ru' ? 'ru-RU' : 'en-US';
    const printDate = t('printDate') + ' ' + new Date().toLocaleString(locale, translations[currentLanguage].dateFormat);
    
    const savedResultsSection = document.querySelector('.saved-results-section');
    if (savedResultsSection) {
        savedResultsSection.setAttribute('data-print-date', printDate);
    }
    
    // Вызвать окно печати
    setTimeout(() => {
        window.print();
    }, 100);
}

