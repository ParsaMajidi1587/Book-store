import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BackButton from '../Components/BackButton'
import Spinner from '../Components/Spinner'
import { useSnackbar } from 'notistack'
const CreateBook = () => {
  const [title , setTitle] = useState('')
  const [author , setAuthor] = useState('')
  const [publishedYear , setPublishedYear] = useState('')
  const [loading , setLoading] = useState(false)
  const {enqueueSnackbar} = useSnackbar()
  const navigation = useNavigate()

  const savedBook =()=>{
    const data={
      title,
      author,
      publishedYear
    }
    setLoading(true)
    axios
    .post('http://localhost:8000/books',data)
    .then(()=>{
      setLoading(false)
      enqueueSnackbar('book has been created successfully ' , {variant:'success'})
      navigation('/')
    })
    .catch((error)=>{
      setLoading(false)
      console.log(error);
      alert('there was an error please try again')      
      enqueueSnackbar(error , {variant:'error'})
    })
  }
  return (
    <div className=' p-4'>
      <BackButton/>
      <h1 className='text-3xl my-4'>Create Book</h1>
      {loading ? <Spinner/> : ""}
      <div className='flex flex-col border border-sky-400 rounded-xl w-[600px] p-4 mx-auto'>
        <div className='my-4'>
          <label htmlFor="" className='text-gray-500 text-xl mr-4'>Title</label>
          <input 
          type="text"
          value={title}
          onChange={(e)=>{setTitle(e.target.value)}}
          className='border-2 border-gray-400 px-4 py-2 w-full'
           />
        </div>
        <div className='my-4'>
          <label htmlFor="" className='text-gray-500 text-xl mr-4'>Author</label>
          <input 
          type="text"
          value={author}
          onChange={(e)=>{setAuthor(e.target.value)}}
          className='border-2 border-gray-400 px-4 py-2 w-full'
           />
        </div>
        <div className='my-4'>
          <label htmlFor="" className='text-gray-500 text-xl mr-4'>PublishYear</label>
          <input 
          type="text"
          value={publishedYear}
          onChange={(e)=>{setPublishedYear(e.target.value)}}
          className='border-2 border-gray-400 px-4 py-2 w-full'
           />
        </div>
        <button className='p-2 bg-sky-300 m-8' onClick={savedBook}>Save</button>
      </div>
    </div>
  )
}

export default CreateBook