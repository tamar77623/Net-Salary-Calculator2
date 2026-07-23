# Net-Salary-Calculator2
# 📊 Employee Cost to Company (CTC) & Hourly Rate Calculator

A powerful, business-oriented JavaScript application designed for HR managers and financial teams. It calculates the **true annual cost of an employee (CTC)** and determines their **real productive hourly rate** after accounting for taxes, retirement contributions, healthcare, and annual leave.

---

## 🌟 Key Features

* **Real CTC Calculation:** Goes beyond gross salary to include mandatory employer benefits, health insurance, bonuses, and operational tool allowances.
* **Productive Hours Logic:** Calculates actual working days and hours by factoring in weekends, public holidays, and paid time off (PTO).
* **Real Hourly Cost Output:** Computes the exact hourly cost of an employee based on their active working hours.
* **Dynamic Calculations:** Instant updates using pure JavaScript without unnecessary page reloads.

---

## 📐 Financial Logic & Formulas

The application executes the following core financial logic:

1. **Annual Gross Salary:**
   $$\text{Gross Salary} \times 12$$

2. **Total Annual Benefits:**
   $$\text{Annual Pension} + \text{Annual Health Insurance} + \text{Tools Allowances}$$

3. **Total Cost to Company (CTC):**
   $$\text{Annual Gross} + \text{Annual Bonus} + \text{Total Annual Benefits}$$

4. **Productive Working Hours:**
   $$\text{Working Days} = 365 - (\text{Weekends} + \text{Paid Leave} + \text{Holidays})$$
   $$\text{Total Working Hours} = \text{Working Days} \times \text{Daily Hours}$$

5. **Real Hourly Rate:**
   $$\frac{\text{Total CTC}}{\text{Total Working Hours}}$$

---

## 🛠️ Built With

* **HTML5** – Structured semantic layout and input forms.
* **CSS3** – Modern dashboard-style visual components.
* **JavaScript (ES6+)** – DOM manipulation, data validation, and financial calculations.

---

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/employee-ctc-calculator.git](https://github.com/YOUR_USERNAME/employee-ctc-calculator.git)
