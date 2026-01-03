class Validation {
  constructor(dom) {
    this.dom = dom;
  }

  // Hiển thị/ẩn error message chung
  showError(errorElement, message) {
    errorElement.innerText = message;
    errorElement.style.display = "block";
  }

  hideError(errorElement) {
    errorElement.innerText = "";
    errorElement.style.display = "none";
  }

  // Kiểm tra rỗng
  kiemTraRong(value, errorElement, fieldName) {
    if (value.trim() === "") {
      this.showError(errorElement, `${fieldName} không được để trống`);
      return false;
    }
    this.hideError(errorElement);
    return true;
  }

  // Kiểm tra tài khoản (4-6 ký số)
  kiemTraTaiKhoan(value) {
    const errorElement = this.dom.tbTKNV;
    if (!this.kiemTraRong(value, errorElement, "Tài khoản")) {
      return false;
    }

    const pattern = /^[0-9]{4,6}$/;
    if (!pattern.test(value.trim())) {
      this.showError(errorElement, "Tài khoản phải có 4-6 ký số");
      return false;
    }

    this.hideError(errorElement);
    return true;
  }

  // Kiểm tra tên (chỉ chữ cái)
  kiemTraTen(value) {
    const errorElement = this.dom.tbTen;
    if (!this.kiemTraRong(value, errorElement, "Tên nhân viên")) {
      return false;
    }

    const pattern = /^[a-zA-ZÀ-ỹ\s]+$/;
    if (!pattern.test(value)) {
      this.showError(errorElement, "Tên nhân viên phải là chữ");
      return false;
    }

    this.hideError(errorElement);
    return true;
  }

  // Kiểm tra email
  kiemTraEmail(value) {
    const errorElement = this.dom.tbEmail;
    if (!this.kiemTraRong(value, errorElement, "Email")) {
      return false;
    }

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(value)) {
      this.showError(errorElement, "Email không đúng định dạng");
      return false;
    }

    this.hideError(errorElement);
    return true;
  }

  // Kiểm tra mật khẩu
  kiemTraMatKhau(value) {
    const errorElement = this.dom.tbMatKhau;
    if (!this.kiemTraRong(value, errorElement, "Mật khẩu")) {
      return false;
    }

    const pattern = /^(?=.*\d)(?=.*[A-Z])(?=.*[!@#$%^&*]).{6,10}$/;
    if (!pattern.test(value)) {
      this.showError(
        errorElement,
        "Mật khẩu 6-10 ký tự, có số, chữ hoa, ký tự đặc biệt"
      );
      return false;
    }

    this.hideError(errorElement);
    return true;
  }

  // Kiểm tra ngày làm
  kiemTraNgay(value) {
    const errorElement = this.dom.tbNgay;
    if (!this.kiemTraRong(value, errorElement, "Ngày làm")) {
      return false;
    }

    const pattern = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
    if (!pattern.test(value)) {
      this.showError(errorElement, "Ngày làm phải có định dạng mm/dd/yyyy");
      return false;
    }

    this.hideError(errorElement);
    return true;
  }

  // Kiểm tra lương cơ bản
  kiemTraLuong(value) {
    const errorElement = this.dom.tbLuongCB;
    if (!this.kiemTraRong(value, errorElement, "Lương cơ bản")) {
      return false;
    }

    const luong = Number(value);
    if (isNaN(luong) || luong < 1000000 || luong > 20000000) {
      this.showError(errorElement, "Lương cơ bản từ 1,000,000 - 20,000,000");
      return false;
    }

    this.hideError(errorElement);
    return true;
  }

  // Kiểm tra chức vụ
  kiemTraChucVu(value) {
    const errorElement = this.dom.tbChucVu;
    if (value === "Chọn chức vụ" || value.trim() === "" || !value) {
      this.showError(errorElement, "Vui lòng chọn chức vụ");
      return false;
    }

    this.hideError(errorElement);
    return true;
  }

  // Kiểm tra giờ làm
  kiemTraGioLam(value) {
    const errorElement = this.dom.tbGiolam;
    if (!this.kiemTraRong(value, errorElement, "Giờ làm")) {
      return false;
    }

    const gio = Number(value);
    if (isNaN(gio) || gio < 80 || gio > 200) {
      this.showError(errorElement, "Giờ làm từ 80 - 200 giờ");
      return false;
    }

    this.hideError(errorElement);
    return true;
  }

  // Validation toàn bộ form
  validateAll() {
    return {
      taiKhoan: this.kiemTraTaiKhoan(this.dom.tknv.value),
      ten: this.kiemTraTen(this.dom.name.value),
      email: this.kiemTraEmail(this.dom.email.value),
      matKhau: this.kiemTraMatKhau(this.dom.password.value),
      ngay: this.kiemTraNgay(this.dom.datepicker.value),
      luong: this.kiemTraLuong(this.dom.luongCB.value),
      chucVu: this.kiemTraChucVu(this.dom.chucvu.value),
      gioLam: this.kiemTraGioLam(this.dom.gioLam.value),
    };
  }

  // trạng thái validate của all fields
  isValidateAll(results) {
    for (let key in results) {
      if (!results[key]) {
        return false;
      }
    }
    return true;
  }

  // gắn sự kiện onblur cho từng field
  attachOnBlurEvents() {
    this.dom.tknv.onblur = () => this.kiemTraTaiKhoan(this.dom.tknv.value);
    this.dom.name.onblur = () => this.kiemTraTen(this.dom.name.value);
    this.dom.email.onblur = () => this.kiemTraEmail(this.dom.email.value);
    this.dom.password.onblur = () =>
      this.kiemTraMatKhau(this.dom.password.value);
    // this.dom.datepicker.onblur = () =>
    //   this.kiemTraNgay(this.dom.datepicker.value);
    this.dom.luongCB.onblur = () => this.kiemTraLuong(this.dom.luongCB.value);
    this.dom.chucvu.onblur = () => this.kiemTraChucVu(this.dom.chucvu.value);
    this.dom.gioLam.onblur = () => this.kiemTraGioLam(this.dom.gioLam.value);
  }
}
