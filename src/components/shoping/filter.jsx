import React from 'react'
import { filterOptions } from '../../config'

const ProductFilter = ({ filters, handleFilter }) => {
  return (
    <div className='bg-background rounded-lg shadow-sm'>
        <div className='p-4 border-b'>
            <h2 className='text-lg font-extrabold'>Filters</h2>
        </div>
        <div className='p-4 space-y-4'>
        {Object.keys(filterOptions).map((keyItem) => {
            return (
                <>
                    <div>
                        <h3 className='text-base font-bold'>{keyItem}</h3>
                        <div className='grid gap-2 mt-2'>
                            {
                                filterOptions[keyItem].map(option => <label className='flex items-center gap-2 font-normal'>
                                    <input type="checkbox" 
                                        name={option.id} 
                                        id={option.id} 
                                        checked={
                                            filters && Object.keys(filters).length > 0 &&
                                            filters[keyItem] && filters[keyItem].indexOf(option.id) > -1
                                        } 
                                        onChange={() => 
                                            handleFilter(keyItem, option.id)
                                        } 
                                    />
                                    {option.label}
                                </label>)
                            }
                        </div>
                    </div>
                    <hr />
                </>
            )
        })}
        </div>
    </div>
  )
}

export default ProductFilter