import React, { useEffect, useState } from "react";
import useEcomStore from "../../store/ecom-store";
import { listContent, createContent, deleteContent } from "../../api/content";
import { toast } from "react-toastify";
import { Trash2, Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import UploadfileContent from "../../components/admin/UploadfileContent";
import { motion, AnimatePresence } from "framer-motion";

const Content = () => {
  const token = useEcomStore((state) => state.token);
  const navigate = useNavigate();
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    images: [],
  });

  useEffect(() => {
    fetchContents();
  }, [token]);

  const fetchContents = async () => {
    try {
      setLoading(true);
      const res = await listContent();
      setContents(res.data);
      setLoading(false);
    } catch (err) {
      console.log("Error fetching contents:", err);
      toast.error("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      setLoading(false);
    }
  };

  const handleUpload = async () => {
    try {
      if (!form.images || form.images.length === 0) {
        toast.warning("กรุณาเลือกรูปภาพ");
        return;
      }

      setUploading(true);
      const files = form.images.map((img) => img.url);
      const res = await createContent(token, files);
      toast.success("อัปโหลดรูปภาพสำเร็จ");
      setForm({ images: [] });
      fetchContents();
    } catch (err) {
      console.log("Error uploading:", err);
      toast.error(err.response?.data?.message || "อัปโหลดรูปภาพล้มเหลว");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("ต้องการลบรูปภาพนี้หรือไม่?")) {
      try {
        await deleteContent(token, id);
        toast.success("ลบรูปภาพสำเร็จ");
        fetchContents();
      } catch (err) {
        console.log("Error deleting:", err);
        toast.error("ลบรูปภาพล้มเหลว");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-[#133761] to-blue-600 p-4 rounded-2xl shadow-xl">
              <ImageIcon className="text-white" size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-[#133761] to-blue-600 bg-clip-text text-transparent">
                จัดการภาพ Content
              </h1>
              <p className="text-gray-600 mt-2">อัปโหลดและจัดการภาพสำหรับหน้าแรก</p>
            </div>
          </div>
        </motion.div>

        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-[#133761] to-blue-600 p-3 rounded-xl">
              <Upload className="text-white" size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">อัปโหลดรูปภาพใหม่</h2>
          </div>

          {/* Note Box */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-[#133761] p-6 mb-6 rounded-xl">
            <p className="text-sm text-[#133761] font-bold mb-3 flex items-center gap-2">
              <span className="text-xl">📌</span>
              ข้อมูลสำคัญ: ขนาดภาพที่แนะนำ
            </p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-[#133761] font-bold">•</span>
                <span>ขนาด: <strong>2560 x 1440 px</strong> (16:9 aspect ratio)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#133761] font-bold">•</span>
                <span>ระบบจะ resize ให้โดยอัตโนมัติ</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#133761] font-bold">•</span>
                <span>ภาพจะแสดงเต็มความกว้างในหน้า Home</span>
              </li>
            </ul>
          </div>

          {/* Upload Component */}
          <div className="mb-6">
            <UploadfileContent form={form} setForm={setForm} />
          </div>

          {/* Upload Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleUpload}
            disabled={uploading || form.images.length === 0}
            className="bg-gradient-to-r from-[#133761] to-blue-600 hover:from-[#0d2744] hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3"
          >
            {uploading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                กำลังอัปโหลด...
              </>
            ) : (
              <>
                <Upload size={20} />
                อัปโหลดรูปภาพ
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Content Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">รูปภาพ Content</h2>
            <span className="bg-gradient-to-r from-[#133761] to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold">
              {contents.length} รูป
            </span>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin text-[#133761]" size={48} />
            </div>
          ) : contents.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ImageIcon size={32} className="text-gray-400" />
              </div>
              <p className="text-gray-500 font-medium">ไม่มีรูปภาพ</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {contents.map((content, index) => (
                  <motion.div
                    key={content.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                    className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                  >
                    <div className="relative overflow-hidden" style={{ aspectRatio: "16 / 9" }}>
                      <img
                        src={content.secure_url}
                        alt={`Content ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-500 mb-3 flex items-center gap-2">
                        <span>📅</span>
                        {new Date(content.createdAt).toLocaleDateString("th-TH", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleDelete(content.id)}
                        className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white w-full py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md font-semibold"
                      >
                        <Trash2 size={18} />
                        ลบรูปภาพ
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Content;