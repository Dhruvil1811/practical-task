import React, { useState } from "react";
import Pagination from "./Pagination";
import { Images } from "../../../assets";
import Modal from "../modal/Modal";

interface UserTableProps {
  users: any[];
  onDelete?: (id: string) => void;
  onEdit?: (id: string) => void;
  isLoading?: boolean;
}

const Table: React.FC<UserTableProps> = ({
  users,
  onDelete,
  onEdit,
  isLoading,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const rowsPerPage = 10;
  const totalPages = Math.ceil(users.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentData = users.slice(startIndex, startIndex + rowsPerPage);

  return (
    <div>
      {/* Scrollable Table */}
      <div className="border border-gray-200 rounded-md">
        <div className="overflow-x-auto">
          <table className=" w-full ">
            <thead>
              <tr className="bg-gray-300">
                <th className="md:text-[15px] text-[12px] border border-gray-200   px-4 py-3">
                  ID
                </th>
                <th className="md:text-[15px] text-[12px] border w-full border-gray-200 px-4 py-2">
                  First Name
                </th>
                <th className="md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                  Last Name
                </th>
                <th className="md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                  Email
                </th>
                <th className="md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                  PhoneNo
                </th>
                <th className="md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                  Address
                </th>
                <th className="md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                  ZipCode
                </th>
                <th className="md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                  Gender
                </th>
                <th className="md:text-[15px] w-full text-[12px] border border-gray-200 px-4 py-2">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={9} className="py-6 text-center">
                    <div className="flex justify-center items-center">
                      <div className="w-8 h-8 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
                      <span className="ml-3 text-gray-400 font-medium">
                        Loading...
                      </span>
                    </div>
                  </td>
                </tr>
              ) : currentData.length > 0 ? (
                currentData.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-100 cursor-pointer  border border-gray-200"
                  >
                    <td className=" md:text-[15px] text-[12px] px-4 py-3">
                      {user.id}
                    </td>
                    <td className=" border md:text-[15px] text-[12px] border-gray-200 px-4 py-2">
                      {user.firstName}
                    </td>
                    <td className=" md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                      {user.lastName}
                    </td>
                    <td className=" md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                      {user.email}
                    </td>
                    <td className=" md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                      {user.phoneNo}
                    </td>
                    <td className=" md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                      {user.address}
                    </td>
                    <td className=" md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                      {user.zipCode}
                    </td>
                    <td className=" md:text-[15px] text-[12px] border border-gray-200 px-4 py-2">
                      {user.gender}
                    </td>
                    <td className=" border border-gray-200 px-2  py-2 ">
                      <div className="flex flex-row gap-2 ">
                        <button
                          onClick={() => {
                            setSelectedUser(user);
                            setIsModalOpen(true);
                          }}
                          className="cursor-pointer"
                        >
                          <img
                            src={Images.view_icon}
                            alt="view icon"
                            className="w-7 h-7"
                          />
                        </button>
                        <button
                          onClick={() => onDelete?.(user.id)}
                          className="cursor-pointer"
                        >
                          <img
                            src={Images.delete_icon}
                            alt="delete icon"
                            className="w-7 h-7"
                          />
                        </button>
                        <button
                          onClick={() => onEdit?.(user.id)}
                          className="cursor-pointer"
                        >
                          <img
                            src={Images.edit_icon}
                            alt="edit icon"
                            className="w-7 h-7"
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="text-center py-4 text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={users.length}
            pageSize={rowsPerPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {/* Modal */}
      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {selectedUser && (
          <div>
            <h2 className="text-lg font-bold mb-4">User Details</h2>
            <p>
              <b>ID:</b> {selectedUser.id}
            </p>
            <p>
              <b>Name:</b> {selectedUser.firstName} {selectedUser.lastName}
            </p>
            <p>
              <b>Email:</b> {selectedUser.email}
            </p>
            <p>
              <b>PhoneNo:</b> {selectedUser.phoneNo}
            </p>
            <p>
              <b>Address:</b> {selectedUser.address}
            </p>
            <p>
              <b>ZipCode:</b> {selectedUser.zipcode}
            </p>
            <p>
              <b>Gender:</b> {selectedUser.gender}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Table;
