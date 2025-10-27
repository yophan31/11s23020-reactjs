import { useSelector, useDispatch } from "react-redux";
import "../resources/custom.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import AddLinkTreeModal from "../modals/AddLinkTreeModal";
import EditLinkTreeModal from "../modals/EditLinkTreeModal";
import ChangeCoverLinkTreeModal from "../modals/ChangeCoverLinkTreeModal";
import DeleteLinkTreeModal from "../modals/DeleteLinkTreeModal"; // ✅ Tambahkan import ini

import {
  asyncSetIsLinkTreeDelete,
  asyncSetLinkTrees,
  asyncGetMyLinkTrees,
  setIsLinkTreeDeleteActionCreator,
} from "../states/action";
import { formatDate } from "../../../helpers/toolsHelper";

function LinkTreeListPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const profile = useSelector((state) => state.profile);
  const linkTrees = useSelector((state) => state.linkTrees || []);
  const isLinkTreeDeleted = useSelector((state) => state.isLinkTreeDeleted);

  const [filter, changeFilter] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showChangeCoverModal, setShowChangeCoverModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false); // ✅ state baru
  const [selectedLinkTreeId, setSelectedLinkTreeId] = useState(null);
  const [showMyLinkTrees, setShowMyLinkTrees] = useState(false);

  // Ambil data berdasarkan filter
  useEffect(() => {
    dispatch(asyncSetLinkTrees(filter));
  }, [filter, dispatch]);

  // Refresh setelah delete
  useEffect(() => {
    if (isLinkTreeDeleted) {
      dispatch(setIsLinkTreeDeleteActionCreator(false));
      dispatch(asyncSetLinkTrees());
    }
  }, [isLinkTreeDeleted, dispatch]);

  if (!profile) return null;

  // ✅ Ganti confirm dialog jadi buka modal
  function handleDeleteLinkTree(linkTreeId) {
    setSelectedLinkTreeId(linkTreeId);
    setShowDeleteModal(true);
  }

  return (
    <>
      <div className="main-content">
        <div className="container-fluid mt-3">
          <h2 className="fw-bold text-primary">Link Tree</h2>
          <hr />
          <div className="row mb-3">
            <div className="col-md-8">
              <div className="input-group">
                <span className="input-group-text">Filter</span>
                <select
                  className="form-select"
                  value={filter}
                  onChange={(e) => changeFilter(e.target.value)}
                >
                  <option value="">Semua</option>
                  <option value="1">Aktif</option>
                  <option value="0">Nonaktif</option>
                </select>
              </div>
            </div>
            <div className="col-md-4 text-end">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowAddModal(true)}
              >
                <i className="bi bi-plus"></i> Tambah Link Tree
              </button>
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h4 className="pt-1">Daftar Link Tree</h4>
              <button
                type="button"
                className={`btn ${
                  showMyLinkTrees ? "btn-success" : "btn-secondary"
                }`}
                onClick={() => {
                  if (showMyLinkTrees) {
                    dispatch(asyncSetLinkTrees());
                  } else {
                    dispatch(asyncGetMyLinkTrees());
                  }
                  setShowMyLinkTrees(!showMyLinkTrees);
                }}
              >
                <i className="bi bi-person-lines-fill"></i>{" "}
                {showMyLinkTrees ? "Tampilkan Semua" : "Link Tree Saya"}
              </button>
            </div>

            <div className="card-body p-0">
              <table className="table table-striped table-bordered align-middle">
                <thead className="table-light">
                  <tr>
                    <th className="text-center" style={{ width: "5%" }}>
                      ID
                    </th>
                    <th>Nama</th>
                    <th>Tanggal Dibuat</th>
                    <th>Tanggal Diubah</th>
                    <th>Status</th>
                    <th className="text-center" style={{ width: "25%" }}>
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(!linkTrees || linkTrees.length === 0) && (
                    <tr>
                      <td colSpan="6" className="text-center">
                        Belum ada data Link Tree.
                      </td>
                    </tr>
                  )}
                  {linkTrees.map((lt) => (
                    <tr key={`lt-${lt.id}`}>
                      <td className="text-center">{lt.id}</td>
                      <td>{lt.title}</td>
                      <td>{formatDate(lt.created_at)}</td>
                      <td>{formatDate(lt.updated_at)}</td>
                      <td>
                        <span
                          className={`badge bg-${
                            lt.is_active ? "success" : "secondary"
                          }`}
                        >
                          {lt.is_active ? "Aktif" : "Nonaktif"}
                        </span>
                      </td>
                      <td className="text-center">
                        <div className="d-flex justify-content-center gap-2 flex-wrap">
                          <button
                            type="button"
                            className="btn btn-info btn-sm"
                            onClick={() => navigate(`/linktrees/${lt.id}`)}
                          >
                            <i className="bi bi-eye"></i>
                          </button>
                          <button
                            type="button"
                            className="btn btn-warning btn-sm"
                            onClick={() => {
                              setSelectedLinkTreeId(lt.id);
                              setShowEditModal(true);
                            }}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => {
                              setSelectedLinkTreeId(lt.id);
                              setShowChangeCoverModal(true);
                            }}
                          >
                            <i className="bi bi-image"></i>
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteLinkTree(lt.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Tambah */}
      <AddLinkTreeModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
      />

      {/* Modal Edit */}
      <EditLinkTreeModal
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        linkTreeId={selectedLinkTreeId}
      />

      {/* Modal Ubah Cover */}
      <ChangeCoverLinkTreeModal
        show={showChangeCoverModal}
        onClose={() => setShowChangeCoverModal(false)}
        linkTreeId={selectedLinkTreeId}
      />

      {/* ✅ Modal Hapus */}
      <DeleteLinkTreeModal
        open={showDeleteModal}
        id={selectedLinkTreeId}
        onClose={() => setShowDeleteModal(false)}
        onDeleted={(id) => {
          dispatch(asyncSetIsLinkTreeDelete(id));
        }}
      />
    </>
  );
}

export default LinkTreeListPage;
