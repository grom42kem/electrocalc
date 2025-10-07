// Переводы для приложения
const translations = {
    en: {
        // Header
        appTitle: "⚡ Electricity Cost Calculator",
        appSubtitle: "Calculate your electricity consumption costs",
        
        // Main parameters
        mainParams: "Main Parameters",
        pricePerKwh: "Price per kWh",
        pricePerKwhPlaceholder: "For example: 0.12",
        currency: "Currency",
        periodDays: "Calculation period (days)",
        periodDaysPlaceholder: "For example: 30",
        
        // Appliances
        appliances: "Heating Appliances",
        appliance: "Appliance",
        addAppliance: "+ Add Appliance",
        name: "Name",
        namePlaceholder: "For example: Heater",
        power: "Power (kW)",
        powerPlaceholder: "For example: 2.0",
        hoursPerDay: "Operating hours per day",
        hoursPerDayPlaceholder: "For example: 8",
        delete: "Delete",
        
        // Actions
        calculate: "Calculate",
        saveResult: "Save Result",
        
        // Results
        calculationResults: "Calculation Results",
        totalMonthlyConsumption: "Total monthly consumption:",
        monthlyCost: "Monthly cost:",
        periodConsumption: "Consumption for period ({days} days):",
        periodCost: "Cost for period:",
        applianceDetails: "Appliance Details",
        
        // Table headers
        appliance: "Appliance",
        powerKw: "Power (kW)",
        hoursDay: "Hours/day",
        consumptionDay: "Consumption/day (kWh)",
        consumptionMonth: "Consumption/month (kWh)",
        costMonth: "Cost/month (₽)",
        
        // Saved results
        savedResults: "Saved Results",
        refresh: "🔄 Refresh",
        print: "🖨️ Print",
        saveToPC: "💾 Save to PC",
        loadFromPC: "📂 Load from PC",
        clearAll: "🗑️ Clear All",
        edit: "Edit",
        
        // Tooltips
        refreshTooltip: "Refresh list",
        printTooltip: "Print all saved results",
        saveToPCTooltip: "Download results to computer in JSON file",
        loadFromPCTooltip: "Load results from computer from JSON file",
        clearAllTooltip: "Delete all results",
        
        // Messages
        enterValidPrice: "Please enter a valid price per kWh",
        addAtLeastOneAppliance: "Please add at least one appliance with filled data",
        calculateFirst: "Calculate first",
        resultSaved: "Result successfully saved!",
        resultUpdated: "Result successfully updated!",
        errorSaving: "An error occurred while saving. Please try again.",
        errorCalculating: "An error occurred during calculation. Please try again.",
        dataLoadedForEditing: "Data loaded for editing. After making changes, click 'Calculate', then 'Save Result'",
        errorLoadingForEdit: "An error occurred while loading data for editing.",
        confirmDelete: "Are you sure you want to delete this result?",
        errorDeleting: "An error occurred while deleting. Please try again.",
        noDataToExport: "No data to export",
        resultsExported: "Results successfully exported!",
        errorExporting: "An error occurred while exporting data.",
        resultsImported: "Successfully imported {count} results!",
        errorImporting: "Error importing file. Make sure the file contains valid data.",
        confirmClearAll: "Are you sure you want to delete ALL saved results? This action is irreversible!",
        allResultsDeleted: "All results deleted",
        errorClearing: "An error occurred while clearing data.",
        noSavedResults: "No saved results",
        errorLoadingResults: "Error loading results",
        resultNotFound: "Result not found",
        noSavedResultsToPrint: "No saved results to print",
        
        // Date format
        dateFormat: {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        },
        
        // Saved result details
        pricePerKwhLabel: "Price per kWh",
        consumptionMonthLabel: "Consumption/month",
        costMonthLabel: "Cost/month",
        periodLabel: "Period",
        consumptionPeriodLabel: "Consumption/period",
        costPeriodLabel: "Cost/period",
        appliancesCount: "Appliances ({count}):",
        
        // Footer
        footerText: "© 2025 Electricity Calculator",
        
        // Print
        printDate: "Print date:",
        
        // Empty state
        noSavedResultsText: "No saved results"
    },
    
    ru: {
        // Header
        appTitle: "⚡ Калькулятор затрат электроэнергии",
        appSubtitle: "Рассчитайте стоимость потребления электроэнергии",
        
        // Main parameters
        mainParams: "Основные параметры",
        pricePerKwh: "Цена за кВт⋅ч",
        pricePerKwhPlaceholder: "Например: 5.50",
        currency: "Валюта",
        periodDays: "Период расчета (дней)",
        periodDaysPlaceholder: "Например: 30",
        
        // Appliances
        appliances: "Отопительные приборы",
        appliance: "Прибор",
        addAppliance: "+ Добавить прибор",
        name: "Название",
        namePlaceholder: "Например: Обогреватель",
        power: "Мощность (кВт)",
        powerPlaceholder: "Например: 2.0",
        hoursPerDay: "Часов работы в день",
        hoursPerDayPlaceholder: "Например: 8",
        delete: "Удалить",
        
        // Actions
        calculate: "Рассчитать",
        saveResult: "Сохранить результат",
        
        // Results
        calculationResults: "Результаты расчета",
        totalMonthlyConsumption: "Общее потребление в месяц:",
        monthlyCost: "Стоимость за месяц:",
        periodConsumption: "Потребление за период ({days} дней):",
        periodCost: "Стоимость за период:",
        applianceDetails: "Детализация по приборам",
        
        // Table headers
        appliance: "Прибор",
        powerKw: "Мощность (кВт)",
        hoursDay: "Часов/день",
        consumptionDay: "Потребление/день (кВт⋅ч)",
        consumptionMonth: "Потребление/месяц (кВт⋅ч)",
        costMonth: "Стоимость/месяц (₽)",
        
        // Saved results
        savedResults: "Сохраненные результаты",
        refresh: "🔄 Обновить",
        print: "🖨️ Распечатать",
        saveToPC: "💾 Сохранить на ПК",
        loadFromPC: "📂 Загрузить с ПК",
        clearAll: "🗑️ Очистить всё",
        edit: "Редактировать",
        
        // Tooltips
        refreshTooltip: "Обновить список",
        printTooltip: "Распечатать все сохраненные результаты",
        saveToPCTooltip: "Скачать результаты на компьютер в JSON файл",
        loadFromPCTooltip: "Загрузить результаты с компьютера из JSON файла",
        clearAllTooltip: "Удалить все результаты",
        
        // Messages
        enterValidPrice: "Пожалуйста, введите корректную цену за кВт⋅ч",
        addAtLeastOneAppliance: "Пожалуйста, добавьте хотя бы один прибор с заполненными данными",
        calculateFirst: "Сначала выполните расчет",
        resultSaved: "Результат успешно сохранен!",
        resultUpdated: "Результат успешно обновлен!",
        errorSaving: "Произошла ошибка при сохранении. Пожалуйста, попробуйте снова.",
        errorCalculating: "Произошла ошибка при расчете. Пожалуйста, попробуйте снова.",
        dataLoadedForEditing: "Данные загружены для редактирования. После изменения нажмите 'Рассчитать', затем 'Сохранить результат'",
        errorLoadingForEdit: "Произошла ошибка при загрузке данных для редактирования.",
        confirmDelete: "Вы уверены, что хотите удалить этот результат?",
        errorDeleting: "Произошла ошибка при удалении. Пожалуйста, попробуйте снова.",
        noDataToExport: "Нет данных для экспорта",
        resultsExported: "Результаты успешно экспортированы!",
        errorExporting: "Произошла ошибка при экспорте данных.",
        resultsImported: "Успешно импортировано {count} результатов!",
        errorImporting: "Ошибка при импорте файла. Убедитесь, что файл содержит корректные данные.",
        confirmClearAll: "Вы уверены, что хотите удалить ВСЕ сохраненные результаты? Это действие необратимо!",
        allResultsDeleted: "Все результаты удалены",
        errorClearing: "Произошла ошибка при очистке данных.",
        noSavedResults: "Нет сохраненных результатов",
        errorLoadingResults: "Ошибка загрузки результатов",
        resultNotFound: "Результат не найден",
        noSavedResultsToPrint: "Нет сохраненных результатов для печати",
        
        // Date format
        dateFormat: {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        },
        
        // Saved result details
        pricePerKwhLabel: "Цена за кВт⋅ч",
        consumptionMonthLabel: "Потребление/месяц",
        costMonthLabel: "Стоимость/месяц",
        periodLabel: "Период",
        consumptionPeriodLabel: "Потребление/период",
        costPeriodLabel: "Стоимость/период",
        appliancesCount: "Приборы ({count}):",
        
        // Footer
        footerText: "© 2025 Калькулятор электроэнергии",
        
        // Print
        printDate: "Дата печати:",
        
        // Empty state
        noSavedResultsText: "Нет сохраненных результатов"
    }
};

