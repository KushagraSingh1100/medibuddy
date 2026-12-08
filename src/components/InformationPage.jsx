import React from 'react'

const InformationPage = ({data}) => {
    console.log(data);
  return (
    <div className='info-page'>
        <a href="/">Go Back</a>
        <h1>BrandName={data?.openfda?.brand_name}</h1>
    </div>
  )
}

export default InformationPage