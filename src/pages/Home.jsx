import React from 'react'
import mainp from "../assets/images2.jpg"
import { MdFlightTakeoff, MdOutlineAirplaneTicket, MdOutlineArrowRightAlt } from 'react-icons/md'
import { AiOutlineSafety } from 'react-icons/ai'
import { TbSettings, TbWorld } from 'react-icons/tb'
import boxp from "../assets/boxpic.png"
import boxp2 from "../assets/boxpic2.png"
import boxp3 from "../assets/boxpic3.png"
import { SiMoleculer } from 'react-icons/si'

const Home = () => {
    return (
        <main>
            <section style={{
                backgroundImage: `url(${mainp})`, backgroundSize: "cover", backgroundPosition: "center", height: "200vh"
            }}>

                <div className="container">
                    <div className="keep" style={{ paddingTop: "300px", width: "902px", display: "flex", gap: "8px", flexDirection: "column" }}>
                        <p style={{ color: "#0061A5", background: "white", padding: "4px", borderRadius: "6px", width: "200px", fontSize: "12px", fontWeight: "600" }}>•   STANDARD OF EXCELLENCE</p>
                        <h1 style={{ fontWeight: "700", fontSize: "48px", color: "white", gap: "10px", display: "flex", }}>
                            Precision
                            <span style={{ color: "#0D99FF", }}>in Flight</span>
                        </h1>
                        <p style={{ fontSize: "18px", fontWeight: "400", color: "white" }}>Elevating global aviation through rigorous safety
                            standards, logistical mastery, and an uncompromising
                            commitment to engineering excellence.</p>
                        <div className="keep" style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                            <button style={{ background: "#0061A5", color: "white", border: "none", padding: "12px" }}>Inquire Now <MdOutlineArrowRightAlt /> </button>
                            <button style={{ background: "white", color: "#0061A5", border: "none", padding: "12px" }}>View Fleet </button>
                        </div>
                    </div>

                    <div className="keep2" style={{ width: "300px", background: "#f1f1f1", padding: "18px", borderRadius: "8px", display: "flex", gap: "18px", flexDirection: "column", alignItems: "center", marginTop: "200px" }}>
                        <p style={{ fontSize: "12px", fontWeight: "500", color: "#0061A5", display: "flex", gap: "10px" }}>LIVE TELEMETRY <span style={{ color: "#3F4753", fontWeight: "400px", fontSize: "12px" }}>FLIGHT: SKY-0922</span></p>
                        <div className="liner" style={{ width: "210px", background: "white", height: "4px" }}>
                            <div className="line" style={{ background: "#0061A5", width: "160px", height: "4px" }}></div>
                        </div>
                        <p style={{ fontSize: "12px", fontWeight: "500", color: "#0D1C2E" }}>ALTITUDE: 41,000 FTACH: 0.85</p>

                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <div className="keep" style={{ background: "#F8F9FF", padding: "100px 0 ", display: "flex", alignItems: "center", justifyContent: "space-around" }}>
                        <div className="box" style={{ width: "330px", display: "flex", flexDirection: "column", gap: "10px" }}>
                            <div className="keep" style={{ background: '#D2E4FF', borderRadius: "4px", padding: "8px 10px", width: "40px", }}>
                                <MdFlightTakeoff style={{ color: "#0061A5", textAlign: "center" }} />
                            </div>
                            <h2 style={{ color: "#0061A5" }}> 150+</h2>
                            <p style={{ color: "#3F4753", fontSize: "14px", fontWeight: "600" }}>FLEET ASSETS</p>
                            <p style={{ color: "#0061A5", fontWeight: "700" }}>━━━</p>
                            <p style={{ color: "#3F4753B2", fontSize: "16px", fontWeight: "400" }}>Our diverse fleet ensures operational
                                flexibility across all continents, from
                                light jets to heavy cargo haulers.</p>


                        </div>

                        <div className="box" style={{ width: "330px", display: "flex", flexDirection: "column", gap: "10px" }}>
                            <div className="keep" style={{ background: '#D2E4FF', borderRadius: "4px", padding: "8px 10px", width: "40px", }}>
                                <AiOutlineSafety style={{ color: "#0061A5", textAlign: "center" }} />
                            </div>
                            <h2 style={{ color: "#0061A5" }}> 99.9%</h2>
                            <p style={{ color: "#3F4753", fontSize: "14px", fontWeight: "600" }}>SAFETY RATING</p>
                            <p style={{ color: "#0061A5", fontWeight: "700" }}>━━━</p>
                            <p style={{ color: "#3F4753B2", fontSize: "16px", fontWeight: "400" }}>Certified by world-leading aviation
                                authorities with zero incidents in five consecutive years of operations.</p>


                        </div>

                        <div className="box" style={{ width: "300px", display: "flex", flexDirection: "column", gap: "10px" }}>
                            <div className="keep" style={{ background: '#D2E4FF', borderRadius: "4px", padding: "8px 10px", width: "40px", }}>
                                <TbWorld style={{ color: "#0061A5", textAlign: "center" }} />
                            </div>
                            <h2 style={{ color: "#0061A5" }}> Global</h2>
                            <p style={{ color: "#3F4753", fontSize: "14px", fontWeight: "600" }}>REACH</p>
                            <p style={{ color: "#0061A5", fontWeight: "700" }}>━━━</p>
                            <p style={{ color: "#3F4753B2", fontSize: "16px", fontWeight: "400" }}>Strategically positioned hubs in Dubai, London, New York, and Singapore provide 24/7 global coverage.</p>


                        </div>
                    </div>

                </div>
            </section>
            <section style={{ padding: "80px 0" }}>
                <div className="container">
                    <h3 style={{ fontSize: "32px", fontWeight: "600", marginBottom: "18px" }}>Mission Critical Services</h3>
                    <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <p style={{ color: "#3F4753", fontSize: "16px", fontWeight: "400", width: "570px" }}>We provide a comprehensive ecosystem of aviation solutions tailored
                            for governments, corporations, and ultra-high-net-worth individuals.</p>
                        <p style={{ color: "#0061A5", fontSize: "14px", fontWeight: "600" }}>Explore Full Services</p>
                    </div>
                    <div className="saver" style={{ display: "flex", alignItems: "center", justifyContent: "space-around", marginTop: "20px" }}>
                        <div className="box2" style={{ backgroundImage: `url(${boxp})`, width: "382px", height: "448px", borderRadius: "8px", padding: "10px" }}>
                            <div className="textside" style={{ display: "flex", gap: "12px", flexDirection: "column", paddingTop: "245px" }}>
                                <div className="keep" style={{ background: '#e8e8e8', borderRadius: "4px", padding: "8px 10px", width: "50px", }}>
                                    <MdOutlineAirplaneTicket style={{ color: "white", textAlign: "center", fontSize: "26px" }} />
                                </div>
                                <h4 style={{ fontSize: "24px", fontWeight: "600", color: "white" }}>Charters</h4>
                                <p style={{ color: "#3F4753B2", fontSize: "16px", fontWeight: "400" }}>Bespoke air travel solutions with a fleet
                                    ready for deployment in under two…</p>
                                <p style={{ color: "#9FCAFF", fontSize: "14px", fontWeight: "600" }}>Learn More</p>
                            </div>

                        </div>

                        <div className="box2" style={{ backgroundImage: `url(${boxp2})`, width: "382px", height: "448px", borderRadius: "8px", padding: "10px" }}>
                            <div className="textside" style={{ display: "flex", gap: "12px", flexDirection: "column", paddingTop: "245px" }}>
                                <div className="keep" style={{ background: '#e8e8e8', borderRadius: "4px", padding: "8px 10px", width: "50px", }}>
                                    <TbSettings style={{ color: "white", textAlign: "center", fontSize: "26px" }} />
                                </div>
                                <h4 style={{ fontSize: "24px", fontWeight: "600", color: "white" }}>Management</h4>
                                <p style={{ color: "#3F4753B2", fontSize: "16px", fontWeight: "400" }}>Full lifecycle asset management,
                                    maintenance scheduling, and crew…</p>
                                <p style={{ color: "#9FCAFF", fontSize: "14px", fontWeight: "600" }}>Learn More</p>
                            </div>

                        </div>

                        <div className="box2" style={{ backgroundImage: `url(${boxp3})`, width: "382px", height: "448px", borderRadius: "8px", padding: "10px" }}>
                            <div className="textside" style={{ display: "flex", gap: "12px", flexDirection: "column", paddingTop: "245px" }}>
                                <div className="keep" style={{ background: '#e8e8e8', borderRadius: "4px", padding: "8px 10px", width: "50px", }}>
                                    <SiMoleculer style={{ color: "white", textAlign: "center", fontSize: "26px" }} />
                                </div>
                                <h4 style={{ fontSize: "24px", fontWeight: "600", color: "white" }}>Logistics</h4>
                                <p style={{ color: "#3F4753B2", fontSize: "16px", fontWeight: "400" }}>Precision cargo solutions for high-
                                    value assets requiring specialized…</p>
                                <p style={{ color: "#9FCAFF", fontSize: "14px", fontWeight: "600" }}>Learn More</p>
                            </div>

                        </div>

                    </div>
                </div>
            </section>
            <section style={{ background: "#EFF4FF" , padding:"80px 0 "}}>
             <div className="container">
                   <div className="keep" style={{width:"1200px", margin:"0 auto", background:"white", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"40px", borderRadius:"18px"}}>
                    <div className="textside" style={{width:"510px"}}>
                        <h5 style={{fontSize:"32px", fontWeight:"600"}}>Global Network Operations
                        </h5>
                        <p style={{ color: "#3F4753B2", fontSize: "16px", fontWeight: "400" }}>Stay updated with our fleet expansion and international route
                            developments. Subscribe to our technical briefing.</p>
                    </div>
                    <div className="sside" style={{display:"flex", alignItems:"center", gap:"10px", }}>
                        <input type="text" placeholder='Professional Email Address' style={{background:"#E6EEFF", width:"260px", padding:"14px", border:"none"}}/>
                        <button style={{background:"#0061A5", border:"none", padding:"14px", color:"white"}}>Register</button>
                    </div>
                </div>
             </div>
            </section>


        </main>
    )
}

export default Home
