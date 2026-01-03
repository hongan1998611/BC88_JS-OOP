class NhanVien {
  constructor(tk, ten, email, matKhau, ngayLam, luongCB, chucVu, gioLam) {
    this.taiKhoan = tk;
    this.hoTen = ten;
    this.email = email;
    this.matKhau = matKhau;
    this.ngayLam = ngayLam;
    this.luongCoBan = luongCB;
    this.chucVu = chucVu;
    this.gioLam = gioLam;
    this.tongLuong = 0;
    this.loaiNhanVien = "";
  }

  tinhTongLuong() {
    switch (this.chucVu) {
      case "Sếp":
        this.tongLuong = this.luongCoBan * 3;
        break;
      case "Trưởng phòng":
        this.tongLuong = this.luongCoBan * 2;
        break;
      case "Nhân viên":
        this.tongLuong = this.luongCoBan;
        break;
      default:
        this.tongLuong = 0;
    }
  }

  xepLoaiNhanVien() {
    if (this.gioLam >= 192) {
      this.loaiNhanVien = "Xuất sắc";
    } else if (this.gioLam >= 176) {
      this.loaiNhanVien = "Giỏi";
    } else if (this.gioLam >= 160) {
      this.loaiNhanVien = "Khá";
    } else {
      this.loaiNhanVien = "Trung bình";
    }
  }
}
