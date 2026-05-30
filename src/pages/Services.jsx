import React from 'react'
import mimg from "../assets/imgg.jpeg"
import { MdFlightTakeoff, MdOutlineArrowRightAlt } from 'react-icons/md'
import { RiBookShelfLine } from 'react-icons/ri'
import pic from "../assets/immg.png"
import { GrUserWorker } from 'react-icons/gr'
import { FaCompass, FaRegCheckCircle } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'
import { IoCompassSharp } from 'react-icons/io5'


const Services = () => {
    return (
        <main>
            <section style={{ backgroundImage: `url(${mimg})`, backgroundSize: "cover", backgroundPosition: "center", height: "200vh" }}>
                <div className="container">
                    <div className="keep" style={{ paddingTop: "400px", width: "902px", display: "flex", gap: "8px", flexDirection: "column" }}>
                        <p style={{ color: "#0061A5", background: "white", padding: "4px", borderRadius: "6px", width: "200px", fontSize: "12px", fontWeight: "600" }}>•   STANDARD OF EXCELLENCE</p>
                        <h1 style={{ fontWeight: "700", fontSize: "48px", color: "white", gap: "10px", display: "flex", }}>
                            Aero-Technical
                            <span style={{ color: "#0D99FF", }}>Excellence.</span>
                        </h1>
                        <p style={{ fontSize: "18px", fontWeight: "400", color: "white" }}>Advanced aviation support engineered for mission-
                            critical reliability. We provide the technical backbone
                            for elite flight operations worldwide.</p>
                        <div className="keep" style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                            <button style={{ background: "#0061A5", color: "white", border: "none", padding: "12px" }}>Technical Specs <MdOutlineArrowRightAlt /> </button>
                            <button style={{ background: "#FFFFFF4D", color: "#0061A5", border: "none", padding: "12px" }}>View Network </button>
                        </div>
                    </div>
                </div>
            </section>
            <section style={{ background: "#F8F9FF", padding: "40px 0" }}>
                <div className="container">
                    <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-around" }}>
                        <div className="box" style={{ background: "white", padding: "20px", borderRadius: "8px", width: "792px" }}>
                            <p style={{ color: "#0061A5", fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}><MdFlightTakeoff style={{ fontSize: "20px" }} />FLIGHT OPERATIONS</p>
                            <h2 style={{ fontSize: "32px", fontWeight: "600", marginTop: "16px" }}>Integrated Mission Command</h2>
                            <p style={{ width: "559px", marginTop: "16px", color: "#707884" }}>Our operations center utilizes proprietary AI-driven dispatching and
                                real-time telemetry to manage complex global flight schedules. From
                                permit acquisition to ground handling coordination, we ensure
                                seamless operational continuity across all international airspace.</p>
                            <div className="keep" style={{ borderTop: "1px solid #BFC7D54D", margin: "30px 0", paddingTop: "20px", display: "flex", alignItems: "center", justifyContent: "space-around" }}>
                                <div className="k" style={{ width: "180px" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>GLOBAL DISPATCH</p>
                                    <p style={{ fontSize: "16px", fontWeight: "500" }}>24/7 Support</p>
                                </div>
                                <div className="k" style={{ width: "180px" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>FUEL LOGIC</p>
                                    <p style={{ fontSize: "16px", fontWeight: "500" }}>Optimized Flow</p>
                                </div>
                                <div className="k" style={{ width: "180px" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>CREW MGMT</p>
                                    <p style={{ fontSize: "16px", fontWeight: "500" }}>IFR Certified</p>
                                </div>
                                <div className="k" style={{ width: "180px" }}>
                                    <p style={{ color: "#707884", fontSize: "12px", fontWeight: "500" }}>PERMIT SPEED</p>
                                    <p style={{ fontSize: "16px", fontWeight: "500" }}>4 Hours</p>
                                </div>
                            </div>
                        </div>
                        <div className="box" style={{ backgroundImage: `url(${pic})`, backgroundSize: "cover", backgroundPosition: "center", width: "384px", height: "330px", borderRadius: "10px", padding: "12px" }}>
                            <RiBookShelfLine style={{ color: "#9FCAFF", fontSize: "22px" }} />
                            <h3 style={{ fontSize: "24px", fontWeight: "600", color: "white", marginTop: "12px" }}>Telemetry Metrics</h3>
                            <div className="keeper" style={{ display: "flex", alignItems: "center", gap: "18px", flexDirection: "column", marginTop: "28px" }}>

                                <div className="keep" style={{ background: "#FFFFFF1A", borderRadius: "10px", padding: "14px", width: "320px", display: "flex", flexDirection: "column", gap: "10px", }}>
                                    <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                        <p style={{ fontSize: "12px", fontWeight: "500", color: "white" }}>Engine Health (Fleet Avg)</p>
                                        <p style={{ color: "#9FCAFF", fontSize: "12px", fontWeight: "500" }}>99.4%</p>
                                    </div>
                                    <div className="line" style={{ background: "#0D99FF", width: "286px", height: "6px" }}></div>
                                </div>

                                <div className="keep" style={{ background: "#FFFFFF1A", borderRadius: "10px", padding: "14px", width: "320px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "10px", }}>
                                    <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                        <p style={{ fontSize: "12px", fontWeight: "500", color: "white" }}>Navigation Uptime</p>
                                        <p style={{ color: "#9FCAFF", fontSize: "12px", fontWeight: "500" }}>100%</p>
                                    </div>
                                    <div className="line" style={{ background: "#0D99FF", width: "286px", height: "6px" }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-around", marginTop: "40px" }}>
                        <div className="box" style={{ width: "486px", background: "white", padding: "16px", borderRadius: "6px" }}>
                            <div className="keep" style={{ background: "#D5E3FC", width: "48px", padding: "14px", borderRadius: "4px" }}>
                                <GrUserWorker style={{ color: "#0061A5" }} />
                            </div>
                            <p style={{ fontWeight: "600", fontSize: "24px", marginTop: "12px" }}>Technical Maintenance</p>
                            <p style={{ color: "#3F4753", fontWeight: "400", fontSize: "16px", marginTop: "18px" }}>Precision engineering is at the heart of our MRO
                                services. We provide line maintenance, structural
                                inspections, and complex avionics upgrades
                                performed by master-certified technicians.</p>
                            <div className="keep" style={{ marginTop: "28px", display: "flex", gap: "12px", flexDirection: "column" }}>
                                <p style={{ fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}><FaRegCheckCircle style={{ color: "#0061A5" }} /> Part-145 Certified Facility</p>
                                <p style={{ fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}><FaRegCheckCircle style={{ color: "#0061A5" }} /> Non-Destructive Testing (NDT)</p>
                                <p style={{ fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}><FaRegCheckCircle style={{ color: "#0061A5" }} /> AOG Recovery Teams 24/7</p>
                            </div>
                        </div>

                        <div className="box" style={{ width: "680px", background: "white", padding: "12px", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <div className="textside" style={{ width: "392px" }}>
                                <p style={{ color: "#0D1C2E", fontSize: "14px", fontWeight: "500", marginBottom: "30px" }}>03 // STRATUM-NAV</p>
                                <h4 style={{ fontWeight: "600", fontSize: "24px", marginBottom: "22px" }}>Navigation Solutions</h4>
                                <p style={{ color: "#3F4753", fontWeight: "400", fontSize: "16px" }}>Our proprietary 'Horizon-Sync' navigation
                                    software integrates multi-source GPS,
                                    GLONASS, and Galileo data to provide 10cm
                                    accuracy in any meteorological condition.</p>
                                <p style={{ color: "#0061A5", fontSize: "16px", fontWeight: "400", display: "flex", alignItems: "center", gap: "10px", marginTop: "100px" }}>Protocol Documentation <FaArrowRightLong style={{}} /></p>
                            </div>
                            <div className="sside" style={{ width: "192px", border: "2px solid #0061A51A", borderRadius: "6px", height: "184px", paddingTop: "14px" }}>
                                <div className="keep" style={{ border: "2px solid #0061A533", width: "160px", height: "152px", borderRadius: "6px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "48px" }}>
                                    <IoCompassSharp style={{ color: "#0061A5", fontSize: "42px" }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section style={{ background: "#E6EEFF", padding: "80px 0" }}>
                <div className="container">
                    <h2 style={{ fontSize: "32px", fontWeight: "600", textAlign: "center" }}>Engineering Standards</h2>
                    <p style={{ color: "#3F4753", fontWeight: "400", fontSize: "16px", textAlign: "center", marginTop: "10px" }}>SkyIn operates under a "Zero-Error" mandate, where every technical process is <br />
                        documented, audited, and verified through tertiary validation layers.</p>

                    <div className="boxkeeper" style={{ display: "flex", alignItems: "center", justifyContent: "space-around", marginTop: "26px" }}>
                        <div className="box" style={{ width: "368px", background: "white", padding: "12px", borderRadius: "6px" }}>
                            <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <p style={{ fontSize: "14px", fontWeight: "600", color: "#707884" }}>PROTO-09</p>
                                <p style={{ color: "#15803D", background: "#DCFCE7", padding: "8px", fontSize: "10px", fontWeight: "700", width: "60px" }}>ACTIVE</p>
                            </div>
                            <h5 style={{ fontWeight: "600", fontSize: "24px", marginTop: "20px" }}>Signal Integrity</h5>
                            <p style={{ color: "#3F4753", fontSize: "12px", fontWeight: "500", marginTop: "8px" }}>Encryption protocols for all air-to-ground telemetry
                                streams.</p>
                            <p style={{ color: "#0061A5", fontWeight: "500", fontSize: "12px", marginTop: "32px" }}>AES-256-GCM ARCHITECTURE</p>
                        </div>

                        <div className="box" style={{ width: "368px", background: "white", padding: "12px", borderRadius: "6px" }}>
                            <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <p style={{ fontSize: "14px", fontWeight: "600", color: "#707884" }}>MRO-55</p>
                                <p style={{ color: "#15803D", background: "#DCFCE7", padding: "8px", fontSize: "10px", fontWeight: "700", width: "60px" }}>ACTIVE</p>
                            </div>
                            <h5 style={{ fontWeight: "600", fontSize: "24px", marginTop: "20px" }}>Signal Integrity</h5>
                            <p style={{ color: "#3F4753", fontSize: "12px", fontWeight: "500", marginTop: "8px" }}>Blockchain-verified lifecycle data for every critical
                                flight component.</p>
                            <p style={{ color: "#0061A5", fontWeight: "500", fontSize: "12px", marginTop: "32px" }}>IMMUTABLE LOG STRUCTURE</p>
                        </div>

                        <div className="box" style={{ width: "368px", background: "white", padding: "12px", borderRadius: "6px" }}>
                            <div className="keep" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <p style={{ fontSize: "14px", fontWeight: "600", color: "#707884" }}>OPS-12</p>
                                <p style={{ color: "#15803D", background: "#DCFCE7", padding: "8px", fontSize: "10px", fontWeight: "700", width: "60px" }}>ACTIVE</p>
                            </div>
                            <h5 style={{ fontWeight: "600", fontSize: "24px", marginTop: "20px" }}>Predictive Safety</h5>
                            <p style={{ color: "#3F4753", fontSize: "12px", fontWeight: "500", marginTop: "8px" }}>Machine learning models predicting maintenance
                                needs 50 hours in advance.</p>
                            <p style={{ color: "#0061A5", fontWeight: "500", fontSize: "12px", marginTop: "32px" }}>NEURAL DIAGNOSTIC ENGINE</p>
                        </div>
                    </div>
                </div>
            </section>

            <section style={{ background: "white", padding: "80px 0 " }}>
                <div className="container">
                    <div className="keep" style={{ width: "1200px", margin: "0 auto", background: "#0061A5", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "40px", borderRadius: "18px" }}>
                        <div className="textside" style={{ width: "500px" }}>
                            <h5 style={{ fontSize: "32px", fontWeight: "600", color: "white" }}>Integrate with SkyIn Systems.
                            </h5>
                            <p style={{ color: "#3F4753B2", fontSize: "18px", fontWeight: "400", color:"#D2E4FF" }}>Ready to elevate your fleet's technical performance?
                                Our engineering team is standing by for detailed
                                consultation.</p>
                        </div>
                        <div className="sside" style={{ display: "flex", alignItems: "center", gap: "10px", }}>
                            
                            <button style={{ background: "white", border: "none", padding: "14px", color: "#0061A5", borderRadius:"6px" }}>Schedule Technical Audit</button>
                            <button style={{ background: "transparent", border: "1px solid #FFFFFF66", padding: "14px", color: "white", borderRadius:"6px" }}>Download Tech Deck</button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Services
