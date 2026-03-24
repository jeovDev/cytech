import React, { useEffect } from "react";
// import CloseIcon from "@mui/icons-material/Close";
import { CircleX } from "lucide-react";
const Modal = ({
  isOpen,
  title,
  onClose,
  children,
  customStyle,
  backgroundCustomStyle,
}) => {
  return (
    <div
      className={`
        fixed inset-0 flex items-center justify-center
        transition-opacity duration-300 ease-out
        ${backgroundCustomStyle}
        ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
      `}
    >
      <div
        className={`
          relative bg-white overflow-hidden rounded-xl shadow-lg w-full
          transition-transform duration-100 ease-out
          ${customStyle}
          ${isOpen ? "scale-100" : "scale-90"}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-2 border-b  border-gray-200 text-center">
          <div className="text-md font-medium text-gray-800">{title}</div>

          <div
            className="absolute top-3 text-red-600 right-5 cursor-pointer  hover:text-black transition-colors"
            onClick={() => {
              onClose();
            }}
          >
            <CircleX size={14} />
          </div>
        </div>

        <div className="py-3 pt-4 px-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
