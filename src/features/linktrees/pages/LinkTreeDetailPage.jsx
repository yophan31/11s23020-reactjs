import { useSelector, useDispatch } from "react-redux";
import "../resources/custom.css";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  asyncSetIsLinkTreeDelete,
  asyncSetLinkTree,
  setIsLinkTreeActionCreator,
} from "../states/action";
import { formatDate, showConfirmDialog } from "../../../helpers/toolsHelper";
import EditLinkTreeModal from "../modals/EditLinkTreeModal"; // ✅ Modal Edit

function LinkTreeDetailPage() {
  const { linkTreeId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showEditModal, setShowEditModal] = useState(false);

  const profile = useSelector((state) => state.profile);
  const linkTree = useSelector((state) => state.linkTree);
  const isLinkTree = useSelector((state) => state.isLinkTree);

  useEffect(() => {
    if (linkTreeId) {
      dispatch(asyncSetLinkTree(linkTreeId));
    }
  }, [linkTreeId, dispatch]);

  useEffect(() => {
    if (isLinkTree) {
      dispatch(setIsLinkTreeActionCreator(false));
      if (!linkTree) {
        navigate("/linktrees");
      }
    }
  }, [isLinkTree, linkTree, navigate, dispatch]);

  function handleDeleteLinkTree(id) {
    const confirmDelete = showConfirmDialog(
      "Apakah Anda yakin ingin menghapus Link Tree ini?"
    );
    confirmDelete.then((result) => {
      if (result.isConfirmed) {
        dispatch(asyncSetIsLinkTreeDelete(id)).then(() => {
          navigate("/linktrees");
        });
      }
    });
  }

  if (!profile || !linkTree) return null;

  const author = linkTree.author || {};
  const items = Array.isArray(linkTree.items) ? linkTree.items : [];

  return (
    <>
      <div className="main-content">
        <div className="container-fluid mt-4 mb-5">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1 text-primary">
                {linkTree.title}{" "}
                {linkTree.is_active ? (
                  <span className="badge bg-success">Aktif</span>
                ) : (
                  <span className="badge bg-secondary">Nonaktif</span>
                )}
              </h2>
              <small className="text-muted">
                Dibuat: {formatDate(linkTree.created_at)} · Diperbarui:{" "}
                {formatDate(linkTree.updated_at)}
              </small>
            </div>

            {/* Tombol Aksi */}
            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-info"
                onClick={() => setShowEditModal(true)}
              >
                <i className="bi bi-pencil"></i> Edit
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={() => handleDeleteLinkTree(linkTree.id)}
              >
                <i className="bi bi-trash"></i> Hapus
              </button>
            </div>
          </div>

          {/* Card Utama */}
          <div className="card border-0 shadow-lg rounded-4">
            <div className="card-body p-4">
              {/* Cover Section */}
              {linkTree.cover && (
                <div className="text-center mb-4">
                  <img
                    src={linkTree.cover}
                    alt="Cover Link Tree"
                    className="rounded shadow"
                    style={{
                      width: "100%",
                      maxHeight: "250px",
                      objectFit: "cover",
                      borderRadius: "12px",
                    }}
                  />
                </div>
              )}

              {/* Author Info */}
              {author && (
                <div className="d-flex align-items-center mb-3">
                  <img
                    src={
                      author.photo ||
                      "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                    }
                    alt="Author"
                    className="rounded-circle me-3 border"
                    width="50"
                    height="50"
                  />
                  <div>
                    <strong>{author.name || "Tanpa Nama"}</strong>
                    <div className="text-muted small">
                      Pembuat Link Tree
                    </div>
                  </div>
                </div>
              )}

              {/* Deskripsi */}
              <div className="mb-4">
                <h5 className="fw-semibold text-secondary">Deskripsi</h5>
                <p className="text-muted">
                  {linkTree.description ||
                    "Tidak ada deskripsi untuk link tree ini."}
                </p>
              </div>

              <hr />

              {/* Link Items */}
              <h5 className="fw-semibold mb-3 text-secondary">Daftar Link</h5>
              {items.length > 0 ? (
                <div className="d-flex flex-column gap-2">
                  {items
                    .sort((a, b) => (a.order || 0) - (b.order || 0))
                    .map((item) => (
                      <a
                        key={`item-${item.id}`}
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline-primary text-start w-100 shadow-sm"
                      >
                        <i className="bi bi-link-45deg me-2"></i>
                        {item.title}
                      </a>
                    ))}
                </div>
              ) : (
                <div className="text-muted">Belum ada link item.</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Edit */}
      <EditLinkTreeModal
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        linkTreeId={linkTree.id}
      />
    </>
  );
}

export default LinkTreeDetailPage;
