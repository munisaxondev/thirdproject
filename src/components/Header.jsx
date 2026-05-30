import React from 'react'
import { IoPersonCircleOutline } from 'react-icons/io5'
import { RiEarthFill } from 'react-icons/ri'
import { Link } from 'react-router-dom'


const Header = () => {
  return (
    <div >
      
        <div className="container">
            <div className="keep" style={{display:"flex", alignItems:"center", justifyContent:"space-between", width:"100%", padding:"16px 0 "}}>
                <Link to={"/"}>
                <h1 style={{color:"#0061A5", fontSize:"24px", fontWeight:"900"}}>SKYIN</h1>
                </Link>
                <ul style={{display:"flex", alignItems:"center", gap:"20px"}}>
                  <Link to={"/"}>
                    <li >
                        Home
                    </li>
                  </Link>
                   <Link to={"/fleet"}>
                     <li>
                        Fleet
                    </li>
                   </Link>
                     <Link to={"/services"}>
                     <li>
                        Services
                    </li>
                     </Link>
                    <Link to={"/about"}>
                     <li>
                        About
                    </li>
                    </Link>
                </ul>
                <div className="keeper" style={{display:"flex", alignItems:"center", gap:"14px"}}>
                    <RiEarthFill style={{color:"#3F4753", fontSize:"25px"}}/>
                    <IoPersonCircleOutline style={{color:"#3F4753", fontSize:"25px"}}/>
                    <button style={{background:"#0061A5", color:"white", border:"none", borderRadius:"8px", padding:"10px"}}>Inquire Now</button>
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default Header
