import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
// import { useDispatch } from 'react-redux'
import CommonForm from '../../components/common/form'
import { loginFormControl } from '../../config'
// import { loginUser } from '../../store/authSlice'

const AuthLogin = () => {

  const initialState = {
        email: '',
        password: ''
    }
    const [formData, setFormData] = useState(initialState)
    // const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSubmit = (event) => {
        event.preventDefault();
        // dispatch(loginUser(formData)).then((data) => {
        //     if(data?.payload?.success) {
        //         toast({
        //             title: data?.payload?.message;
        //         })
        //         navigate('/auth/shoping');
        //     }
        //     else {
        //         toast({
        //             title: data?.payload?.message;
        //         })
        //     }
        // });
    }

  return (
    <div className='mx-auto w-full max-w-md space-y-6'>
        <div className='text-center'>
            <h1 className='text-3xl font-bold tracking-tight text-forground'>Sign in to your account</h1>
            <p>Don't have an account</p>
            <Link to='/auth/register' className='font-medium ml-2 text-primary hover:underline'>Register</Link>
        </div>
        <CommonForm
            formControl={loginFormControl}
            buttonText={'Sign In'}
            formData={formData}
            setFormData={setFormData}
            onSubmit={onSubmit}
        />
    </div>
  )
}

export default AuthLogin