import React from 'react'
import pic1 from "../assets/justimg.png"
import bp1 from "../assets/boxp1.png"
import bp2 from "../assets/boxp2.png"
import { IoLocationOutline, IoRocketOutline } from 'react-icons/io5'
import { FaCircle } from 'react-icons/fa'
import justp from "../assets/picc.png"
import { GrTarget } from 'react-icons/gr'
import { MdOutlineMailOutline, MdOutlinePhone } from 'react-icons/md'
import { PiAirplaneTakeoffFill } from 'react-icons/pi'

const About = () => {
    return (
        <main>
            <section style={{ backgroundImage: `url(${pic1})`, backgroundSize: "cover", backgroundPosition: "center", height: "80vh" }}>
                <div className="container">
                    <div className="keep" style={{ paddingTop: "220px", width: "902px", display: "flex", gap: "8px", flexDirection: "column" }}>
                        <p style={{ color: "white", background: "#0D99FF1A", padding: "4px", borderRadius: "6px", width: "120px", fontSize: "12px", fontWeight: "600", border: "1px solid #0061A533" }}>•      OUR MISSION</p>
                        <h1 style={{ fontWeight: "700", fontSize: "48px", color: "black", gap: "10px", display: "flex", }}>
                            Aero-Technical
                            <span style={{ color: "#0061A5", }}>Precision</span>
                        </h1>
                        <p style={{ fontSize: "18px", fontWeight: "400", color: "#3F4753" }}>SkyIn is dedicated to redefining the standards of private aviation through
                            rigorous engineering excellence and unwavering commitment to safety.
                            We don't just fly; we architect every mission with mathematical certainty.</p>
                        <div className="keep" style={{ display: "flex", alignItems: "center", gap: "38px", width: "100%", marginTop: "20px" }}>
                            <div className="k">
                                <p style={{ color: "#0061A5", fontSize: "24px", fontWeight: "600" }}>99.9%</p>
                                <p style={{ fontSize: "12px", fontWeight: "500", color: "#3F4753" }}>DISPATCH RATE</p>
                            </div>
                            <div className="k">
                                <p style={{ color: "#0061A5", fontSize: "24px", fontWeight: "600" }}>150+</p>
                                <p style={{ fontSize: "12px", fontWeight: "500", color: "#3F4753" }}>GLOBAL PORTS</p>
                            </div>
                            <div className="k">
                                <p style={{ color: "#0061A5", fontSize: "24px", fontWeight: "600" }}>0</p>
                                <p style={{ fontSize: "12px", fontWeight: "500", color: "#3F4753" }}>SAFETY INCIDENTS</p>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
            <section style={{ padding: "80px 0", background: "#F1F5F9" }}>
                <div className="container">
                    <h2 style={{ fontSize: "32px", fontWeight: "600", textAlign: "center" }}>Our Flight Path</h2>
                    <p style={{ color: "#3F4753", fontWeight: "400", fontSize: "16px", textAlign: "center", marginTop: "10px" }}>A legacy built on precision since inception.</p>

                    <div className="keep" style={{ display: "flex", alignItems: "center", flexDirection: "column", marginTop: "40px" }}>
                        <div className="box" style={{ display: "flex", alignItems: "center", }}>
                            <div className="textside" style={{ width: "560px", display: "flex", alignItems: "end", flexDirection: "column", position: "relative" }}>
                                <p style={{ color: "#0061A5", fontWeight: "600", fontSize: "24px" }}>2010</p>
                                <p style={{ fontSize: "14px", fontWeight: "600" }}>The Blueprint</p>
                                <FaCircle style={{ position: "absolute", top: "50px", left: "30px" }} />
                                <p style={{ fontSize: "16px", fontWeight: "400", color: "#3F4753", textAlign: "right" }}>Founded by a group of aerospace engineers with a vision to
                                    automate flight safety protocols and technical maintenance.</p>
                            </div>
                            <img style={{ borderRadius: "6px" }} src={bp1} alt="" />
                        </div>


                        <div className="box" style={{ display: "flex", alignItems: "center", marginTop: "60px" }}>
                            <img style={{ borderRadius: "6px" }} src={bp2} alt="" />
                            <div className="textside" style={{ width: "550px", display: "flex", alignItems: "start", flexDirection: "column" }}>
                                <p style={{ color: "#0061A5", fontWeight: "600", fontSize: "24px" }}>2016</p>
                                <p style={{ fontSize: "14px", fontWeight: "600" }}>Fleet Expansion</p>
                                <p style={{ fontSize: "16px", fontWeight: "400", color: "#3F4753", textAlign: "left" }}>Launched the SkyIn Tech-Hub, a proprietary maintenance facility
                                    that integrates real-time telemetry into flight planning.</p>
                            </div>
                        </div>

                        <div className="box" style={{ display: "flex", alignItems: "center", marginTop: "80px" }}>
                            <div className="textside" style={{ width: "540px", display: "flex", alignItems: "end", flexDirection: "column" }}>
                                <p style={{ color: "#0061A5", fontWeight: "600", fontSize: "24px" }}>2024</p>
                                <p style={{ fontSize: "14px", fontWeight: "600" }}>Global Connectivity</p>
                                <p style={{ fontSize: "16px", fontWeight: "400", color: "#3F4753", textAlign: "right" }}>Establishing a global network of smart-lounges and maintenance
                                    outposts across 5 continents, serving over 1,000 corporate
                                    clients.</p>
                            </div>
                            <div className="keep" style={{ width: "600px", background: "white", borderRadius: "8px", padding: "10px" }}>
                                <p style={{ color: "#0061A5", fontSize: "14px", fontWeight: "600" }}><IoRocketOutline /> CURRENT MILESTONE</p>
                                <p style={{ fontSize: "16px", fontWeight: "400", color: "#3F4753", width: "498px" }}>Achieved carbon-neutral flight operations across 40% of our
                                    fleet through advanced turbine efficiency modules.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section style={{ background: "#EFF4FF", padding: "80px 0" }}>
                <div className="container">
                    <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div className="textside" style={{ width: "568px" }}>
                            <p style={{ fontWeight: "600", fontSize: "32px", marginBottom: "18px" }}>Global Network</p>
                            <p style={{ color: "#3F4753", fontSize: "16px", fontWeight: "400" }}>Our presence spans the world's most strategic business hubs. From
                                New York to Singapore, SkyIn operates with local expertise and global
                                technical standards, ensuring that "Aero-Technical Precision" is
                                maintained at every landing.</p>
                            <div className="keep" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "12px", marginTop: "26px" }}>
                                <div className="k" style={{ width: "272px", background: "white", borderRadius: "6px", padding: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
                                    <IoLocationOutline style={{ marginBottom: "14px", color: "#0061A5", fontSize: "20px" }} />
                                    <div className="keep">
                                        <p style={{ fontWeight: "600", fontSize: "14px" }}>Americas</p>
                                        <p style={{ color: "#3F4753", fontWeight: "500", fontSize: "12px" }}>12 Hubs | 45 Hangars</p>
                                    </div>
                                </div>

                                <div className="k" style={{ width: "272px", background: "white", borderRadius: "6px", padding: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
                                    <IoLocationOutline style={{ marginBottom: "14px", color: "#0061A5", fontSize: "20px" }} />
                                    <div className="keep">
                                        <p style={{ fontWeight: "600", fontSize: "14px" }}>Europe</p>
                                        <p style={{ color: "#3F4753", fontWeight: "500", fontSize: "12px" }}>8 Hubs | 30 Hangars</p>
                                    </div>
                                </div>

                                <div className="k" style={{ width: "272px", background: "white", borderRadius: "6px", padding: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
                                    <IoLocationOutline style={{ marginBottom: "14px", color: "#0061A5", fontSize: "20px" }} />
                                    <div className="keep">
                                        <p style={{ fontWeight: "600", fontSize: "14px" }}>Asia Pacific</p>
                                        <p style={{ color: "#3F4753", fontWeight: "500", fontSize: "12px" }}>10 Hubs | 25 Hangars</p>
                                    </div>
                                </div>

                                <div className="k" style={{ width: "272px", background: "white", borderRadius: "6px", padding: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
                                    <IoLocationOutline style={{ marginBottom: "14px", color: "#0061A5", fontSize: "20px" }} />
                                    <div className="keep">
                                        <p style={{ fontWeight: "600", fontSize: "14px" }}>Middle East</p>
                                        <p style={{ color: "#3F4753", fontWeight: "500", fontSize: "12px" }}>5 Hubs | 15 Hangars</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="box" style={{ backgroundImage: `url(${justp})`, backgroundSize: "cover", backgroundPosition: "center", width: "566px", height: "498px", borderRadius: "12px", paddingTop: "370px" }}>
                            <div className="keep" style={{ width: "502px", background: "white", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", borderRadius: "8px", padding: "10px" }}>
                                <div className="p">
                                    <p style={{ color: "#0061A5", fontWeight: "600", fontSize: "14px" }}>REAL-TIME TRAFFIC</p>
                                    <p style={{ fontSize: "24px", fontWeight: "600" }}>142 In-Flight</p>
                                </div>
                                <div className="keep" style={{ width: "48px", display: "flex", alignItems: "center", border: "1px solid #0061A533", padding: "14px", borderRadius: "8px" }}>
                                    <GrTarget style={{ color: "#0061A5", fontSize: "22px" }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
            <section style={{ padding: "80px 0" }}>
                <div className="container">
                    <div className="keep" style={{ display: "flex",  margin: "0 auto", background: "#001B3E" , borderRadius:"18px", width:"1200px",  padding:"24px", justifyContent:"space-between"}}>
                        <div className="textside" style={{width:"520px", display:"flex", flexDirection:"column", gap:"16px"}}>
                            <h6 style={{fontSize:"32px", fontWeight:"600", color:"white"}}>Ready for Departure?</h6>
                            <p style={{color:"#AAC7FF", fontWeight:"400", fontSize:"18px"}}>Our advisors are ready to discuss your aviation
                                requirements with technical depth and discretion.</p>

                                <div className="keep" style={{display:"flex", alignItems:"center", width:"100%", gap:"18px"}}>
                                    <div className="keep" style={{background:"#FFFFFF1A", width:"48px", display:"flex", alignItems:"center", padding:"12px 8px", borderRadius:"8px", flexDirection:"column"}}>
                                        <MdOutlinePhone style={{color:"#D2E4FF"}}/>
                                    </div>
                                    <div className="keep">
                                        <p style={{fontSize:"12px", fontWeight:"500", color:"#D2E4FF"}}>Technical Advisory</p>
                                        <p style={{fontSize:"24px", fontWeight:"600", color:"white"}}>+1 (800) SKY-PRECISION</p>
                                    </div>
                                </div>

                                  <div className="keep" style={{display:"flex", alignItems:"center", width:"100%", gap:"18px"}}>
                                    <div className="keep" style={{background:"#FFFFFF1A", width:"48px", display:"flex", alignItems:"center", padding:"12px 8px", borderRadius:"8px", flexDirection:"column"}}>
                                        <MdOutlineMailOutline style={{color:"#D2E4FF"}}/>
                                    </div>
                                    <div className="keep">
                                        <p style={{fontSize:"12px", fontWeight:"500", color:"#D2E4FF"}}>Inquiries</p>
                                        <p style={{fontSize:"24px", fontWeight:"600", color:"white"}}>ops@skyin.aero</p>
                                    </div>
                                </div>
                        </div>
                        <PiAirplaneTakeoffFill style={{fontSize:"284px", color:"#FFFFFF1A", }}/>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default About
