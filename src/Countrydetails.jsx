import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios';

function Countrydetails(){
    var x = useParams();
    var[details,setDetails]=useState(null)
    useEffect(()=>{
        axios.get("https://restcountries.com/v3.1/name/"+ x.cname).then((res)=>{
            setDetails({...res.data[0]})
        })
    },[x.cname])

    return (
        <>
        {console.log(details)}
        {
            details && (
                <div className='mybox'>
            <h1>{details.name?.common} CountryDetails</h1>
            <div style={{display:'flex',flexWrap:'wrap'}}>
                <div style={{width:'50%',padding:'10px',boxSizing:'border-box'}}>
                    <img width="100%" src={details.flags?.png} alt={`${details.name?.common} flag`} />
                </div>
                <div style={{width:'50%'}}>
                    <h1>{details.name?.common}</h1>
                    <h2>Population:{details.population?.toLocaleString()}</h2>
                    <h3>Capital:{details.capital?.[0]}</h3>
                </div>
            </div>
        </div>
            )
        }
        </>
    )
}
export default Countrydetails