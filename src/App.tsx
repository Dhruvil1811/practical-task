import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserList from "./page/user/UserList";
import AddUser from "./page/user/AddUser";
import EditUser from "./page/user/EditUser";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/add-user" element={<AddUser />} />
          <Route path={`/user/:id`} element={<EditUser />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        closeOnClick
        draggable
        toastClassName="w-full max-w-[90%] mx-auto rounded-md shadow text-white"
      />
    </>
  );
}

export default App;
