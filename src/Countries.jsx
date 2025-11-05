import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link, Outlet } from "react-router-dom";
function Countries(){
    var [countries,setCountries]=useState([])
    useEffect(()=>{
        axios.get("https://restcountries.com/v3.1/all?fields=name,flags,population").then((res)=>{
            setCountries([...res.data])
        })
    },[])
    return (
        <div className='mybox'>
            <h1>Countries</h1>
            <div style={{display:'flex',flexWrap:'wrap'}}>
                <div style={{width:'50%'}}>
                    <ul id="countries">
                {
                countries.length>0 && countries.map((country)=>{
                    return <li key={country.name.common}>
                        <h4>{country.name.common}</h4>
                        <img src={country.flags.png} alt='sdf'/>
                        <Link to={`countrydetails/${country.name.common}`} state={country}>Read More</Link>
                    </li>
                })
            }
            </ul>
                </div>
                <div style={{width:'50%'}}>
                    <h1>Details</h1>
                    <Outlet></Outlet>
                </div>
            </div>
        </div>
    )
}
export default Countries