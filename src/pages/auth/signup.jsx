import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
// import { useDispatch } from 'react-redux'
import CommonForm from '../../components/common/form'
import { registerFormControl } from '../../config'
// import { registerUser } from '../../store/authSlice'

const AuthRegister = () => {

    const initialState = {
        userName: '',
        email: '',
        password: ''
    }
    const [formData, setFormData] = useState(initialState)
    // const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSubmit = (event) => {
        event.preventDefault();
        // dispatch(registerUser(formData)).then((data) => {
        //     if(data?.payload?.success) {
        //         toast({
        //             title: data?.payload?.message;
        //         })
        //         navigate('/auth/login');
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
            <h1 className='text-3xl font-bold tracking-tight text-forground'>Create new account</h1>
            <p>Already have an account</p>
            <Link to='/auth/login' className='font-medium ml-2 text-primary hover:underline'>Login</Link>
        </div>
        <CommonForm
            formControl={registerFormControl}
            buttonText={'Sign In'}
            formData={formData}
            setFormData={setFormData}
            onSubmit={onSubmit}
        />
    </div>
  )
}

export default AuthRegister