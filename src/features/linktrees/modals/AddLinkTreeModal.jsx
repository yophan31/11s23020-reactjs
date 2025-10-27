import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import useInput from "../../../hooks/useInput";
import { showErrorDialog } from "../../../helpers/toolsHelper";
import { useDispatch, useSelector } from "react-redux";
import {
  asyncSetIsLinkTreeAdd,
  asyncSetLinkTrees,
  setIsLinkTreeAddActionCreator,
  setIsLinkTreeAddedActionCreator,
} from "../states/action";

function AddLinkTreeModal({ show, onClose }) {
  const dispatch = useDispatch();

  const isLinkTreeAdd = useSelector((state) => state.isLinkTreeAdd);
  const isLinkTreeAdded = useSelector((state) => state.isLinkTreeAdded);

  const [loading, setLoading] = useState(false);
  const [title, changeTitle] = useInput("");
  const [description, changeDescription] = useInput("");
  const [type, setType] = useState("public"); // new field
  const [cover, setCover] = useState(null);

  useEffect(() => {
    if (isLinkTreeAdd) {
      setLoading(false);
      dispatch(setIsLinkTreeAddActionCreator(false));
      if (isLinkTreeAdded) {
        dispatch(setIsLinkTreeAddedActionCreator(false));
        dispatch(asyncSetLinkTrees());
        onClose();
      }
    }
  }, [isLinkTreeAdd, isLinkTreeAdded, dispatch, onClose]);

  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "auto";
  }, [show]);

  function handleSave() {
    if (!title) {
      showErrorDialog("Nama Link Tree tidak boleh kosong!");
      return;
    }
    if (!["public", "unlisted", "private"].includes(type)) {
      showErrorDialog("Tipe tidak valid");
      return;
    }
    setLoading(true);
    // note: order -> title, description, type, coverFile
    dispatch(asyncSetIsLinkTreeAdd(title, description, type, cover));
  }

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="modal-backdrop"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="modal"
            tabIndex="-1"
            style={{ display: "block" }}
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header bg-light">
                  <h1 className="modal-title fs-5">Tambah Link Tree</h1>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={onClose}
                    aria-label="Close"
                  />
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Nama</label>
                    <input type="text" onChange={changeTitle} className="form-control" />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Tipe</label>
                    <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
                      <option value="public">public</option>
                      <option value="unlisted">unlisted</option>
                      <option value="private">private</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Deskripsi / Bio (opsional)</label>
                    <textarea onChange={changeDescription} className="form-control" rows="3" />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Cover (opsional)</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setCover(e.target.files && e.target.files[0])}
                      className="form-control"
                    />
                  </div>
                </div>
                <div className="modal-footer bg-light">
                  <button type="button" className="btn btn-secondary" onClick={onClose}>
                    <i className="bi bi-x-circle"></i> Batal
                  </button>

                  {loading ? (
                    <button type="button" className="btn btn-primary" disabled>
                      <span className="spinner-border spinner-border-sm" /> &nbsp;Menyimpan...
                    </button>
                  ) : (
                    <button type="button" className="btn btn-primary" onClick={handleSave}>
                      <i className="bi bi-save"></i> Simpan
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

export default AddLinkTreeModal;
