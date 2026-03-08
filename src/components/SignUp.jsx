import { Button, Paper, Typography } from "@mui/material";
import React, { useState } from "react";
import { TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
//abc@gmaail.com
let schema = yup.object().shape({
  name: yup
    .string()
    .required("Name is Required")
    .matches(/^[A-z][a-z]+ [A-z][a-z]+$/, "Enter the FullName"),
  Email: yup
    .string()
    .email()
    .required("Name is Required")
    .matches(/^[a-z0-9]+@[a-z]{3,5}.[a-z]{2,5}$/, "Enter the valid Email"),

  Age: yup
    .number()
    .positive()
    .required("Enter the age")
    .min(18, "Enter the age 18 to 30")
    .max(30, "Enter the age 18 to 30"),
  Password:yup.string().required("password is required"),
  Cpass:yup.string().required("confirm password is required").oneOf([yup.ref("Password"),null],"password must be match")

});

let rendercount = 0;
const SignUp = () => {
  let paperStyle = {
    width: 400,
    margin: "20px auto",
    padding: "20px",
  };
  rendercount++;
  let [input, setinput] = useState("");
  let {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  let handledata = (data) => {
    console.log(data);
  };
  return (
    <Paper
      elevation={20}
      style={paperStyle}
      component="form"
      onSubmit={handleSubmit(handledata)}
    >
      <Typography variant="h6">Create account-{rendercount}</Typography>
      <TextField
        label="Name"
        {...register("name")}
        error={!!errors.name}
        helperText={errors.name?.message}
      />
      <TextField
        label="Email"
        {...register("Email")}
        error={!!errors.email}
        helperText={errors.email?.message}
      />
      <TextField
        label="Age"
        {...register("Age")}
        error={!!errors.Age}
        helperText={errors.Age?.message}
      />
      <TextField
        label="Password"
        {...register("Password")}
        error={!!errors.Password}
        helperText={errors.Password?.message}
      />
      <TextField
        label="Confirm Password"
        {...register("Cpass")}
        error={!!errors.Cpass}
        helperText={errors.Cpass?.message}
      />
      <Button variant="contained" type="submit">
        SignUP
      </Button>
    </Paper>
  );
};

export default SignUp;
