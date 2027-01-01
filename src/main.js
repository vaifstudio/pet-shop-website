import "@fontsource/bagel-fat-one/latin.css";
import "@fontsource-variable/figtree";
import "./style.css";
import { openingHours, products } from "./shop.js";

document.querySelector("#hours").textContent = openingHours;

const list = document.querySelector("#products");
for (const { name, pet, price } of products) {
  const row = list.insertRow();
  const title = document.createElement("th");
  title.scope = "row";
  title.textContent = name;
  row.append(title);
  row.insertCell().textContent = pet;
  row.insertCell().textContent = price;
}
