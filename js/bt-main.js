const validation = new Validation(DOM);
validation.attachOnBlurEvents();
dsnv = new Dsnv();
dsnv.loadFromLocalStorage();
dsnv.renderTable();

DOM.btnThem.onclick = () => {
  resetForm();
  DOM.btnCapNhat.style.display = "none";
  DOM.btnThemNV.style.display = "block";
  DOM.formTitle.innerText = "Thêm nhân viên";
  DOM.tknv.disabled = false;
};

DOM.btnThemNV.onclick = () => {
  const results = validation.validateAll();
  const isValidateAll = validation.isValidateAll(results);
  if (!isValidateAll) return;
  console.log(DOM.luongCB.value);
  // Nếu hợp lệ, tạo đối tượng nhân viên và thêm vào danh sách
  const nv = new NhanVien(
    DOM.tknv.value,
    DOM.name.value,
    DOM.email.value,
    DOM.password.value,
    DOM.datepicker.value,
    Number(DOM.luongCB.value),
    DOM.chucvu.value,
    Number(DOM.gioLam.value)
  );
  nv.tinhTongLuong();
  nv.xepLoaiNhanVien();

  // kiểm tra xem tài khoản đã tồn tại chưa
  const existingNV = dsnv.timNVTheoTaiKhoan(nv.taiKhoan);
  if (existingNV) {
    validation.showError(DOM.tbTKNV, "Tài khoản đã tồn tại");
    return;
  }

  dsnv.themNV(nv);
  dsnv.luuLocalStorage();
  dsnv.renderTable();
  showAlert("alert-success", "Thêm nhân viên thành công!");
  resetForm();
};

DOM.btnCapNhat.onclick = () => {
  const results = validation.validateAll();
  const isValidateAll = validation.isValidateAll(results);
  if (!isValidateAll) return;

  // nếu hợp lệ. Cập nhật đối tượng nhân viên và cập nhật giao diện
  const updatedNV = new NhanVien(
    DOM.tknv.value,
    DOM.name.value,
    DOM.email.value,
    DOM.password.value,
    DOM.datepicker.value,
    Number(DOM.luongCB.value),
    DOM.chucvu.value,
    Number(DOM.gioLam.value)
  );
  updatedNV.tinhTongLuong();
  updatedNV.xepLoaiNhanVien();

  updatedNV.tinhTongLuong();
  updatedNV.xepLoaiNhanVien();
  dsnv.capNhatNV(updatedNV);
  dsnv.luuLocalStorage();
  dsnv.renderTable();
  showAlert("alert-success", "Cập nhật nhân viên thành công!");
  $("#myModal").modal("hide");
};

const resetForm = () => {
  // Reset giá trị các input
  DOM.tknv.value = "";
  DOM.name.value = "";
  DOM.email.value = "";
  DOM.password.value = "";
  DOM.datepicker.value = "";
  DOM.luongCB.value = "";
  DOM.chucvu.value = "";
  DOM.gioLam.value = "";

  // Ẩn các thông báo lỗi
  DOM.tbTKNV.innerHTML = "";
  DOM.tbTen.innerHTML = "";
  DOM.tbEmail.innerHTML = "";
  DOM.tbMatKhau.innerHTML = "";
  DOM.tbNgay.innerHTML = "";
  DOM.tbLuongCB.innerHTML = "";
  DOM.tbChucVu.innerHTML = "";
  DOM.tbGiolam.innerHTML = "";
};

const showUpdateForm = (taiKhoan) => {
  const nv = dsnv.timNVTheoTaiKhoan(taiKhoan);
  if (!nv) return;
  nv.tinhTongLuong();
  nv.xepLoaiNhanVien();

  $("#myModal").modal("show");
  DOM.formTitle.innerText = "Cập nhật nhân viên";
  DOM.btnThemNV.style.display = "none";
  DOM.btnCapNhat.style.display = "block";
  resetForm();

  // Điền dữ liệu nhân viên vào form
  DOM.tknv.value = nv.taiKhoan;
  DOM.tknv.disabled = true;
  DOM.name.value = nv.hoTen;
  DOM.email.value = nv.email;
  DOM.password.value = nv.matKhau;
  DOM.datepicker.value = nv.ngayLam;
  DOM.luongCB.value = nv.luongCoBan;
  DOM.chucvu.value = nv.chucVu;
  DOM.gioLam.value = nv.gioLam;
};

const showAlert = (typeAlert, message) => {
  const alertBox = document.createElement("div");
  alertBox.className = `alert ${typeAlert} alert-dismissible fade show`;
  alertBox.setAttribute("role", "alert");
  alertBox.innerHTML = `
    ${message}
    <button type="button" class="close" data-dismiss="alert" aria-label="Close">
      <span aria-hidden="true">&times;</span>
    </button>
  `;
  const alertContainer = document.getElementById("alertContainer");
  if (!alertContainer) return;
  alertContainer.appendChild(alertBox);
  setTimeout(() => alertBox.remove(), 2000);
};

// filter nhân viên theo loại
DOM.searchName.onkeydown = (event) => {
  if (event.key === "Enter") {
    const searchValue = DOM.searchName.value.trim();
    if (searchValue === "") {
      dsnv.renderTable();
      return;
    }

    const filteredNV = dsnv.timNVTheoLoai(searchValue);
    dsnv.renderTable(filteredNV);
  }
};

DOM.btnTimNV.onclick = () => {
  const searchValue = DOM.searchName.value.trim();
  if (searchValue === "") {
    dsnv.renderTable();
    return;
  }
  const filteredNV = dsnv.timNVTheoLoai(searchValue);
  dsnv.renderTable(filteredNV);
};
