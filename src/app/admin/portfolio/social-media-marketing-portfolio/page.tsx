"use client"

import { IoMdAdd } from "react-icons/io";
import uploadImage from '../../../../../public/Uploadimage3.png'
import Axios, {AxiosError} from 'axios'
import { getApiUrl } from  '../../../../lib/api'
import { useState,useEffect } from "react";

import { MdDeleteOutline } from "react-icons/md";
import { PiNotePencil } from "react-icons/pi";
import Image from "next/image"

interface PortfolioData {
  _id:string
  socialmediaportfolioimage:string
  socialmediaportfoliocategory:string
  }


export default function SocialMediaMarketingPortfolioPage() {
   const [open,setOpen]=useState(false)
   const [socialmediaportfolioimage,setsocialmediaportfolioimage]=useState <string |null>(null)
   const [file,setFile]=useState<File | null>(null)
   const [socialmediaportfoliocategory,setsocialmediaportfoliocategory]=useState("")
    
   function getImage( e: React.ChangeEvent<HTMLInputElement>): void{
    let files=e.target.files?.[0]
    if(files){
      setFile(files)
      let imageUrl=URL.createObjectURL(files)
      setsocialmediaportfolioimage(imageUrl)
    }
  }

  async function sendSocialMediaPortfolioDatas(e: React.FormEvent<HTMLFormElement>
): Promise<void>  {
   e.preventDefault()
   if (!file) {
    alert("Please Select Image");
    return;
  }

    try{
      const formData=new FormData()

      formData.append("socialmediaportfolioimage",file)
      formData.append("socialmediaportfoliocategory",socialmediaportfoliocategory)


      let res=await Axios.post(`${getApiUrl()}/add/socialmediaportfolio`,formData)
      alert(res.data.message)
      setsocialmediaportfoliocategory("")
      setFile(null)
      setsocialmediaportfolioimage(null)
      gettingData()
    }
    catch(err){

  const error = err as AxiosError<{message:string}>

  alert(
    error.response?.data?.message ||
    error.message
  )
}
  }

  function clearDatas(){
      setsocialmediaportfoliocategory("")
      setsocialmediaportfolioimage(null)
  }

  //GETTING DATAS
  const [datas,setDatas]=useState<PortfolioData[]>([])

  async function gettingData() {
    try{
      const res=await Axios.get(`${getApiUrl()}/get/socialmediaportfolio`)
      setDatas(res.data.Data)
    }
    catch(err){
      const error = err as AxiosError<{message:string}>

  alert(
    error.response?.data?.message ||
    error.message
  )
    }
  }

  useEffect(()=>{
    gettingData()
  },[])

  const [updateSmImage,setupdateSmImage]=useState<string>("")
  const [updatesmFile,setupdatesmFile]=useState<File | null>(null)
  const [updatesmCategory,setupdatesmCategory]=useState("")
  const [updateModalOpen,setupdateModalOpen]=useState(false)
  const [updateId,setupdateId]=useState("")

   function findId(Id:string){
    const findbyId=datas.find((x,y)=>{
      return x._id===Id
    })
    if(findbyId){
      setupdatesmCategory(findbyId.socialmediaportfoliocategory)
      setupdateId(Id)
      setupdateSmImage(`${getApiUrl()}/smUploads/${findbyId.socialmediaportfolioimage}`)
    }
  }

  function updateImageFile( e: React.ChangeEvent<HTMLInputElement>): void{
    let files=e.target.files?.[0]
    if(files){
      setupdatesmFile(files)
      let imageUrl=URL.createObjectURL(files)
      setupdateSmImage(imageUrl)
    }
    }

    async function updateSmDatas(e: React.FormEvent<HTMLFormElement>
): Promise<void>  {
      e.preventDefault()
      try{
        const formData=new FormData()

      if (updatesmFile) {
      formData.append("socialmediaportfolioimage",updatesmFile)}

       formData.append("socialmediaportfoliocategory",updatesmCategory)

        const res=await Axios.put(`${getApiUrl()}/update/socialMediaPortfolio/${updateId}`,formData)
        alert(res.data.message)
        gettingData()
      }
      catch(err){
        const error = err as AxiosError<{message:string}>
        alert(
            error.response?.data?.message ||
            error.message
          )
      }
    }

    async function deletesm(Id:String) {
      try{
        let res=await Axios.delete(`${getApiUrl()}/delete/socialMediaPortfolio/${Id}`)
        alert(res.data.message)
        gettingData()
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
    <h1>Manage Socialmedia Portfolio Here</h1>
    <button onClick={()=>setOpen(true)} className="portfolioheadingbtn">Add New Portfolio <IoMdAdd /></button>

    {/* Modal */}
    {
      open && (
     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
    
    <div className="w-[560px] rounded-1xl border border-white/10 p-5" style={{background:"white",height:"80vh",overflowY:"auto",borderRadius:"8px"}}>
    
        {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <h1 style={{color:""}}>ADD PORTFOLIO HERE</h1>
      </div>
    
        {/* Body */}
      <form className="flex flex-col gap-5" onSubmit={(e)=>sendSocialMediaPortfolioDatas(e)}>
        <div className="inputgrandparent">
        <div className="inputparent">
        <label className="label">Category:</label>
        <select className="inputwebsiteport" onChange={(e)=>setsocialmediaportfoliocategory(e.target.value)} value={socialmediaportfoliocategory} required>
        <option hidden>Select Here</option>
        <option value="Education">Education</option>
        <option value="Healthcare">Healthcare</option>
        <option value="Food">Food</option>
        <option value="Beauty">Beauty</option>
        <option value="Gardening">Gardening</option>
        <option value="Realestate">Realestate</option>
        <option value="Clothing">Clothing</option>
        <option value="Logistics">Logistics</option>
        <option value="IT">IT</option>
        <option value="Ecommerce">Ecommerce</option>
        <option value="Bilingual">Bilingual</option>
        <option value="Branding">Branding</option>
        <option value="Product">Product</option>
        <option value="Salon">Salon</option>
        <option value="Warehouse">Warehouse</option>
        <option value="Others">Others</option>
        </select>
        </div>
        </div>
    
        <div>
        <label className="label">Choose Image:</label>
        <div>
        <label htmlFor="websiteportfolioFile">
        <Image src={
          socialmediaportfolioimage ?
          socialmediaportfolioimage :
          uploadImage
        } alt='websiteportfolioimage' unoptimized style={{borderRadius:"20px"}} width={0} height={0} className="inputimage"/>
        <input type="file" hidden id="websiteportfolioFile" onChange={(e)=>getImage(e)} required/>
        </label>
        </div>
        </div>
    
          
    
        {/* Buttons */}
        <div className="mt-3 flex justify-end gap-4">
        <input  className='portfolioheadingbtn' type="submit" value={"ADD"}/>
        <button className='portfolioheadingbtn' onClick={()=>clearDatas()} type='button'>CLEAR</button>
        <button className='portfolioheadingbtn'  onClick={()=>setOpen(false)}>CLOSE</button>
        
        </div>
    
        </form>
    
      </div>
    
   </div>
      )
    }
    </div>

    <section>
        <div>
        <table>
        <thead>
        <tr>
        <th>CATEGORY</th>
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
              <td>{x.socialmediaportfoliocategory}</td>
              <td><img src={`${getApiUrl()}/smUploads/${x.socialmediaportfolioimage}`} alt="socialmediamarketingportfolioimage" height={0} width={0} /></td>
              <td><button className="updatebtn" onClick={()=>{setupdateModalOpen(true);     findId(x._id)}}>UPDATE <PiNotePencil style={{fontSize:"18px"}} /></button></td>
              <td><button className="deletebtn" onClick={()=>deletesm(x._id)}>DELETE <MdDeleteOutline style={{fontSize:"18px"}}/></button></td>
              </tr>
            )
          })
        }
        </tbody>
        </table>
        </div>
    </section>

    {/* UPDATE MODAL */}
     {
      updateModalOpen && (
     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
    
    <div className="w-[560px] rounded-1xl border border-white/10 p-5" style={{background:"white",height:"80vh",overflowY:"auto",borderRadius:"8px"}}>
    
        {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <h1 style={{color:""}}>UPDATE PORTFOLIO HERE</h1>
      </div>
    
        {/* Body */}
      <form className="flex flex-col gap-5" onSubmit={(e)=>updateSmDatas(e)}>
        <div className="inputgrandparent">
        <div className="inputparent">
        <label className="label">Category:</label>
        <select className="inputwebsiteport" onChange={(e)=>setupdatesmCategory(e.target.value)} value={updatesmCategory} required>
        <option hidden>Select Here</option>
        <option value="Education">Education</option>
        <option value="Healthcare">Healthcare</option>
        <option value="Food">Food</option>
        <option value="Beauty">Beauty</option>
        <option value="Gardening">Gardening</option>
        <option value="Realestate">Realestate</option>
        <option value="Clothing">Clothing</option>
        <option value="Logistics">Logistics</option>
        <option value="IT">IT</option>
        <option value="Ecommerce">Ecommerce</option>
        <option value="Bilingual">Bilingual</option>
        <option value="Branding">Branding</option>
        <option value="Product">Product</option>
        <option value="Salon">Salon</option>
        <option value="Warehouse">Warehouse</option>
        <option value="Others">Others</option>
        </select>
        </div>
        </div>
    
        <div>
        <label className="label">Choose Image:</label>
        <div>
        <label htmlFor="websiteportfolioFile">
        <Image src={
         updateSmImage
        } alt='websiteportfolioimage' unoptimized style={{borderRadius:"20px"}} width={0} height={0} className="inputimage"/>
        <input type="file" hidden id="websiteportfolioFile" onChange={(e)=>updateImageFile(e)}/>
        </label>
        </div>
        </div>
    
          
    
        {/* Buttons */}
        <div className="mt-3 flex justify-end gap-4">
        <input  className='portfolioheadingbtn' type="submit" value={"ADD"}/>
        {/* <button className='portfolioheadingbtn' onClick={()=>clearDatas()} type='button'>CLEAR</button> */}
        <button className='portfolioheadingbtn'  onClick={()=>setupdateModalOpen(false)}>CLOSE</button>
        
        </div>
    
        </form>
    
      </div>
    
   </div>
      )
    }
    </>
 
  );
}
