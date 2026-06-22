"use client"

import { useState,useEffect } from "react";
import { IoMdAdd } from "react-icons/io";
import Image from 'next/image'
import uploadImage from '../../../../../public/Uploadimage3.png'
import Axios, {AxiosError} from 'axios'
import { getApiUrl } from  '../../../../lib/api'

interface PortfolioData {
  _id:string
  name:string
  category:string
  fields:string
  image:string
}
import { MdDeleteOutline } from "react-icons/md";
import { PiNotePencil } from "react-icons/pi";
export default function WebsitePortfolioPage() {
  const [open,setOpen]=useState(false)
  const [image,setImage]=useState<string | null>(null)
  const [name,setName]=useState("")
  const [fields,setFields]=useState("")
  const [category,setCategory]=useState("")
  const [file,setFile]=useState<File | null>(null)

  //SENDING WEBSITE PORTFOLIO DATA

  function getImage( e: React.ChangeEvent<HTMLInputElement>
): void{
    let files=e.target.files?.[0]
    if(files){
      setFile(files)
      let imageUrl=URL.createObjectURL(files)
      setImage(imageUrl)
    
    }
    
  }

  // ADDING DATA
  async function sendWebsitePortfolioDatas(e: React.FormEvent<HTMLFormElement>
): Promise<void>  {
   e.preventDefault()
   if (!file) {
    alert("Please Select Image");
    return;
  }

    try{
      const formData=new FormData()

      formData.append("image",file)
      formData.append("name",name)
      formData.append("fields",fields)
      formData.append("category",category)


      let res=await Axios.post(`${getApiUrl()}/add/websiteportfolio`,formData)
      alert(res.data.message)
      setName("")
      setFields("")
      setCategory("")
      setFile(null)
      setImage(null)
      gettingDatas()
    }
    catch(err){

  const error = err as AxiosError<{message:string}>

  alert(
    error.response?.data?.message ||
    error.message
  )
}
  }
 
  //RESET DATAS
  function clearDatas(){
      setName("")
      setFields("")
      setCategory("")
      setFile(null)
      setImage(null)
  }

  //GETTING DATAS
   const [datas,setDatas]=useState<PortfolioData[]>([])
  async function gettingDatas() {
    try{
      let res=await Axios.get(`${getApiUrl()}/get/websiteportfolio`)
      setDatas(res.data.Data)
    }
    catch(err){
  const error = err as AxiosError<{message:string}>
  alert(
    error.response?.data?.message ||
    error.message
  )
  console.log(error.response?.data?.message ||
    error.message);
  }
  }

  useEffect(()=>{
    gettingDatas()
  },[])

  // UPDATING DATAS
  const [updateWebImage,setUpdateWebImage]=useState<string>("")
  const [updateWebName,setUpdateWebName]=useState("")
  const [updateFields,setUpdateFields]=useState("")
  const [updateFile,setUpdateFile]=useState<File | null>(null)
  const [updateCategory,setUpdateCategory]=useState("")
  const [updateModalOpen,setupdateModalOpen]=useState(false)
  const [updateId,setupdateId]=useState("")

  // FINDING MATCHING ID
  function findId(Id:string){
    const findbyId=datas.find((x,y)=>{
      return x._id===Id
    })
    if(findbyId){
      setUpdateWebName(findbyId.name)
      setUpdateFields(findbyId.fields)
      setUpdateCategory(findbyId.category)
      setupdateId(Id)
      setUpdateWebImage(`${getApiUrl()}/wbUploads/${findbyId.image}`)
    }
  }

   function updateImageFile( e: React.ChangeEvent<HTMLInputElement>): void{
    let files=e.target.files?.[0]
    if(files){
      setUpdateFile(files)
      let imageUrl=URL.createObjectURL(files)
      setUpdateWebImage(imageUrl)
    
    }
    
  }

  //UPDATING VALUES FUNCTION
  async function updateWebsitePortfolio(e: React.FormEvent<HTMLFormElement>
): Promise<void>  {
   e.preventDefault()
  try{
      const formData=new FormData()
      if(updateFile){
      formData.append("image", updateFile)
  }
      formData.append("name",updateWebName)
      formData.append("fields",updateFields)
      formData.append("category",updateCategory)


      const res=await Axios.put(`${getApiUrl()}/update/websiteportfolio/${updateId}`,formData)
      alert(res.data.message)
      // setUpdateWebName("")
      // setUpdateFields("")
      // setUpdateCategory("")
      // setUpdateFile(null)
      // updateWebImage(null)
      gettingDatas()
    }
    catch(err){

  const error = err as AxiosError<{message:string}>

  alert(
    error.response?.data?.message ||
    error.message
  )
}
  }
  
 // DELETING FUNCTION
 async function deleteWebsitePortFolio(Id:string) {
    try{
      let res=await Axios.delete(`${getApiUrl()}/delete/websiteportfolio/${Id}`)
      alert(res.data.message)
      gettingDatas()
    }
    catch(err){
       const error = err as AxiosError<{message:string}>

    alert(
    error.response?.data?.message ||
    error.message
  )
    }
 }
  

  return (
    <>
    <div className="portfolioheading">
    <h1>Manage Website Portfolio Here</h1>
    <button onClick={()=>setOpen(true)} className="portfolioheadingbtn">Add New Portfolio <IoMdAdd /></button>

    {/* Modal */}
  {open && (
    <>
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

  <div className="w-[560px] rounded-1xl border border-white/10 p-5" style={{background:"white",height:"80vh",overflowY:"auto",borderRadius:"8px"}}>

    {/* Header */}
    <div className="mb-8 flex items-center justify-between">
    <h1 style={{color:""}}>ADD PORTFOLIO HERE</h1>
    </div>

    {/* Body */}
    <form className="flex flex-col gap-5" onSubmit={(e)=>sendWebsitePortfolioDatas(e)}>

      
    <div className="inputgrandparent">
    <div className="inputparent">
    <label className="label">Name:</label>
    <input type="text" placeholder="Enter Name" className="inputwebsiteport" onChange={(e)=>setName(e.target.value)} value={name} required/>
    </div>
    <div className="inputparent">
    <label className="label">Field:</label>
    <input type="text" placeholder="Enter Field" className="inputwebsiteport" onChange={(e)=>setFields(e.target.value)} value={fields}/>
    </div>
    </div>


    <div className="inputgrandparent">
    <div className="inputparent">
    <label className="label">Category:</label>
    <select className="inputwebsiteport" onChange={(e)=>setCategory(e.target.value)} value={category} required>
    <option hidden>Select Here</option>
    <option value="Custom E-Commerce">Custom E-Commerce</option>
    <option value="Marketing & Learning">Marketing & Learning</option>
    </select>
    </div>
    </div>

    <div>
    <label className="label">Choose Image:</label>
    <div>
    <label htmlFor="websiteportfolioFile">
    <Image src={
      image ?
      image :
      uploadImage
    } alt='websiteportfolioimage' unoptimized style={{borderRadius:"20px"}} width={0} height={0} className="inputimage"/>
    <input type="file" hidden id="websiteportfolioFile" onChange={(e)=>getImage(e)} required/>
    </label>
    </div>
    </div>

      

    {/* Buttons */}
    <div className="mt-3 flex justify-end gap-4">
    <input  className='portfolioheadingbtn' type="submit" value={"ADD"}/>
    <button className='portfolioheadingbtn' onClick={()=>clearDatas()}>CLEAR</button>
    <button className='portfolioheadingbtn'  onClick={()=>setOpen(false)}>CLOSE</button>
    
    </div>

    </form>

  </div>

  </div>
    </>
)}

    </div>

    {/* PORTFOLIO DATAS */}
    <div>
    <table>
    <thead>
    <tr>
    <th>NAME</th>
    <th>CATEGORY</th>
    <th>FIELDS</th>
    <th>IMAGE</th>
    <th>UPDATE</th>
    <th>DELETE</th>
    </tr>
    </thead>
    <tbody>
    {
      datas?.map((x,y)=>{
        return(
          <tr key={x._id}>
          <td>{x.name}</td>
          <td>{x.category}</td>
          <td>{x.fields}</td>
          <td><img src={`${getApiUrl()}/wbUploads/${x.image}`} alt="webportfolioimage" height={0} width={0} /></td>
          <td><button className="updatebtn" onClick={()=>{findId(x._id);setupdateModalOpen(true)}}>UPDATE <PiNotePencil style={{fontSize:"18px"}} /></button></td>
          <td><button className="deletebtn" onClick={()=>deleteWebsitePortFolio(x._id)}>DELETE <MdDeleteOutline style={{fontSize:"18px"}}/></button></td>
          </tr>
        )
      })
    }
    </tbody>
    </table>
    </div>
    
    {/* UPDATE MODAL */}
    {
     updateModalOpen &&
      <>
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

  <div className="w-[560px] rounded-1xl border border-white/10 p-5" style={{background:"white",height:"80vh",overflowY:"auto",borderRadius:"8px"}}>

    {/* Header */}
    <div className="mb-8 flex items-center justify-between">
    <h1 style={{color:""}}>UPDATE PORTFOLIO HERE</h1>
    </div>

    {/* Body */}
    <form className="flex flex-col gap-5" onSubmit={(e)=>updateWebsitePortfolio(e)}>

      
    <div className="inputgrandparent">
    <div className="inputparent">
    <label className="label">Name:</label>
    <input type="text" placeholder="Enter Name" className="inputwebsiteport" onChange={(e)=>setUpdateWebName(e.target.value)} value={updateWebName} required/>
    </div>
    <div className="inputparent">
    <label className="label">Field:</label>
    <input type="text" placeholder="Enter Field" className="inputwebsiteport" onChange={(e)=>setUpdateFields(e.target.value)} value={updateFields}/>
    </div>
    </div>


    <div className="inputgrandparent">
    <div className="inputparent">
    <label className="label">Category:</label>
    <select className="inputwebsiteport" onChange={(e)=>setUpdateCategory(e.target.value)} value={updateCategory} required>
    <option hidden>Select Here</option>
    <option value="Custom E-Commerce">Custom E-Commerce</option>
    <option value="Marketing & Learning">Marketing & Learning</option>
    </select>
    </div>
    </div>

    <div>
    <label className="label">Choose Image:</label>
    <div>
    <label htmlFor="websiteportfolioFile">
    <Image src={
     updateWebImage
    } alt='websiteportfolioimage' unoptimized style={{borderRadius:"20px"}} width={0} height={0} className="inputimage"/>
    <input type="file" hidden id="websiteportfolioFile" onChange={(e)=>updateImageFile(e)} required/>
    </label>
    </div>
    </div>

      

    {/* Buttons */}
    <div className="mt-3 flex justify-end gap-4">
    <input  className='portfolioheadingbtn' type="submit" value={"ADD"}/>
    {/* <button className='portfolioheadingbtn' onClick={()=>updateClearDatas()}>CLEAR</button> */}
    <button className='portfolioheadingbtn'  onClick={()=>setupdateModalOpen(false)}>CLOSE</button>
    </div>

    </form>

  </div>

  </div>
   </>
    }
    

    </>
 
  );
}
