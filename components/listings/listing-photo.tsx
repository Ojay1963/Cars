"use client";
import { useState } from "react";
export function ListingPhoto({src,alt}:{src?:string;alt:string}) { const [failed,setFailed]=useState(false); return !src || failed ? <div className="no-photo">Photo unavailable</div> : <img src={src} alt={alt} onError={()=>setFailed(true)}/>; }
