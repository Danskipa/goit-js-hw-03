//  Створіть об'єкт "bankAccount" з властивостями "ownerName", "accountNumber", "balance". Додайте до об'єкту метод "deposit",
//  який дозволяє додавати гроші на рахунок, та метод "withdraw", який дозволяє знімати гроші з рахунку.
//  Використайте cofirm() щоб поповнити рахунок або отримати готівку та prompt() щоб дізнатися сумму.
//  Після проведення операції виводити повідомлення про залишок на рахунку.

const bankAccount = {
  ownerName: "Skipa Daniil",
  accountNumber: "1234567890",
  balance: 1200,

  deposit() {
    const sum = Number(prompt("Введіть суму для поповнення рахунку:"));
    if (sum > 0) {
      this.balance += sum;
      alert(`Рахунок успішно поповнено. баланс: ${this.balance} грн`);
    } else {
      alert("Некоректна сума");
    }
  },
  withdraw() {
    const sum = Number(prompt("Введіть суму для зняття коштів:"));

    if (sum > 0 && sum <= this.balance) {
      this.balance -= sum;
      alert(`Гроші успішно знято. Поточний баланс: ${this.balance} грн`);
    } else {
      alert("Недостатньо коштів або некоректна сума");
    }
  },
};

if (confirm("Бажаєте поповнити рахунок?")) {
  bankAccount.deposit();
} else if (confirm("Бажаєте зняти готівку?")) {
  bankAccount.withdraw();
} else {
  alert(`баланс: ${bankAccount.balance} грн`);
}
