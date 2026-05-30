import React from 'react'
import { IoShareSocialOutline } from 'react-icons/io5'
import { MdOutlineCall, MdOutlineMailOutline } from 'react-icons/md'
import { TbWorld } from 'react-icons/tb'

const Footer = () => {
    return (
        <div style={{ background: "#001B3E", padding:"40px 20px" }}>
            <div className="keep" style={{display:"flex", alignItems:"center", justifyContent:"space-around"}}>
                <div className="c1" style={{width:"282px", display:"flex", gap:"18px", flexDirection:"column"}}>
                    <h1 style={{ color: "white", fontSize: "24px", fontWeight: "900" }}>SKYIN</h1>
                    <p style={{ color: "#AAC7FF", fontSize: "16px", fontWeight: "400" }}>Excellence in aviation services,
                        management, and global logistics
                        since 2004.</p>
                  <div className="keep" style={{display:"flex", alignItems:"center", gap:"10px"}}>
                      <div className="keep" style={{ background: 'transparent', borderRadius: "4px", padding: "8px 10px", width: "48px", border:"1px solid #AAC7FF4D" }}>
                        <IoShareSocialOutline style={{ color: "#D2E4FF", textAlign: "center", fontSize: "26px" }} />
                    </div>
                     <div className="keep" style={{ background: 'transparent', borderRadius: "4px", padding: "8px 10px", width: "48px", border:"1px solid #AAC7FF4D" }}>
                        <TbWorld style={{ color: "#D2E4FF", textAlign: "center", fontSize: "26px" }} />
                    </div>
                  </div>
                    
                </div>
                <div className="c2" style={{display:"flex", gap:"16px", flexDirection:"column"}}>
                    <p style={{color:"white", fontSize:"14px", fontWeight:"600", marginBottom:"8px"}}>SOLUTIONS</p>
                    <p style={{color:"#AAC7FF", fontWeight:"500", fontSize:"12px"}}>Fleet Support</p>
                    <p style={{color:"#AAC7FF", fontWeight:"500", fontSize:"12px"}}>Global Network</p>
                    <p style={{color:"#AAC7FF", fontWeight:"500", fontSize:"12px"}}>Charter Systems</p>
                    <p style={{color:"#AAC7FF", fontWeight:"500", fontSize:"12px"}}>Logistics Hub</p>
                    

                </div>
                  <div className="c2" style={{display:"flex", gap:"16px", flexDirection:"column"}}>
                    <p style={{color:"white", fontSize:"14px", fontWeight:"600" ,marginBottom:"8px"}}>COMPLIANCE</p>
                    <p style={{color:"#AAC7FF", fontWeight:"500", fontSize:"12px"}}>Safety Standards</p>
                    <p style={{color:"#AAC7FF", fontWeight:"500", fontSize:"12px"}}>Privacy Policy</p>
                    <p style={{color:"#AAC7FF", fontWeight:"500", fontSize:"12px"}}>Terms of Service</p>
                    <p style={{color:"#AAC7FF", fontWeight:"500", fontSize:"12px"}}>Aviation Integrity</p>
                    

                </div>
                <div className="c4" style={{width:"282px", display:"flex", gap:"12px", flexDirection:"column"}}>
                    <p style={{color:"white", fontSize:"14px", fontWeight:"600" ,marginBottom:"8px"}}>GLOBAL SUPPORT</p>
                    <p style={{color:"#AAC7FF", }}><MdOutlineCall/> +1 (800) SKY-IN-AV</p>
                    <p style={{color:"#AAC7FF", }}><MdOutlineMailOutline/> ops@skyin-aviation.com</p>
                    <p style={{color:"#AAC7FF", fontWeight:"500", fontSize:"12px"}}>© 2024 SkyIn Aviation Group. All rights
reserved. Precision Engineering in Flight.</p>
                </div>
            </div>
        </div>
    )
}

export default Footer
