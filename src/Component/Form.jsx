import React from 'react'

function Form() {
    return (
        <div className="form">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2>Make Your Card</h2>
                <h5>Fill the detail to make your Card</h5>
            </div>
            <div className='input'>
                <label htmlFor="name_prdct">Name of product :</label>
                <input type="text" />
            </div>
            <div className='input'>
                <label htmlFor="mrp">MRP of product :</label>
                <input type="number" />
            </div>
            <div className='input'>
                <label htmlFor="price">Price of product :</label>
                <input type="number" />
            </div>
            <div className='input'>
                <label htmlFor="about">About your product :</label>
                <input type="text" />
            </div>
            <div className='input'>
                <label htmlFor="image">URL of product :</label>
                <input type="url" />
            </div>
            <button >Submit</button>
        </div>

    )
}
export default Form;


