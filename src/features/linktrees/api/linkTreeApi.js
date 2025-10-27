import apiHelper from "../../../helpers/apiHelper";

const linkTreeApi = (() => {
  // fallback ke env variable atau global DELCOM_BASEURL jika ada
  const BASE_URL =
    (typeof DELCOM_BASEURL !== "undefined"
      ? DELCOM_BASEURL
      : import.meta.env.VITE_DELCOM_BASEURL || "") + "/link-trees";

  function _url(path = "") {
    return BASE_URL + path;
  }

  // CREATE (sudah ada)
  async function postLinkTree(title, type = "public", description = "") {
    const params = new URLSearchParams();
    params.append("title", title);
    params.append("type", type);
    params.append("description", description);

    const token = apiHelper.getAccessToken ? apiHelper.getAccessToken() : "";

    const response = await apiHelper.fetchData(_url(""), {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: params.toString(),
    });

    // aman parsing JSON
    const text = await response.text();
    const json = text ? JSON.parse(text) : {};
    const { success, message, data } = json;
    if (!success) throw new Error(message || "Gagal menambahkan Link Tree");
    return { message, data };
  }

  // UPDATE - PUT /link-trees/:id (application/x-www-form-urlencoded)
  async function putLinkTree(linkTreeId, title, type = "public", description = "") {
    if (!linkTreeId) throw new Error("linkTreeId diperlukan");

    const params = new URLSearchParams();
    if (title !== undefined) params.append("title", title);
    if (type !== undefined) params.append("type", type);
    if (description !== undefined) params.append("description", description);

    const token = apiHelper.getAccessToken ? apiHelper.getAccessToken() : "";

    const response = await apiHelper.fetchData(_url(`/${linkTreeId}`), {
      method: "PUT",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: params.toString(),
    });

    const text = await response.text();
    const json = text ? JSON.parse(text) : {};
    const { success, message } = json;
    if (!success) throw new Error(message || "Gagal mengubah Link Tree");
    return message;
  }

  // UPLOAD COVER (sudah ada)
  async function postLinkTreeCover(linkTreeId, coverFile) {
    const formData = new FormData();
    formData.append("cover", coverFile, coverFile.name);

    const token = apiHelper.getAccessToken ? apiHelper.getAccessToken() : "";

    const response = await apiHelper.fetchData(_url(`/${linkTreeId}/cover`), {
      method: "POST",
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });

    const text = await response.text();
    const json = text ? JSON.parse(text) : {};
    const { success, message } = json;
    if (!success) throw new Error(message || "Gagal upload cover");
    return message;
  }

  // GET ALL, GET BY ID, DELETE... (pastikan ada dan parsing aman)
  async function getLinkTrees(is_active = "") {
  const token = apiHelper.getAccessToken ? apiHelper.getAccessToken() : "";
  const targetUrl = is_active ? `/?is_active=${is_active}` : "/";

  const response = await apiHelper.fetchData(_url(targetUrl), {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const text = await response.text();
  if (!text) {
    console.warn("⚠️ Server tidak mengembalikan respon JSON untuk /link-trees");
    return [];
  }

  let json;
  try {
    json = JSON.parse(text);
  } catch {
    console.error("⚠️ Gagal parsing JSON untuk /link-trees:", text);
    return [];
  }

  const { success, data } = json;
  if (success === false) {
    throw new Error(json.message || "Gagal memuat daftar Link Tree");
  }

  // fallback data ke beberapa kemungkinan struktur backend
  return data?.link_trees || data?.linktrees || data || [];
}

  async function getLinkTreeById(linkTreeId) {
  if (!linkTreeId) throw new Error("ID Link Tree tidak ditemukan");

  const token = apiHelper.getAccessToken ? apiHelper.getAccessToken() : "";

  const response = await apiHelper.fetchData(_url(`/${linkTreeId}`), {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const text = await response.text();

  if (!text) {
    throw new Error("Server tidak mengembalikan data apa pun");
  }

  let json;
  try {
    json = JSON.parse(text);
  } catch (err) {
    throw new Error("Format respon dari server tidak valid");
  }

  const { success, data, message } = json;

  if (success === false) {
    throw new Error(message || "Gagal mengambil Link Tree");
  }

  // fallback beberapa struktur data dari backend
  const linkTreeData = data?.link_tree || data?.linktree || data || {};

  if (!linkTreeData.id) {
    throw new Error("Data List Tree tidak tersedia");
  }

  return linkTreeData;
}

  async function getMyLinkTrees() {
  const token = apiHelper.getAccessToken ? apiHelper.getAccessToken() : "";

  const response = await apiHelper.fetchData(_url("?is_me=1"), {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const text = await response.text();
  const json = text ? JSON.parse(text) : {};
  const { success, data, message } = json;

  if (!success) throw new Error(message || "Gagal mengambil data Link Tree Anda");

  return data?.link_trees || data?.linktrees || [];
}



  async function deleteLinkTree(linkTreeId) {
    const token = apiHelper.getAccessToken ? apiHelper.getAccessToken() : "";

    const response = await apiHelper.fetchData(_url(`/${linkTreeId}`), {
      method: "DELETE",
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    const text = await response.text();
    const json = text ? JSON.parse(text) : {};
    const { success, message } = json;
    if (!success) throw new Error(message || "Gagal menghapus Link Tree");
    return message;
  }

  return {
    postLinkTree,
    putLinkTree,
    postLinkTreeCover,
    getLinkTrees,
    getLinkTreeById,
    deleteLinkTree,
    getMyLinkTrees,
  };
})();

export default linkTreeApi;
