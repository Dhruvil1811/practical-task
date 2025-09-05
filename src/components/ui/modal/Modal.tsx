import React from "react";
import { Images } from "../../../assets";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ open, onClose, children }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-md bg-opacity-40 flex items-center justify-center z-999  ">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-4 md:mx-0 mx-10 relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-black"
          onClick={onClose}
        >
          <img src={Images.close_icon} alt="" />
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
