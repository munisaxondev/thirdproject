import React from 'react'
import sp from "../assets/planes.jpg"
import { CiGrid41, CiWifiOn } from 'react-icons/ci'
import picc from "../assets/Background (3).png"
import { PiSealCheck } from 'react-icons/pi'
import { MdAccessTime, MdOutlineBed, MdOutlinePeopleAlt, MdOutlineWifi } from 'react-icons/md'
import { GrAid } from 'react-icons/gr'
import sp1 from "../assets/img1.png"
import sp2 from "../assets/img2.png"
import { BsSuitcase } from 'react-icons/bs'

const Fleet = () => {
    return (
        <main>
            <section style={{ backgroundImage: `url(${sp})`, backgroundSize: "cover", backgroundPosition: "center", height: "120vh" }}>
                <div className="container">
                    <div className="keep" style={{ margin: "0 auto", width: "100%", alignItems: "center", display: "flex", flexDirection: "column", paddingTop: "178px" }}>
                        <h1 style={{ fontWeight: "700", fontSize: "48px", color: "white", gap: "10px", display: "flex", textAlign: "center" }}>
                            Precision Engineering in Flight
                        </h1>
                        <p style={{ fontSize: "18px", fontWeight: "400", color: "white", textAlign: "center" }}>Explore our curated selection of world-class aircraft, maintained to the <br />
                            highest safety standards in global aviation.</p>
                    </div>
                </div>
            </section>
            <section style={{ background: "#EFF4FF", padding:"40px 0" }}>
                <div className="container">
                    <h3 style={{ fontSize: "32px", fontWeight: "600", }}>The Fleet Portfolio</h3>
                    <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <p style={{ color: "#3F4753", fontSize: "16px", fontWeight: "400", width: "570px" }}>Mission-ready aircraft for every destination</p>
                        <div className="keep" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <div className="k" style={{ width: "40px", padding: "8px 10px", border: "1px solid #b8a1a1", borderRadius: "4px" }}>
                                <CiWifiOn style={{ textAlign: "center", fontSize: "18px" }} />
                            </div>
                            <div className="k" style={{ width: "40px", padding: "8px 10px", border: "1px solid #b8a1a1", borderRadius: "4px" }}>
                                <CiGrid41 style={{ textAlign: "center", fontSize: "18px" }} />
                            </div>
                        </div>
                    </div>
                    <p style={{ background: "#D2E4FF ", color: "#001C37", padding: "6px", borderRadius: "18px", fontSize: "14px", fontWeight: "600", width: "110px", textAlign: "center" }}>LIGHT JETS</p>
                    <div className="keep" style={{ display: "flex", alignItems: "center", marginBottom: "40px" , justifyContent:"space-around"}}>
                        <div className="fs" style={{ width: "790px", background: "white", marginTop: "24px", borderRadius: "6px" }}>
                            <img style={{ marginBottom: "14px", borderTopLeftRadius: "6px", borderTopRightRadius: "6px" }} src={picc} alt="" />
                            <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px" }}>
                                <p style={{ color: "#0061A5", fontSize: "24px", fontWeight: "600" }}>Embraer Phenom 300E</p>
                                <p style={{ background: "#DCE9FF", padding: "4px", width: "140px", textAlign: "center" }}>TAIL: N300SK</p>
                            </div>
                            <p style={{ color: "#3F4753", fontSize: "16px", fontWeight: "400", width: "570px", marginLeft: "14px" }}>Best-in-class performance for regional missions.</p>
                            <div className="keep" style={{ padding: "0 14px", display: "flex", alignItems: "center", justifyContent: "space-around", marginTop: "18px" }}>
                                <div className="k1" style={{ width: "200px", display: "flex", gap: "8px", flexDirection: "column" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>RANGE</p>
                                    <p style={{ fontSize: "24px", fontWeight: "600" }}>2,010 <span style={{ fontSize: "12px", fontWeight: "500" }}>nm</span></p>
                                </div>
                                <div className="k1" style={{ width: "200px", display: "flex", gap: "8px", flexDirection: "column" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>MAX SPEED</p>
                                    <p style={{ fontSize: "24px", fontWeight: "600" }}>464  <span style={{ fontSize: "12px", fontWeight: "500" }}>ktas</span></p>
                                </div>
                                <div className="k1" style={{ width: "200px", display: "flex", gap: "8px", flexDirection: "column" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>CAPACITY</p>
                                    <p style={{ fontSize: "24px", fontWeight: "600" }}>7  <span style={{ fontSize: "12px", fontWeight: "500" }}>Pax</span></p>
                                </div>
                            </div>
                        </div>

                        <div className="sside" style={{ width: "384px", background: "white", marginBottom: "288px", borderRadius: "6px", padding: "18px" }}>
                            <h4 style={{ fontSize: "24px", fontWeight: "600", marginBottom: "10px" }}>Citation CJ4</h4>
                            <p style={{ color: "#3F4753", fontSize: "16px", fontWeight: "400", marginBottom: "20px" }}>The ultimate light jet experience,
                                combining versatility with cabin luxury.</p>
                            <p style={{ display: "flex", alignItems: "center", fontSize: "16px", fontWeight: "400", gap: "10px", marginBottom: "8px" }}><PiSealCheck style={{ color: "#0061A5", fontSize: "20px" }} />Fresh Interior Refit 2023</p>
                            <p style={{ display: "flex", alignItems: "center", fontSize: "16px", fontWeight: "400", gap: "10px", marginBottom: "8px" }}><MdOutlineWifi style={{ color: "#0061A5", fontSize: "20px" }} />High-Speed Ka-Band WiFi</p>
                            <p style={{ display: "flex", alignItems: "center", fontSize: "16px", fontWeight: "400", gap: "10px", marginBottom: "8px" }}><GrAid style={{ color: "#0061A5", fontSize: "18px" }} />Avent Med-Evac Compatible</p>
                            <button style={{ color: "#0061A5", border: "2px solid #0061A5", borderRadius: "4px", background: "transparent", width: "300px", padding: "10px", display: "flex", flexDirection: "column", margin: "0 auto", marginTop: "20px" }}>View Cabin Blueprint</button>

                        </div>
                    </div>
                    <p style={{ background: "#D2E4FF ", color: "#001C37", padding: "6px", borderRadius: "18px", fontSize: "14px", fontWeight: "600", width: "210px", textAlign: "center" }}>MID-SIZE & HEAVY JETS</p>
                    <div className="keep" style={{ display: "flex", alignItems: "center", marginTop: "30px" , justifyContent:"space-around"}}>
                        <div className="keeper1" style={{ width: "586px", background: "white" }} >
                            <img style={{ borderTopLeftRadius: "6px", borderTopRightRadius: "6px", marginBottom: "24px" }} src={sp1} alt="" />
                            <p style={{ fontSize: "24px", fontWeight: "600", margin: "0 14px" }}>Gulfstream G650ER</p>
                            <div className="keep" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "0 14px" }}>
                                <p style={{ color: "#3F4753", fontSize: "12px", fontWeight: "500" }}><MdAccessTime />14h Flight Time</p>
                                <p style={{ color: "#3F4753", fontSize: "12px", fontWeight: "500" }}><MdOutlinePeopleAlt />Up to 16 Passengers</p>

                            </div>
                            <hr style={{ margin: "10px 16px" }} />
                            <div className="keep" style={{ display: "flex", alignItems: "center", gap: "60px", padding: "0 14px" }}>
                                <div className="k1" style={{ width: "200px", display: "flex", gap: "8px", flexDirection: "column" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>MAX RANGE</p>
                                    <p style={{ fontSize: "24px", fontWeight: "600", color: "#0061A5" }}>7,500   <span style={{ fontSize: "12px", fontWeight: "500", color: "#0061A5" }}>nm</span></p>
                                </div>
                                <div className="k1" style={{ width: "200px", display: "flex", gap: "8px", flexDirection: "column" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>MACH SPEED</p>
                                    <p style={{ fontSize: "24px", fontWeight: "600", color: "#0061A5" }}>0.925   <span style={{ fontSize: "12px", fontWeight: "500", color: "#0061A5" }}>M</span></p>
                                </div>
                            </div>
                        </div>
                        <div className="keeper1" style={{ width: "586px", background: "white" }} >
                            <img style={{ borderTopLeftRadius: "6px", borderTopRightRadius: "6px", marginBottom: "24px" }} src={sp2} alt="" />
                            <p style={{ fontSize: "24px", fontWeight: "600", margin: "0 14px" }}>Challenger 350</p>
                            <div className="keep" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "0 14px" }}>
                                <p style={{ color: "#3F4753", fontSize: "12px", fontWeight: "500" }}><BsSuitcase />106 cu ft Baggage</p>
                                <p style={{ color: "#3F4753", fontSize: "12px", fontWeight: "500" }}><MdOutlineBed />Full Berth Divan</p>

                            </div>
                            <hr style={{ margin: "10px 16px" }} />
                            <div className="keep" style={{ display: "flex", alignItems: "center", gap: "60px", padding: "0 14px" }}>
                                <div className="k1" style={{ width: "200px", display: "flex", gap: "8px", flexDirection: "column" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>TAKEOFF DIST</p>
                                    <p style={{ fontSize: "24px", fontWeight: "600", color: "#0061A5" }}>4,835<span style={{ fontSize: "12px", fontWeight: "500", color: "#0061A5" }}>ft</span></p>
                                </div>
                                <div className="k1" style={{ width: "200px", display: "flex", gap: "8px", flexDirection: "column" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>SERVICE CEILING</p>
                                    <p style={{ fontSize: "24px", fontWeight: "600", color: "#0061A5" }}>45,000  <span style={{ fontSize: "12px", fontWeight: "500", color: "#0061A5" }}>ft</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section style={{background:"#001B3E", padding:"30px 0"}}>
                <div className="container">
                    <div className="keep" style={{display:"flex", alignItems:"center", justifyContent:"space-around"}}>
                        <div className="k1" style={{display:"flex", alignItems:"center", flexDirection:"column", width:"220px"}}>
                            <h1 style={{color:"white", fontSize:"48px", fontWeight:"600"}}>42</h1>
                            <p style={{color:"#AAC7FF", fontWeight:"400", fontSize:"16px"}}>ACTIVE FLEET</p>
                        </div>
                        <div className="k1" style={{display:"flex", alignItems:"center", flexDirection:"column", width:"220px"}}>
                            <h1 style={{color:"white", fontSize:"48px", fontWeight:"600"}}>12k+</h1>
                            <p style={{color:"#AAC7FF", fontWeight:"400", fontSize:"16px"}}>ANNUAL MISSIONS</p>
                        </div>
                        <div className="k1" style={{display:"flex", alignItems:"center", flexDirection:"column", width:"220px"}}>
                            <h1 style={{color:"white", fontSize:"48px", fontWeight:"600"}}>99.8%</h1>
                            <p style={{color:"#AAC7FF", fontWeight:"400", fontSize:"16px"}}>SAFETY RATING</p>
                        </div>
                        <div className="k1" style={{display:"flex", alignItems:"center", flexDirection:"column", width:"220px"}}>
                            <h1 style={{color:"white", fontSize:"48px", fontWeight:"600"}}>6</h1>
                            <p style={{color:"#AAC7FF", fontWeight:"400", fontSize:"16px"}}>GLOBAL HUBS</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Fleet
