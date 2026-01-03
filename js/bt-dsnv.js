class Dsnv {
  constructor() {
    this.arrNV = [];
  }
  // Thêm nhân viên
  themNV(nv) {
    this.arrNV.push(nv);
  }

  // Xóa nhân viên theo tài khoản
  xoaNV(taiKhoan) {
    this.arrNV = this.arrNV.filter((nv) => nv.taiKhoan !== taiKhoan);
  }

  // Cập nhật nhân viên (có validation)
  capNhatNV(updatedNV) {
    this.arrNV = this.arrNV.map((nv) =>
      nv.taiKhoan === updatedNV.taiKhoan ? updatedNV : nv
    );
  }

  // Tìm nhân viên theo loại (xuất săc, giỏi, khá, trung bình)
  timNVTheoLoai(loai) {
    loai = loai.toLowerCase();
    return this.arrNV.filter((nv) => nv.loaiNhanVien.toLowerCase() === loai);
  }

  // Tìm nhân viên theo tài khoản
  timNVTheoTaiKhoan(taiKhoan) {
    return this.arrNV.find((nv) => nv.taiKhoan === taiKhoan);
  }

  // Load danh sách nhân viên từ localStorage
  loadFromLocalStorage() {
    const data = localStorage.getItem("DSNV");
    if (!data) return;

    const parsed = JSON.parse(data);
    this.arrNV = parsed.map((item) => {
      const nv = new NhanVien(
        item.taiKhoan,
        item.hoTen,
        item.email,
        item.matKhau,
        item.ngayLam,
        Number(item.luongCoBan),
        item.chucVu,
        Number(item.gioLam)
      );
      nv.tongLuong = item.tongLuong;
      nv.loaiNhanVien = item.loaiNhanVien;
      return nv;
    });
  }

  // Lưu danh sách nhân viên vào localStorage
  luuLocalStorage() {
    localStorage.setItem("DSNV", JSON.stringify(this.arrNV));
  }

  // Hiển thị danh sách nhân viên ra table
  renderTable(filteredNV = this.arrNV) {
    const tbody = document.getElementById("tableDanhSach");
    tbody.innerHTML = "";
    filteredNV.forEach((nv) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${nv.taiKhoan}</td>
        <td>${nv.hoTen}</td>
        <td>${nv.email}</td>
        <td>${nv.ngayLam}</td>
        <td>${nv.chucVu}</td>
        <td>${nv.tongLuong.toLocaleString()}</td>
        <td>${nv.loaiNhanVien}</td>
        <td>
          <button
            class="btn btn-danger btn-sm me-1"
            onclick="dsnv.xoaNV('${
              nv.taiKhoan
            }'); dsnv.luuLocalStorage(); dsnv.renderTable();">
            Xóa
          </button>
          <button
            class="btn btn-info btn-sm"
            onclick="showUpdateForm('${nv.taiKhoan}')">
            Sửa
          </button>
        </td>
            

      `;

      tbody.appendChild(tr);
    });
  }
}
