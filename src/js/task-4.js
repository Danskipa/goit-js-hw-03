// Створіть об'єкт "movie" з властивостями "title", "director", "year", "rating".
// Додайте до об'єкту метод, який повертає "true", якщо рейтинг фільму вище 8, та "false", якщо рейтинг фільму 8 або нижче.
// Вивести значення властивостей в консоль.

const movie = {
  title: "interstellar",
  director: "Christopher Nolan and Jonathan Nolan",
  year: 2014,
  rating: 9.8,
  isRating() {
    return this.rating > 8;
  },
};
// новий метод spread
const b = { ...movie };
console.log(b);
