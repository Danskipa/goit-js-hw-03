// Створіть об’єкт "user", який буде мати властивості "name", "email", "password".
// Додайте метод "login", який буде перевіряти правильність введеного email та password.
const user = {
  name: "Danya",
  email: "d71011072@gmail.com",
  password: "12345678",

  login() {
    const inputEmail = prompt("Введіть email:");
    const inputPassword = prompt("Введіть пароль:");
    if (inputEmail === this.email && inputPassword === this.password) {
      alert("Вхід успішний");
    } else {
      alert("Невірний email або пароль");
    }
  },
};

user.login();
