import {
  showErrorDialog,
  showSuccessDialog,
} from "../../../helpers/toolsHelper";
import linkTreeApi from "../api/linkTreeApi";

export const ActionType = {
  SET_LINK_TREES: "SET_LINK_TREES",
  SET_LINK_TREE: "SET_LINK_TREE",
  SET_IS_LINK_TREE: "SET_IS_LINK_TREE",
  SET_IS_LINK_TREE_ADD: "SET_IS_LINK_TREE_ADD",
  SET_IS_LINK_TREE_ADDED: "SET_IS_LINK_TREE_ADDED",
  SET_IS_LINK_TREE_CHANGE: "SET_IS_LINK_TREE_CHANGE",
  SET_IS_LINK_TREE_CHANGED: "SET_IS_LINK_TREE_CHANGED",
  SET_IS_LINK_TREE_CHANGE_COVER: "SET_IS_LINK_TREE_CHANGE_COVER",
  SET_IS_LINK_TREE_CHANGED_COVER: "SET_IS_LINK_TREE_CHANGED_COVER",
  SET_IS_LINK_TREE_DELETE: "SET_IS_LINK_TREE_DELETE",
  SET_IS_LINK_TREE_DELETED: "SET_IS_LINK_TREE_DELETED",
};

// SET ALL
export function setLinkTreesActionCreator(linkTrees) {
  return {
    type: ActionType.SET_LINK_TREES,
    payload: linkTrees,
  };
}

export function asyncSetLinkTrees(is_active = "") {
  return async (dispatch) => {
    try {
      const linkTrees = await linkTreeApi.getLinkTrees(is_active);
      dispatch(setLinkTreesActionCreator(linkTrees));
    } catch (error) {
      dispatch(setLinkTreesActionCreator([]));
    }
  };
}

// SET SINGLE
export function setLinkTreeActionCreator(linkTree) {
  return {
    type: ActionType.SET_LINK_TREE,
    payload: linkTree,
  };
}

export function setIsLinkTreeActionCreator(status) {
  return {
    type: ActionType.SET_IS_LINK_TREE,
    payload: status,
  };
}

export function asyncSetLinkTree(linkTreeId) {
  return async (dispatch) => {
    try {
      const response = await linkTreeApi.getLinkTreeById(linkTreeId);

      // pastikan data valid
      if (!response || Object.keys(response).length === 0) {
        throw new Error("Data List Tree tidak tersedia");
      }

      dispatch(setLinkTreeActionCreator(response));
    } catch (error) {
      showErrorDialog(error.message || "Gagal memuat data Link Tree");
      dispatch(setLinkTreeActionCreator(null));
    } finally {
      dispatch(setIsLinkTreeActionCreator(true));
    }
  };
}


// ADD LINK TREE (UPDATED)
// signature: title, description, type, coverFile
export function setIsLinkTreeAddActionCreator(status) {
  return {
    type: ActionType.SET_IS_LINK_TREE_ADD,
    payload: status,
  };
}

export function setIsLinkTreeAddedActionCreator(status) {
  return {
    type: ActionType.SET_IS_LINK_TREE_ADDED,
    payload: status,
  };
}

export function asyncSetIsLinkTreeAdd(title, description = "", type = "public", coverFile = null) {
  return async (dispatch) => {
    try {
      // 1) Create link tree (form-urlencoded)
      const result = await linkTreeApi.postLinkTree(title, type, description);
      // result => { message, data }
      const linkTreeId = result?.data?.link_tree_id || result?.data?.id || null;
      // Show success from backend message (if any)
      showSuccessDialog(result.message || "Berhasil menambahkan data");

      // 2) If coverFile provided, upload it to /:id/cover
      if (coverFile && linkTreeId) {
        try {
          const coverMsg = await linkTreeApi.postLinkTreeCover(linkTreeId, coverFile);
          // optionally show success for cover upload
          showSuccessDialog(coverMsg || "Cover berhasil diunggah");
        } catch (errCover) {
          // warn user but still treat creation as success
          showErrorDialog("Link Tree dibuat, tetapi upload cover gagal: " + errCover.message);
        }
      }

      dispatch(setIsLinkTreeAddedActionCreator(true));
    } catch (error) {
      showErrorDialog(error.message || "Gagal menambahkan Link Tree");
      dispatch(setIsLinkTreeAddedActionCreator(false));
    }
    dispatch(setIsLinkTreeAddActionCreator(true));
  };
}

