import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import * as yup from "yup";
import {
  useEditUserMutation,
  useGetSingleUSerQuery,
} from "../../store/user/userApi";
import { useEffect } from "react";
import { toast } from "react-toastify";
import Header from "../../components/ui/header/Header";

interface User {
  firstName: string;
  lastName: string;
  email: string;
  phoneNo: string;
  address: string;
  zipCode: string;
  gender: string;
}
const schema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().required("Email is required").email("Enter valid email"),
  phoneNo: yup
    .string()
    .required("phone no is required")
    .matches(/^[0-9]{10}$/, "Must be exactly 10 digits"),
  address: yup.string().required("Address is required"),
  zipCode: yup
    .string()
    .required("Zipcode is required")
    .matches(/^[0-9]{6}$/, "Must be 6 digits"),
  gender: yup.string().required("Select gender"),
});

const EditUser = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isLoading },
  } = useForm<User>({
    resolver: yupResolver(schema),
  });
  const { data: userData } = useGetSingleUSerQuery(String(id));
  const [editUser] = useEditUserMutation();

  useEffect(() => {
    if (userData) {
      setValue("firstName", userData.firstName);
      setValue("lastName", userData.lastName);
      setValue("email", userData.email);
      setValue("phoneNo", userData.phoneNo);
      setValue("address", userData.address);
      setValue("zipCode", userData.zipCode);
      setValue("gender", userData.gender);
    }
  }, [userData]);

  const onSubmit = async (data: User) => {
    try {
      const res = await editUser({
        id: id || "",
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phoneNo: data.phoneNo,
        address: data.address,
        zipCode: data.zipCode,
        gender: data.gender,
      }).unwrap();
      if (res) {
        toast.success("User Update Successfully");
        navigate("/");
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };
  return (
    <div className="md:mt-20 mt-30 bg-[#F9F9FC]">
      <Header />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className=" border border-gray-200 rounded-md p-4 shadow-lg"
      >
        <h1 className="font-bold md:text-[25px] text-[14px] ">Update User</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
          {/* first name */}
          <div className="flex flex-col items-start">
            <label className=" mb-1 font-medium md:text-[18px] text-[12px] ">First Name</label>
            <input
              type="text"
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Enter firstName"
              {...register("firstName", {
                required: "First name is required",
              })}
            />
            {errors.firstName && (
              <p className="text-sm text-red-600">{errors.firstName.message}</p>
            )}
          </div>

          {/* last name */}
          <div className="flex flex-col items-start">
            <label className=" mb-1 font-medium md:text-[18px] text-[12px]">Last Name</label>
            <input
              type="text"
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Enter lastName"
              {...register("lastName", { required: "last name is required" })}
            />
            {errors.lastName && (
              <p className="text-sm text-red-600">{errors.lastName.message}</p>
            )}
          </div>

          {/* email */}
          <div className="flex flex-col items-start">
            <label className=" mb-1 font-medium md:text-[18px] text-[12px]">Email</label>
            <input
              type="email"
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Enter email"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          {/* phoneNo */}
          <div className="flex flex-col items-start">
            <label className=" mb-1 font-medium md:text-[18px] text-[12px]">PhoneNo</label>
            <input
              type="text"
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Enter phoneNo"
              {...register("phoneNo")}
            />
            {errors.phoneNo && (
              <p className="text-sm text-red-600">{errors.phoneNo.message}</p>
            )}
          </div>

          {/* address */}
          <div className="flex flex-col items-start">
            <label className=" mb-1 font-medium md:text-[18px] text-[12px]">Address</label>
            <textarea
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Enter address"
              {...register("address")}
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          {/* zip code */}
          <div className="flex flex-col items-start">
            <label className=" mb-1 font-medium md:text-[18px] text-[12px]">ZipCode</label>
            <input
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Enter zipcode"
              {...register("zipCode")}
            />
            {errors.zipCode && (
              <p className="text-sm text-red-600">{errors.zipCode.message}</p>
            )}
          </div>

          {/* gender */}
          <div className="flex flex-col items-start">
            <label className=" mb-1 font-medium md:text-[18px] text-[12px]">Gender</label>
            <select
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              {...register("gender")}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && (
              <p className="text-sm text-red-600">{errors.gender.message}</p>
            )}
          </div>
        </div>
        <div className="mt-6 flex justify-center items-center">
          <button
            type="submit"
            disabled={isLoading}
            className="md:px-5 md:text-[15px] font-semibold text-[10px]  md:w-1/4 md:py-2 py-2 px-2 w-1/3 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {isLoading ? "Updating..." : "Update User"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditUser;
