import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { showErrorDialog } from "../../../helpers/toolsHelper";
import {
  asyncSetIsLinkTreeChange,
  asyncSetLinkTree,
  asyncSetLinkTrees,
  setIsLinkTreeChangeActionCreator,
  setIsLinkTreeChangedActionCreator,
} from "../states/action";

function EditLinkTreeModal({ show, onClose, linkTreeId, linkTree: propLinkTree }) {
  const dispatch = useDispatch();

  const isLinkTreeChange = useSelector((state) => state.isLinkTreeChange);
  const isLinkTreeChanged = useSelector((state) => state.isLinkTreeChanged);
  const linkTreeFromStore = useSelector((state) => state.linkTree);

  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("public");
  const [description, setDescription] = useState("");

  // If modal opened and no propLinkTree, fetch detail
  useEffect(() => {
    if (show && !propLinkTree && linkTreeId) {
      dispatch(asyncSetLinkTree(linkTreeId));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, linkTreeId]);

  // Sync form values from propLinkTree or store
  useEffect(() => {
    const source = propLinkTree || linkTreeFromStore;
    if (source) {
      setTitle(source.title || "");
      setDescription(source.description || "");
      setType(source.type || "public");
    }
  }, [propLinkTree, linkTreeFromStore]);

  // Listen for change completion
  useEffect(() => {
    if (isLinkTreeChange) {
      setLoading(false);
      dispatch(setIsLinkTreeChangeActionCreator(false));

      if (isLinkTreeChanged) {
        dispatch(setIsLinkTreeChangedActionCreator(false));
        // refresh list and detail
        dispatch(asyncSetLinkTrees());
        if (linkTreeId) dispatch(asyncSetLinkTree(linkTreeId));
        onClose();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLinkTreeChange]);

  useEffect(() => {
    if (show) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [show]);

  function handleSave() {
    if (!title || title.trim() === "") {
      showErrorDialog("Nama Link Tree tidak boleh kosong");
      return;
    }

    const id = linkTreeId || propLinkTree?.id || linkTreeFromStore?.id;
    if (!id) {
      showErrorDialog("ID Link Tree tidak ditemukan");
      return;
    }

    setLoading(true);
    dispatch(asyncSetIsLinkTreeChange(id, title.trim(), type, description || ""));
  }

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="modal-backdrop"
            onClick={() => {
              if (!loading) onClose();
            }}
            style={{ zIndex: 1040 }}
          />

          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="modal"
            tabIndex="-1"
            style={{ display: "block", zIndex: 1050 }}
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header bg-light">
                  <h5 className="modal-title">Edit Link Tree</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => {
                      if (!loading) onClose();
                    }}
                    aria-label="Close"
                  />
                </div>

                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Nama Link Tree</label>
                    <input
                      type="text"
                      className="form-control"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Tipe</label>
                    <select
                      className="form-select"
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      disabled={loading}
                    >
                      <option value="public">Public</option>
                      <option value="unlisted">Unlisted</option>
                      <option value="private">Private</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Deskripsi / Bio</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="modal-footer bg-light">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      if (!loading) onClose();
                    }}
                  >
                    Batal
                  </button>

                  {loading ? (
                    <button type="button" className="btn btn-primary" disabled>
                      <span className="spinner-border spinner-border-sm" /> &nbsp;Menyimpan...
                    </button>
                  ) : (
                    <button type="button" className="btn btn-primary" onClick={handleSave}>
                      <i className="bi bi-save"></i> Simpan Perubahan
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default EditLinkTreeModal;
