import {type ChangeEvent, type FormEvent, useState} from 'react';

import {Avatar, Box, Button, Link, Stack, TextField, Typography} from "@mui/material";
import LockOutlineIcon from '@mui/icons-material/LockOutline';
import {Link as RouterLink, useNavigate} from "react-router-dom";


import {register} from "../usersThunk.ts";

import {selectRegisterError, selectRegisterLoading} from "../usersSlice.ts";
import FileInput from "../../../components/UI/FileInput/FileInput.tsx";
import {useAppDispatch, useAppSelector} from "../../../app/hooks.ts";
import type {RegisterMutation} from "../../../types";


const Register = () => {
  const dispatch = useAppDispatch();
  const error = useAppSelector(selectRegisterError);
  const loading = useAppSelector(selectRegisterLoading)
  const navigate = useNavigate();

  const [state, setState] = useState<RegisterMutation>({
    username: '',
    password: '',
    displayName:'',
    avatar: '',
  });

  const getFieldError = (fieldName: string) => {
    return error?.errors[fieldName]?.message;
  };


  const inputChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;

    setState(prevState => ({...prevState, [name]: value}));
  };
  const fileInputChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const {name, files} = e.target;
    if (files) {
      setState(prev => ({...prev, [name]: files[0]}));

    }
  };


  const submitFormHandler = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await dispatch(register(state)).unwrap();
      navigate('/');
    } catch(e) {

    }
  };

  return (
    <Box sx={{marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <Avatar sx={{m: 1, bgcolor: 'secondary.main'}}>
        <LockOutlineIcon/>
      </Avatar>
      <Typography component="h1" variant="h5">
        Sign up
      </Typography>
      <Box component="form" noValidate onSubmit={submitFormHandler} sx={{my: 3, maxWidth: '400px', width: '100%'}}>
        <Stack spacing={2}>
          <TextField
            required
            label="Username"
            name="username"
            value={state.username}
            onChange={inputChangeHandler}
            autoComplete="new-username"
            error={Boolean(getFieldError('username'))}
            helperText={getFieldError('username')}
          />
          <TextField
            type="password"
            required
            label="Password"
            name="password"
            value={state.password}
            onChange={inputChangeHandler}
            autoComplete="new-password"
            error={Boolean(getFieldError('password'))}
            helperText={getFieldError('password')}
          />

          <TextField
              type="displayName"
              required
              label="Display name"
              name="displayName"
              value={state.displayName}
              onChange={inputChangeHandler}
              autoComplete="new-displayName"
              error={Boolean(getFieldError('displayName'))}
              helperText={getFieldError('displayName')}
          />
          <FileInput name="avatar" label="Avatar" onChange={fileInputChangeHandler}/>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{mb: 2}}
            loading={loading}
          >
            Sign Up
          </Button>
        </Stack>
      </Box>
      <Link component={RouterLink} to='/login'>Already have an account? Sign in</Link>
    </Box>
  );
};

export default Register;