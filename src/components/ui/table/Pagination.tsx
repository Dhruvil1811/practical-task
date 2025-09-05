import React from "react";
import { Images } from "../../../assets";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const startIndex = (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="flex md:flex-row flex-col justify-between items-center px-[20px] py-[20px] gap-2 mt-4">
      <div>
        <p className="md:text-sm text-[10px] text-gray-600">
          Showing <span className="font-medium">{startIndex}</span> -{" "}
          <span className="font-medium">{endIndex}</span> of{" "}
          <span className="font-medium">{totalItems}</span>
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="border rounded disabled:opacity-50"
        >
          <img
            src={Images.left_arrow}
            alt="Prev"
            className="md:px-2 md:py-2 px-1 py-1 "
          />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`md:px-3 md:py-1 px-2 py-1 border rounded md:text-[15px] text-[10px] ${
              currentPage === page ? "bg-blue-600 text-white" : ""
            }`}
          >
            {page}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="border rounded disabled:opacity-50"
        >
          <img
            src={Images.right_arrow}
            alt="Next"
            className="md:px-2 md:py-2  px-1 py-1 "
          />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
