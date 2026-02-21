import React from 'react'

const AdminProductTile = ({product, setCurrentEditedId, setFormData, setOpenCreateProductDialog, handleDelete}) => {
  return (
    <div className='w-full max-w-sm mx-auto bg-gray-400 rounded-md'>
        <div>
            <div className='relative'>
                <img src={product.image} alt={product.title} className='w-full h-[300px] object-cover rounded-t-lg' />
            </div>
            <div>
                <h2 className='text-xl font-bold mb-2'>{product.title}</h2>
                <div>
                    <span className={`${product.price > 0 ? 'line-through' : ''} text-lg font-semibold text-primary`}>${product.price}</span>
                    {
                        product.salePrice > 0 ?
                        (
                            <span className='text-lg font-bold'>${product.salePrice}</span>
                        ) : null
                    }
                </div>
            </div>
            <div className='flex justify-between items-center'>
                <button onClick={() => {
                    setOpenCreateProductDialog(true)
                    setCurrentEditedId(product?._id);
                    setFormData(product)
                }}>Edit</button>
                <button onClick={() => handleDelete(product?._id)}>Delete</button>
            </div>
        </div>
    </div>
  )
}

export default AdminProductTile