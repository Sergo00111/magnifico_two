const burger = document.querySelector(".burger");
const navigation = document.querySelector(".burger__navigation");

burger.addEventListener("click", () => {
    navigation.classList.toggle("active");
});
  