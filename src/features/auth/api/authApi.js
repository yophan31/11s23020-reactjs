import apiHelper from "../../../helpers/apiHelper";

const authApi = (() => {
  // Ambil base URL dari .env (pastikan file .env punya: VITE_DELCOM_BASEURL=https://open-api.delcom.org/api/v1)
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

    const { success, message } = await response.json();
    if (!success) {
      throw new Error(message);
    }

    return message;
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

    const { success, message, data } = await response.json();

    if (!success) {
      throw new Error(message);
    }

    // data biasanya berisi token akses
    return data;
  }

  
  // Ekspor fungsi
  return {
    postRegister,
    postLogin,
  };
})();

export default authApi;
