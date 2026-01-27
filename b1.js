console.log("bài 1 ngày 22-1-25");
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

const products = [
    new Product(1, "iPhone 15 Pro", 35000000, 10, "Điện thoại", true),
    new Product(2, "Samsung Galaxy S24", 28000000, 0, "Điện thoại", false),
    new Product(3, "Đắc nhân tâm", 143000, 5, "Sách", true),
    new Product(4, "Sạc dự phòng Cheero Power Plus", 650000, 20, "Phụ kiện", true),
    new Product(5, "Apple Watch", 12000000, 8, "Đồng hồ", true),
    new Product(6, "Dell XPS 13", 29000000, 3, "Laptop", false),
];
//câu 3
const nameAndPrice = products.map(p => ({
    name: p.name,
    price: p.price
}));
console.log("Câu 3:", nameAndPrice);
//câu 4
console.log("Câu 4: Danh sách sản phẩm còn hàng");
const inStockProducts = products.filter(p => p.quantity > 0);
console.log(inStockProducts);
//câu 5
const hasExpensiveProduct = products.some(p => p.price > 30000000);
if (hasExpensiveProduct) {
    console.log("Bài 5: Có ít nhất một sản phẩm có giá trên 30 triệu");
} else {
    console.log("Bài 5: Không có sản phẩm nào có giá trên 30 triệu");
}
//câu 6
const accessories = products.filter(p => p.category === "Accessories");

const allAccessoriesAvailable =
    accessories.length > 0 && accessories.every(p => p.isAvailable === true);

if (allAccessoriesAvailable) {
    console.log("Bài 6: Tất cả sản phẩm thuộc danh mục Accessories đều đang được bán");
} else {
    console.log("Bài 6: Có ít nhất một sản phẩm Accessories không được bán");
}

//câu 7
const totalInventoryValue = products.reduce(
    (total, p) => total + p.price * p.quantity, 0
);
console.log("Câu 7: Tổng giá trị kho =", totalInventoryValue);
//câu 8
console.log("Câu 8:");
for (const product of products) {
    console.log(
        `${product.name} - ${product.category} - ${product.isAvailable ? "Đang bán" : "Ngừng bán"}`
    );
}
//câu 9
for (const product of products) {
    console.log(`\nSản phẩm: ${product.name}`);

    for (const key in product) {
        console.log(`  ${key}: ${product[key]}`);
    }
}
//câu 10
console.log("Câu 10: Danh sách sản phẩm đang bán và còn hàng");
const sellingAndInStockNames = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);

console.log(sellingAndInStockNames);