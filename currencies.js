// Список поддерживаемых валют
const currencies = {
    USD: { symbol: '$', name: 'US Dollar', nameRu: 'Доллар США' },
    EUR: { symbol: '€', name: 'Euro', nameRu: 'Евро' },
    RUB: { symbol: '₽', name: 'Russian Ruble', nameRu: 'Российский рубль' },
    GBP: { symbol: '£', name: 'British Pound', nameRu: 'Фунт стерлингов' },
    CNY: { symbol: '¥', name: 'Chinese Yuan', nameRu: 'Китайский юань' },
    JPY: { symbol: '¥', name: 'Japanese Yen', nameRu: 'Японская йена' }
};

// Валюта по умолчанию для каждого языка
const defaultCurrencyByLanguage = {
    en: 'USD',
    ru: 'RUB'
};

