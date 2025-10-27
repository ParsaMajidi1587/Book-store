import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useNavigation, useParams } from 'react-router-dom'
import BackButton from '../Components/BackButton'
import Spinner from '../Components/Spinner'
import { useSnackbar } from 'notistack'
const DeleteBook = () => {
  const [loading , setLoading] = useState(false)
  const navigate = useNavigate()
  const {id} = useParams()
  const {enqueueSnackbar} = useSnackbar()
 const handleDelete=()=>{
    setLoading(true)
    axios
    .delete(`http://localhost:8000/books/${id}`)
    .then(()=>{
      setLoading(false)
      navigate('/')
       enqueueSnackbar('book has been deleted' , {variant:'success'})
    }).catch((error)=>{
      console.log(error);
      alert('there was an error')
      setLoading(false)
       enqueueSnackbar('there was an error please try again', {variant:'error'})
    })
 }
 
  return (
    <div className='p-4'>
      <BackButton/>
      <h1 className='text-3xl my-4'>Delete Book</h1>
      {loading ? <Spinner/>:''}
      <div className='flex flex-col items-center border-2 border-sky-400 rounded-xl w-[600px] p-8 mx-auto'>
        <h1 className='text-2xl'>Are you sure you want to delete this book?</h1>
        <button onClick={handleDelete} className='p-4 bg-red-500 text-white m-8 w-full'>Yes Delete it</button>
      </div>
    </div>
  )
}

export default DeleteBook