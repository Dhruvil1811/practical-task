import { Link, useNavigate } from "react-router-dom";
import {
  useDeleteUserMutation,
  useGetUserListQuery,
} from "../../store/user/userApi";
import { useState } from "react";
import Table from "../../components/ui/table/Table";
import useDebounce from "../../components/hooks/useDebounce";
import { toast } from "react-toastify";
import Header from "../../components/ui/header/Header";

const UserList = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState<string>("");

  const debounceSearchText = useDebounce(search, 500);
  const {
    data: users,
    refetch,
    isLoading,
  } = useGetUserListQuery(
    {
      search: debounceSearchText,
    },
    { refetchOnMountOrArgChange: true }
  );
  const [deletUser] = useDeleteUserMutation();

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await deletUser(id).unwrap();
      if (res) {
        toast.success("User deleted successfully");
        refetch();
      }
    } catch (error) {
      toast.error("Failed to delete user");
    }
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value.trim());
  };

  return (
    <div className="mt-30">
      <Header />
      <div
        className=" flex md:flex-row flex-col gap-4 md:gap-0 justify-between
      "
      >
        <input
          type="text"
          placeholder="Search user"
          value={search}
          onChange={handleOnChange}
          className="md:placeholder:text-lg placeholder:text-[10px]   md:w-2/6 w-2/3 mx-auto md:mx-0  rounded-md border border-gray-300 md:px-3 md:py-2 px-2 py-1"
        />
        <Link to="/add-user">
          <button className="md:text-[16px]  text-[10px] bg-blue-600 hover:bg-blue-700 cursor-pointer text-white px-3 py-2 rounded-lg">
            Add User
          </button>
        </Link>
      </div>

      <div className="mt-10">
        <h2 className="md:text-xl text-[10px] font-bold mb-4">User List</h2>

        {isLoading ? (
          <div className="fixed inset-0 flex items-center gap-3 justify-center bg-opacity-40 z-50">
            <div className="w-8 h-8 border-4 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[20px] text-bold text-gray-500">Loading</p>
          </div>
        ) : users && users.length > 0 ? (
          <Table
            users={users}
            onDelete={handleDelete}
            onEdit={(id: string) => navigate(`/user/${id}`)}
          />
        ) : (
          <p>No users found</p>
        )}
      </div>
    </div>
  );
};

export default UserList;
