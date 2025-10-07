# ⚡ Electricity Cost Calculator

*English version | [Русская версия](README_RU.md)*

A convenient web calculator for calculating the cost of electricity consumption by household appliances.

## 🌐 Demo

**[Open Application →](https://grom42kem.github.io/electrocalc/)**

## 📋 Description

The Electricity Cost Calculator is a simple and convenient web application for calculating the cost of electricity consumption by various heating and household appliances. The application helps to plan electricity costs and monitor consumption.

## ✨ Key Features

- 🧮 **Accurate calculation** — calculates consumption and electricity costs for each appliance separately and in total
- 💰 **Currency support** — works with 6 currencies: USD ($), EUR (€), RUB (₽), GBP (£), CNY (¥), JPY (¥)
- 🌍 **Bilingual interface** — full support for Russian and English languages
- 📊 **Detailed breakdown** — detailed table with calculations for each appliance
- 💾 **Save results** — automatic saving of calculations in browser localStorage
- 📥📤 **Export/Import** — save and load results in JSON format
- 🖨️ **Print** — ability to print all saved results
- ✏️ **Edit** — modify and update previously saved calculations
- 📱 **Responsive design** — displays correctly on all devices

## 🛠️ Technologies

The project is built using pure web technologies without external dependencies:

- **HTML5** — application structure
- **CSS3** — modern design with gradients and animations
- **JavaScript (ES6+)** — application logic
- **LocalStorage API** — client-side data storage

## 📦 Project Structure

```
electro-calc/
├── index.html       # Main page
├── style.css        # Application styles
├── app.js           # Main logic
├── translations.js  # Translations (EN/RU)
├── currencies.js    # Currency data
├── README.md        # Documentation (English)
└── README_RU.md     # Documentation (Russian)
```

## 🚀 Usage

### Online

Simply open the application at: [https://grom42kem.github.io/electrocalc/](https://grom42kem.github.io/electrocalc/)

### Local

1. Clone the repository:
```bash
git clone https://github.com/grom42kem/electrocalc.git
cd electrocalc
```

2. Open the `index.html` file in your browser or start a local server:
```bash
# For example, using Python
python -m http.server 8000

# Or using Node.js
npx http-server -p 8000
```

3. Open in browser: `http://localhost:8000`

## 📖 User Guide

1. **Set main parameters:**
   - Enter the price per kWh in your region
   - Select currency
   - Specify the calculation period (default 30 days)

2. **Add appliances:**
   - Click "+ Add Appliance"
   - Specify the appliance name (e.g., "Heater")
   - Enter power in kW (e.g., 2.0)
   - Specify the number of operating hours per day (e.g., 8)

3. **Calculate:**
   - Click the "Calculate" button
   - Review the results: consumption and cost

4. **Save result:**
   - Click "Save Result" to save to history
   - View all saved calculations below

5. **Data management:**
   - 🔄 Refresh — update the list of saved results
   - 🖨️ Print — print all results
   - 💾 Save to PC — export data to JSON
   - 📂 Load from PC — import data from JSON
   - 🗑️ Clear All — delete all saved results

## 💡 Usage Examples

### Example 1: Heating Cost Calculation
- Heater 2 kW, operates 8 hours per day
- Electricity price: $0.12/kWh
- Monthly consumption: 480 kWh
- Monthly cost: $57.60

### Example 2: Appliance Comparison
Add multiple appliances and compare their consumption:
- Oil heater: 2.5 kW × 6 h/day
- Infrared heater: 1.2 kW × 8 h/day
- Convector: 2.0 kW × 5 h/day

## 🤝 Contributing

Any suggestions for improving the project are welcome!

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is distributed freely and can be used for any purpose.

## 👤 Author

**grom42kem**

- GitHub: [@grom42kem](https://github.com/grom42kem)
- Project: [electrocalc](https://github.com/grom42kem/electrocalc)

## 🙏 Acknowledgments

- Thanks to everyone who uses this calculator!
- If the project was helpful, give it a ⭐ on GitHub

---

© 2025 Electricity Calculator
