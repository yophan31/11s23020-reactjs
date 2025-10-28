import apiHelper from "../../../helpers/apiHelper";

const authApi = (() => {
  // Ambil base URL dari variabel global atau .env
  const BASE_URL =
    (typeof DELCOM_BASEURL !== "undefined"
      ? DELCOM_BASEURL
      : import.meta.env.VITE_DELCOM_BASEURL || "") + "/auth";

  // Helper untuk membentuk URL endpoint
  function _url(path = "") {
    return BASE_URL + path;
  }

  // ==============================
  // REGISTER
  // ==============================
  async function postRegister(name, email, password) {
    const response = await apiHelper.fetchData(_url("/register"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    const text = await response.text();
    let json;

    try {
      json = text ? JSON.parse(text) : {};
    } catch (err) {
      throw new Error("Gagal membaca respon dari server (register)");
    }

    const { success, message } = json;
    if (!success) {
      throw new Error(message || "Registrasi gagal");
    }

    return message || "Registrasi berhasil";
  }

  // ==============================
  // LOGIN
  // ==============================
  async function postLogin(email, password) {
    const response = await apiHelper.fetchData(_url("/login"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const text = await response.text();
    let json;

    try {
      json = text ? JSON.parse(text) : {};
    } catch (err) {
      throw new Error("Gagal membaca respon dari server (login)");
    }

    const { success, message, data } = json;
    if (!success) {
      throw new Error(message || "Login gagal");
    }

    // data biasanya berisi token akses dan info user
    return data;
  }

  // Ekspor fungsi API
  return {
    postRegister,
    postLogin,
  };
})();

export default authApi;
