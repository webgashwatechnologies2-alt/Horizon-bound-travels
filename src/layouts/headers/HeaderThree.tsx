"use client"
import NavMenu from "./Menu/NavMenu"
import Link from "next/link"
import Image from "next/image"
import React, { useState } from "react";
import UseSticky from "@/hooks/UseSticky";
import Offcanvas from "./Menu/Offcanvas";
import Sidebar from "./Menu/Sidebar";
import PhoneIcon from "@/svg/PhoneIcon";


const HeaderThree = () => {

   const { sticky } = UseSticky();
   const [offCanvas, setOffCanvas] = useState<boolean>(false);
   const [sidebar, setSidebar] = useState<boolean>(false);

   return (
      <>
         <header className="tg-header-height">
            <div className={`tg-header__area hbt-header tg-header-lg-space z-index-999 tg-transparent ${sticky ? "header-sticky" : ""}`} id="header-sticky">
               <div className="container-fluid container-1860">
                  <div className="row align-items-center">
                     <div className="col-lg-8 col-5">
                        <div className="tgmenu__wrap d-flex align-items-center">
                           <div
                              className="logo"
                           >
                              <Link href="/">
                                 <Image
                                    src="/horizonlogolatest.png"
                                    alt="Horizon Bound Travels"
                                    width={150}
                                    height={150}
                                 />
                              </Link>
                           </div>
                           <nav className="tgmenu__nav tgmenu-1-space hbt-nav">
                              <div className="tgmenu__navbar-wrap tgmenu__main-menu d-none d-xl-flex">
                                 <NavMenu />
                              </div>
                           </nav>
                        </div>
                     </div>
                     <div className="col-lg-4 col-7">
                        <div className="tg-menu-right-action d-flex align-items-center justify-content-end">
                           <div className="tg-header-contact-info d-flex align-items-center">
                              <span className="tg-header-contact-icon mr-5 d-none d-xxl-block">
                                 <PhoneIcon />
                              </span>
                              <div className="tg-header-contact-number d-none d-xxl-block">
                                 <span>Call Us:</span>
                                 <Link href="tel:+918988736000">+91 89887-36000</Link>
                              </div>
                              
                           </div>
                           <div className="tg-header-btn ml-20 d-none d-sm-block">
                              <Link className="tg-btn-header" href="/pay-now">
                                 Pay Now
                              </Link>
                           </div>
                           <div className="tg-header-menu-bar p-relative ml-20 pl-20 d-flex flex-column align-items-center justify-content-center">
                              <span 
                                 className="tg-header-border d-none d-xxl-block"
                                 style={{ top: "50%", transform: "translateY(-50%)", height: "36px" }}
                              ></span>
                              <div
                                 className="himachal-logo-badge"
                                 style={{
                                    backgroundColor: "#ffffff",
                                    borderRadius: "8px",
                                    padding: "4px 6px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.15)",
                                    border: "1px solid rgba(0, 0, 0, 0.06)",
                                    marginBottom: "7px",
                                    lineHeight: 0
                                 }}
                              >
                                 <Image
                                    src="/assets/img/tourisamlogo/himachal-tourism-logo.png"
                                    alt="Himachal Tourism Logo"
                                    width={48}
                                    height={48}
                                    style={{
                                       width: "48px",
                                       height: "48px",
                                       objectFit: "contain",
                                       display: "block"
                                    }}
                                 />
                              </div>
                              <button 
                                 onClick={() => setSidebar(true)} 
                                 style={{ cursor: "pointer", background: "none", border: "none", padding: 0 }} 
                                 className="tgmenu-offcanvas-open-btn menu-tigger d-none d-xl-block"
                                 aria-label="Open Menu"
                              >
                                 <span></span>
                                 <span></span>
                                 <span></span>
                              </button>
                              <button 
                                 onClick={() => setOffCanvas(true)} 
                                 style={{ cursor: "pointer", background: "none", border: "none", padding: 0 }} 
                                 className="tgmenu-offcanvas-open-btn mobile-nav-toggler d-block d-xl-none"
                                 aria-label="Open Mobile Menu"
                              >
                                 <span></span>
                                 <span></span>
                                 <span></span>
                              </button>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </header>
         <Offcanvas offCanvas={offCanvas} setOffCanvas={setOffCanvas} />
         <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
      </>
   )
}

export default HeaderThree
