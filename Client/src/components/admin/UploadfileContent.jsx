import React, { useState } from "react";
import { toast } from "react-toastify";
import Resize from "react-image-file-resizer";
import { Loader2, Upload, X, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const UploadfileContent = ({ form, setForm }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleOnChange = (e) => {
    const files = e.target.files;
    if (files) {
      setIsLoading(true);
      let allFiles = form.images;
      let processedCount = 0;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        if (!file.type.startsWith("image/")) {
          toast.error(`ไฟล์ ${file.name} ไม่ใช่รูปภาพ`);
          processedCount++;
          if (processedCount === files.length) {
            setIsLoading(false);
          }
          continue;
        }

        Resize.imageFileResizer(
          file,
          2560,
          1440,
          "JPEG",
          90,
          0,
          (data) => {
            allFiles.push({
              url: data,
            });
            processedCount++;
            
            if (processedCount === files.length) {
              setForm({
                ...form,
                images: allFiles,
              });
              setIsLoading(false);
              toast.success(`ปรับขนาดรูปภาพเรียบร้อย ${processedCount} รูป`);
            }
          },
          "base64"
        );
      }
    }
  };

  const handleDelete = (index) => {
    const images = form.images;
    const filterImages = images.filter((item, i) => i !== index);

    setForm({
      ...form,
      images: filterImages,
    });
    toast.info("ลบรูปภาพออกจากคิวแล้ว");
  };

  return (
    <div className="space-y-4">
      {/* Upload Button */}
      <div className="relative">
        <input
          id="file-upload"
          onChange={handleOnChange}
          type="file"
          name="images"
          multiple
          accept="image/*"
          className="hidden"
        />
        <label
          htmlFor="file-upload"
          className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-gradient-to-r from-[#133761] to-blue-600 hover:from-[#0d2744] hover:to-blue-700 text-white rounded-xl cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
        >
          <Upload size={20} />
          <span>เลือกรูปภาพ</span>
        </label>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center gap-3 py-8">
          <Loader2 className="animate-spin text-[#133761]" size={32} />
          <span className="text-gray-600 font-medium">กำลังปรับขนาดรูปภาพ...</span>
        </div>
      )}

      {/* Image Preview Grid */}
      {form.images.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3">
            รูปภาพที่เลือก ({form.images.length})
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {form.images.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="relative group"
                >
                  <div className="relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow aspect-video bg-gray-100">
                    <img
                      className="w-full h-full object-cover"
                      src={item.url}
                      alt={`Upload ${index + 1}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    {/* Delete Button */}
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(index)}
                      className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition-colors z-10"
                    >
                      <X size={16} />
                    </motion.button>

                    {/* Image Number Badge */}
                    <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-gray-700">
                      #{index + 1}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Empty State */}
      {form.images.length === 0 && !isLoading && (
        <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
          <ImageIcon size={48} className="mx-auto text-gray-400 mb-3" />
          <p className="text-gray-500 font-medium">ยังไม่มีรูปภาพ</p>
          <p className="text-gray-400 text-sm mt-1">คลิกปุ่มด้านบนเพื่อเลือกรูปภาพ</p>
        </div>
      )}
    </div>
  );
};

export default UploadfileContent;