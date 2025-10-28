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

// ======================================================
// GET ALL
// ======================================================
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
      showErrorDialog(error.message || "Gagal memuat data Link Tree");
      dispatch(setLinkTreesActionCreator([]));
    }
  };
}

// ======================================================
// GET SINGLE
// ======================================================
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
      if (!response || Object.keys(response).length === 0) {
        throw new Error("Data Link Tree tidak tersedia");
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

// ======================================================
// ADD LINK TREE
// ======================================================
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

export function asyncSetIsLinkTreeAdd(
  title,
  description = "",
  type = "public",
  coverFile = null
) {
  return async (dispatch) => {
    dispatch(setIsLinkTreeAddActionCreator(true));
    try {
      const result = await linkTreeApi.postLinkTree(title, type, description);
      const linkTreeId = result?.data?.link_tree_id || result?.data?.id || null;

      showSuccessDialog(result.message || "Berhasil menambahkan Link Tree");

      if (coverFile && linkTreeId) {
        try {
          const coverMsg = await linkTreeApi.postLinkTreeCover(
            linkTreeId,
            coverFile
          );
          showSuccessDialog(coverMsg || "Cover berhasil diunggah");
        } catch (errCover) {
          showErrorDialog(
            "Link Tree dibuat, tetapi upload cover gagal: " + errCover.message
          );
        }
      }

      dispatch(setIsLinkTreeAddedActionCreator(true));
      dispatch(asyncSetLinkTrees()); // refresh list
    } catch (error) {
      showErrorDialog(error.message || "Gagal menambahkan Link Tree");
      dispatch(setIsLinkTreeAddedActionCreator(false));
    }
  };
}

// ======================================================
// UPDATE LINK TREE
// ======================================================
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

export function asyncSetIsLinkTreeChange(
  linkTreeId,
  title,
  type = "public",
  description = ""
) {
  return async (dispatch) => {
    dispatch(setIsLinkTreeChangeActionCreator(true));
    try {
      const message = await linkTreeApi.putLinkTree(
        linkTreeId,
        title,
        type,
        description
      );
      showSuccessDialog(message || "Berhasil mengubah data");
      dispatch(setIsLinkTreeChangedActionCreator(true));

      // Refresh data setelah update
      await dispatch(asyncSetLinkTree(linkTreeId));
      await dispatch(asyncSetLinkTrees());
    } catch (error) {
      showErrorDialog(error.message || "Gagal mengubah Link Tree");
      dispatch(setIsLinkTreeChangedActionCreator(false));
    }
  };
}

// ======================================================
// CHANGE COVER
// ======================================================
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
    dispatch(setIsLinkTreeChangeCoverActionCreator(true));
    try {
      const message = await linkTreeApi.postLinkTreeCover(linkTreeId, cover);
      showSuccessDialog(message || "Cover berhasil diubah");
      dispatch(setIsLinkTreeChangedCoverActionCreator(true));
    } catch (error) {
      showErrorDialog(error.message || "Gagal mengubah cover");
      dispatch(setIsLinkTreeChangedCoverActionCreator(false));
    }
  };
}

// ======================================================
// DELETE LINK TREE
// ======================================================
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
    dispatch(setIsLinkTreeDeleteActionCreator(true));
    try {
      const message = await linkTreeApi.deleteLinkTree(linkTreeId);
      showSuccessDialog(message || "Berhasil menghapus Link Tree");
      dispatch(setIsLinkTreeDeletedActionCreator(true));
      dispatch(asyncSetLinkTrees());
    } catch (error) {
      showErrorDialog(error.message || "Gagal menghapus Link Tree");
      dispatch(setIsLinkTreeDeletedActionCreator(false));
    }
  };
}

// ======================================================
// GET MY LINK TREES
// ======================================================
export function asyncGetMyLinkTrees() {
  return async (dispatch) => {
    try {
      const myLinkTrees = await linkTreeApi.getMyLinkTrees();
      dispatch(setLinkTreesActionCreator(myLinkTrees));
      console.log("✅ Berhasil memuat Link Tree milik sendiri:", myLinkTrees);
    } catch (error) {
      console.error("❌ Gagal memuat Link Tree milik sendiri:", error);
      showErrorDialog(error.message || "Gagal memuat Link Tree milik Anda");
      dispatch(setLinkTreesActionCreator([]));
    }
  };
}
