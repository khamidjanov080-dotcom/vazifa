/*function ochirish(arr) {
  return [...new Set(arr)];
}

const numbers = [1, 2, 2, 3, 4, 4, 5, 1];
console.log(ochirish(numbers));*/

/*function suma(arr) {
  return arr.reduce((accumulator, current) => accumulator + current, 0);
}

console.log(suma([1, 2, 3, 4, 5]));
console.log(suma([]));*/

/*function kattat(arr) {
  if (arr.length === 0) return null;

  let max = arr[0];
  for (const num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

console.log(kattat([-15, -3, -28, -1]));
console.log(kattat([12, 45, 7, 89, 23]));
console.log(kattat([]));*/

/*function indextopish(arr, item) {
  return arr.indexOf(item);
}

const fruits = ["non", "choy", "shakar", "kofe"];
console.log(indextopish(fruits, "shakar"));
console.log(indextopish(fruits, "shaftoli"));*/

/*function teskaristr(str) {
  return str.split("").reverse().join("");
}

console.log(teskaristr("salom"));
console.log(teskaristr("fullstack"));*/

/*const products = [
  { id: 1, name: "Simsiz quloqchin", price: 45, category: "Elektronika" },
  { id: 2, name: "Mexanik klaviatura", price: 85, category: "Elektronika" },
  { id: 3, name: "Smart soat", price: 120, category: "Elektronika" },
  { id: 4, name: "Qahva qaynatgich", price: 65, category: "Maishiy texnika" },
  { id: 5, name: "Aerogril", price: 110, category: "Maishiy texnika" },
  { id: 6, name: "Paxta futbolka", price: 18, category: "Kiyim-kechak" },
  { id: 7, name: "Jinsi shim", price: 42, category: "Kiyim-kechak" },
  { id: 8, name: "Yugurish krossovkasi", price: 75, category: "Poyabzal" },
  {
    id: 9,
    name: "Suv o'tkazmaydigan ryukzak",
    price: 38,
    category: "Aksessuarlar",
  },
  { id: 10, name: "Termos krujka", price: 22, category: "Aksessuarlar" },
];

function enfqimmatbuyum(items) {
  if (!items || items.length === 0) return null;

  return items.reduce((maxProduct, currentProduct) => {
    return currentProduct.price > maxProduct.price
      ? currentProduct
      : maxProduct;
  });
}

console.log(enfqimmatbuyum(products));*/

/*const products = [
  { id: 1, name: "Simsiz quloqchin", price: 45, category: "Elektronika" },
  { id: 2, name: "Mexanik klaviatura", price: 85, category: "Elektronika" },
  { id: 3, name: "Smart soat", price: 120, category: "Elektronika" },
  { id: 4, name: "Qahva qaynatgich", price: 65, category: "Maishiy texnika" },
  { id: 5, name: "Aerogril", price: 110, category: "Maishiy texnika" },
  { id: 6, name: "Paxta futbolka", price: 18, category: "Kiyim-kechak" },
  { id: 7, name: "Jinsi shim", price: 42, category: "Kiyim-kechak" },
  { id: 8, name: "Yugurish krossovkasi", price: 75, category: "Poyabzal" },
  {
    id: 9,
    name: "Suv o'tkazmaydigan ryukzak",
    price: 38,
    category: "Aksessuarlar",
  },
  { id: 10, name: "Termos krujka", price: 22, category: "Aksessuarlar" },
];

function qoshish(items, newProductData) {
  const maxId = items.reduce((max, item) => (item.id > max ? item.id : max), 0);

  const newProduct = {
    id: maxId + 1,
    ...newProductData,
  };

  return [...items, newProduct];
}

const yangilash = qoshish(products, {
  name: "Simsiz sichqoncha",
  price: 29,
  category: "Elektronika",
});

console.log(yangilash.at(-1));

console.log("Asl massiv uzunligi:", products.length);*/

