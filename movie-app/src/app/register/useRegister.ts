"use client";

import { useAuthStore } from "@/hooks/authHook";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "react-toastify";
import * as Yup from "yup";
export const UseRegister = () => {
  const router = useRouter();
const error = useAuthStore((state) => state.error);
const isRegistered = useAuthStore((state) => state.isRegistered);
const registerUser = useAuthStore((state) => state.registerUser);
const clearError = useAuthStore((state) => state.clearError);

 useEffect(() => {
  if (isRegistered) {
    toast.success("Registration Successful!");
    setTimeout(() => router.push("/Home"), 1500);
  } else if (error) {
    toast.error(error);
    clearError();
  }
}, [isRegistered, error, router]); 


  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      mobileNumber: "",
      gender: "",
      acceptanceMessage: false,
      enableReinitialize: true,
    },
    validationSchema: Yup.object({
      firstName: Yup.string().max(10, "Must be 10 characters or less").required("Required"),
      lastName: Yup.string().max(5, "Must be 5 characters").required("Required"),
      mobileNumber: Yup.string().matches(/^\d{10}$/, "Must be 10 digits number").required("Required"),
      email: Yup.string().email("Invalid email").required("Required"),
      password: Yup.string().min(8, "Min 8 characters").required("Required"),
      gender:Yup.string().required("Please select  an option"), 
      confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords must match").required("Required"),
      acceptanceMessage: Yup.boolean()
        .oneOf([true], "Please confirm first")
        .required("Required"),
    }),
   onSubmit: (values) => {
      registerUser({
        email: values.email,
        firstName: values.firstName,
        lastName: values.lastName,
        confirmPassword:values.confirmPassword,
        mobileNumber: values.mobileNumber,
        password: values.password,
        gender:values.gender,
        acceptanceMessage:values.acceptanceMessage
      });
    },
  });
  return {
    formik,
    router, 
  };
};
