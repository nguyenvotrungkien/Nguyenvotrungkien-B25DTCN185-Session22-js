let products = JSON.parse(localStorage.getItem("products")) || [];
const tbody = document.getElementById("tbody");
const totalBadge = document.getElementById("totalBadge");
let isEdit = false;
let editId = null;
const saveLocal = () => {
  localStorage.setItem("products", JSON.stringify(products));
};
const renderTable = () => {
  tbody.innerHTML = "";
  if (products.length === 0) {
    document.getElementById("emptyState").style.display = "block";
  } else {
    document.getElementById("emptyState").style.display = "none";
  }
  products.forEach((p, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${p.name}</td>
        <td>${Number(p.price).toLocaleString()} ₫</td>
        <td class="center">${p.stock}</td>
        <td>
          <button onclick="editProduct(${p.id})">✏ Sửa</button>
          <button onclick="deleteProduct(${p.id})">✕ Xóa</button>
        </td>
      </tr>
    `;
  });
  totalBadge.innerText = `${products.length} sản phẩm`;
};
const resetForm = () => {
  document.getElementById("iName").value = "";
  document.getElementById("iPrice").value = "";
  document.getElementById("iStock").value = "";
  isEdit = false;
  editId = null;
  document.getElementById("formTitle").innerText = "Thêm sản phẩm mới";
  document.getElementById("btnSubmit").innerText = "Thêm sản phẩm";
};
const submitForm = () => {
  const name = document.getElementById("iName").value.trim();
  const price = document.getElementById("iPrice").value;
  const stock = document.getElementById("iStock").value;
  if (name === "") {
    alert("Vui lòng nhập tên sản phẩm.");
    return;
  }
  const isDuplicate = products.some(
    (p) => p.name.toLowerCase() === name.toLowerCase() && p.id !== editId,
  );
  if (isDuplicate) {
    alert("Tên sản phẩm đã tồn tại.");
    return;
  }
  if (price <= 0) {
    alert("Giá phải là số dương lớn hơn 0.");
    return;
  }
  if (!Number.isInteger(Number(stock)) || stock < 0) {
    alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
    return;
  }
  if (!isEdit) {
    const newId =
      products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    const newProduct = {
      id: newId,
      name,
      price,
      stock,
    };
    products.push(newProduct);
    alert("Thêm sản phẩm thành công!");
  } else {
    products = products.map((p) =>
      p.id === editId ? { ...p, name, price, stock } : p,
    );
    alert("Cập nhật sản phẩm thành công!");
  }
  saveLocal();
  renderTable();
  resetForm();
};
const editProduct = (id) => {
  const product = products.find((p) => p.id === id);
  document.getElementById("iName").value = product.name;
  document.getElementById("iPrice").value = product.price;
  document.getElementById("iStock").value = product.stock;
  isEdit = true;
  editId = id;
  document.getElementById("formTitle").innerText = "Chỉnh sửa sản phẩm";
  document.getElementById("btnSubmit").innerText = "Lưu thay đổi";
};
const deleteProduct = (id) => {
  const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm không?");
  if (!confirmDelete) return;
  products = products.filter((p) => p.id !== id);
  alert("Xóa sản phẩm thành công!");
  saveLocal();
  renderTable();
};
renderTable();
const searchProduct = () => {
};
const filterProduct = () => {
};