// UPDATE
export function setIsLinkTreeChangeActionCreator(status) {
  return {
    type: ActionType.SET_IS_LINK_TREE_CHANGE,
    payload: status,
  };
}

export function setIsLinkTreeChangedActionCreator(status) {
  return {
    type: ActionType.SET_IS_LINK_TREE_CHANGED,
    payload: status,
  };
}

// ------------------ di file action.js ------------------
export function asyncSetIsLinkTreeChange(linkTreeId, title, type = "public", description = "") {
  return async (dispatch) => {
    try {
      // panggil API PUT yang memakai form-urlencoded
      const message = await linkTreeApi.putLinkTree(linkTreeId, title, type, description);

      showSuccessDialog(message || "Berhasil mengubah data");
      dispatch(setIsLinkTreeChangedActionCreator(true));

      // perbarui daftar / detail setelah perubahan
      dispatch(asyncSetLinkTrees());
      dispatch(asyncSetLinkTree(linkTreeId));
    } catch (error) {
      showErrorDialog(error.message || "Gagal mengubah Link Tree");
      dispatch(setIsLinkTreeChangedActionCreator(false));
    } finally {
      // baru ubah ini di bagian akhir, setelah semuanya selesai
      dispatch(setIsLinkTreeChangeActionCreator(true));
    }
  };
}



// CHANGE COVER (used elsewhere)
export function setIsLinkTreeChangeCoverActionCreator(status) {
  return {
    type: ActionType.SET_IS_LINK_TREE_CHANGE_COVER,
    payload: status,
  };
}

export function setIsLinkTreeChangedCoverActionCreator(status) {
  return {
    type: ActionType.SET_IS_LINK_TREE_CHANGED_COVER,
    payload: status,
  };
}

export function asyncSetIsLinkTreeChangeCover(linkTreeId, cover) {
  return async (dispatch) => {
    try {
      const message = await linkTreeApi.postLinkTreeCover(linkTreeId, cover);
      showSuccessDialog(message);
      dispatch(setIsLinkTreeChangedCoverActionCreator(true));
    } catch (error) {
      showErrorDialog(error.message);
    }
    dispatch(setIsLinkTreeChangeCoverActionCreator(true));
  };
}

// DELETE
export function setIsLinkTreeDeleteActionCreator(status) {
  return {
    type: ActionType.SET_IS_LINK_TREE_DELETE,
    payload: status,
  };
}

export function setIsLinkTreeDeletedActionCreator(status) {
  return {
    type: ActionType.SET_IS_LINK_TREE_DELETED,
    payload: status,
  };
}

export function asyncSetIsLinkTreeDelete(linkTreeId) {
  return async (dispatch) => {
    try {
      const message = await linkTreeApi.deleteLinkTree(linkTreeId);
      showSuccessDialog(message);
      dispatch(setIsLinkTreeDeletedActionCreator(true));
    } catch (error) {
      showErrorDialog(error.message);
    }
    dispatch(setIsLinkTreeDeleteActionCreator(true));
  };
}

export function asyncGetMyLinkTrees() {
  return async (dispatch) => {
    try {
      const myLinkTrees = await linkTreeApi.getMyLinkTrees();
      dispatch(setLinkTreesActionCreator(myLinkTrees)); // isi tabel dengan data hasil API
      console.log("✅ Berhasil memuat Link Tree milik sendiri:", myLinkTrees);
    } catch (error) {
      console.error("❌ Gagal memuat Link Tree milik sendiri:", error);
      showErrorDialog(error.message || "Gagal memuat Link Tree milik Anda");
      dispatch(setLinkTreesActionCreator([])); // kosongkan tabel kalau gagal
    }
  };
}