/*const products = [
  { id: 1, name: "Simsiz quloqchin", price: 45, category: "Elektronika" },
  { id: 2, name: "Mexanik klaviatura", price: 85, category: "Elektronika" },
  { id: 3, name: "Smart soat", price: 120, category: "Elektronika" },
  { id: 4, name: "Qahva qaynatgich", price: 65, category: "Maishiy texnika" },
  { id: 5, name: "Aerogril", price: 110, category: "Maishiy texnika" },
  { id: 6, name: "Paxta futbolka", price: 18, category: "Kiyim-kechak" },
  { id: 7, name: "Jinsi shim", price: 42, category: "Kiyim-kechak" },
  { id: 8, name: "Yugurish krossovkasi", price: 75, category: "Poyabzal" },
  {
    id: 9,
    name: "Suv o'tkazmaydigan ryukzak",
    price: 38,
    category: "Aksessuarlar",
  },
  { id: 10, name: "Termos krujka", price: 22, category: "Aksessuarlar" },
];

function deleteProductById(items, id) {
  return items.filter((product) => product.id !== id);
}

const remainingProducts = deleteProductById(products, 3);

console.log("Yangi massiv uzunligi:", remainingProducts.length);
console.log("Asl massiv uzunligi:", products.length);*/

/*const products = [
  { id: 1, name: "Simsiz quloqchin", price: 45, category: "Elektronika" },
  { id: 2, name: "Mexanik klaviatura", price: 85, category: "Elektronika" },
  { id: 3, name: "Smart soat", price: 120, category: "Elektronika" },
  { id: 4, name: "Qahva qaynatgich", price: 65, category: "Maishiy texnika" },
  { id: 5, name: "Aerogril", price: 110, category: "Maishiy texnika" },
  { id: 6, name: "Paxta futbolka", price: 18, category: "Kiyim-kechak" },
  { id: 7, name: "Jinsi shim", price: 42, category: "Kiyim-kechak" },
  { id: 8, name: "Yugurish krossovkasi", price: 75, category: "Poyabzal" },
  {
    id: 9,
    name: "Suv o'tkazmaydigan ryukzak",
    price: 38,
    category: "Aksessuarlar",
  },
  { id: 10, name: "Termos krujka", price: 22, category: "Aksessuarlar" },
];

function chegirma(items, discountPercent) {
  return items.map((product) => {
    const narx = product.price - (product.price * discountPercent) / 100;
    return {
      ...product,
      price: Number(narx.toFixed(2)),
    };
  });
}

const mahsulotlar = chegirma(products, 15);

console.log(mahsulotlar[0]);

console.log("Asl narx:", products[0].price);*/

const products = [
  { id: 1, name: "Simsiz quloqchin", price: 45, category: "Elektronika" },
  { id: 2, name: "Mexanik klaviatura", price: 85, category: "Elektronika" },
  { id: 3, name: "Smart soat", price: 120, category: "Elektronika" },
  { id: 4, name: "Qahva qaynatgich", price: 65, category: "Maishiy texnika" },
  { id: 5, name: "Aerogril", price: 110, category: "Maishiy texnika" },
  { id: 6, name: "Paxta futbolka", price: 18, category: "Kiyim-kechak" },
  { id: 7, name: "Jinsi shim", price: 42, category: "Kiyim-kechak" },
  { id: 8, name: "Yugurish krossovkasi", price: 75, category: "Poyabzal" },
  {
    id: 9,
    name: "Suv o'tkazmaydigan ryukzak",
    price: 38,
    category: "Aksessuarlar",
  },
  { id: 10, name: "Termos krujka", price: 22, category: "Aksessuarlar" },
];

function filterByCategory(items, categoryName) {
  if (!categoryName || typeof categoryName !== "string") return [];

  const normalizedCategory = categoryName.trim().toLowerCase();

  return items.filter(
    (product) => product.category.trim().toLowerCase() === normalizedCategory,
  );
}

// Sinab ko'rish:
console.log(filterByCategory(products, "elektronika"));
console.log(filterByCategory(products, "MAISHIY TEXNIKA"));
console.log(filterByCategory(products, "mavjud emas"));
