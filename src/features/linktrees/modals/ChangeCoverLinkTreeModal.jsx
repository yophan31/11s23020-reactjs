import { useState } from "react";
import { useDispatch } from "react-redux";
import { showErrorDialog, showSuccessDialog } from "../../../helpers/toolsHelper";
import { asyncSetLinkTree } from "../states/action";
import linkTreeApi from "../api/linkTreeApi";

function ChangeCoverLinkTreeModal({ show, onClose, linkTree }) {
  const dispatch = useDispatch();
  const [coverFile, setCoverFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 🚨 Kalau modal belum dibuka atau linkTree belum siap, hentikan render
  if (!show || !linkTree || !linkTree.id) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setCoverFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setPreviewUrl(ev.target.result);
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!coverFile) {
      showErrorDialog("Silakan pilih file cover terlebih dahulu!");
      return;
    }

    setIsSubmitting(true);
    try {
      const message = await linkTreeApi.postLinkTreeCover(linkTree.id, coverFile);
      showSuccessDialog(message || "Berhasil mengubah cover!");
      await dispatch(asyncSetLinkTree(linkTree.id));
      onClose();
    } catch (error) {
      showErrorDialog(error.message || "Gagal mengubah cover");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.6)" }}
      tabIndex="-1"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Ubah Cover Link Tree</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label htmlFor="cover" className="form-label">
                  Pilih Gambar Baru
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="cover"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>

              {previewUrl && (
                <div className="text-center">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="img-fluid rounded shadow-sm"
                    style={{ maxHeight: "220px" }}
                  />
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Batal
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Menyimpan..." : "Simpan Cover"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ChangeCoverLinkTreeModal;
