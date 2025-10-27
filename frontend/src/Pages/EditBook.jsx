import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import BackButton from '../Components/BackButton'
import Spinner from '../Components/Spinner'
import { useSnackbar } from 'notistack'
const EditBook = () => {
  const [title , setTitle] = useState('')
  const [author , setAuthor] = useState('')
  const [publishedYear , setPublishedYear] = useState('')
  const [loading , setLoading] = useState(false)
  const navigation = useNavigate()
  const {id} = useParams()
  const {enqueueSnackbar} = useSnackbar()
  useEffect(()=>{
    setLoading(true)
    axios.get(`http://localhost:8000/books/${id}`)
    .then((res)=>{
      setAuthor(res.data.author)
      setPublishedYear(res.data.publishedYear)
      setTitle(res.data.title)
      setLoading(false)
      
    }).catch((error)=>{
      console.log(error);
      setLoading(false)
      alert('please try again')
     
    })
  },[])
  const editBook =()=>{
    const data={
      title,
      author,
      publishedYear
    }
    setLoading(true)
    axios
    .put(`http://localhost:8000/books/${id}`,data)
    .then(()=>{
      setLoading(false)
       enqueueSnackbar('book has been edited', {variant:'success'})
      navigation('/')
    })
    .catch((error)=>{
      setLoading(false)
      console.log(error);
     enqueueSnackbar('there was an error please try again', {variant:'error'})     
    })
  }
  return (
    <div className=' p-4'>
      <BackButton/>
      <h1 className='text-3xl my-4'>Edit Book</h1>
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
        <button className='p-2 bg-sky-300 m-8' onClick={editBook}>Save</button>
      </div>
    </div>
  )
}

export default EditBook