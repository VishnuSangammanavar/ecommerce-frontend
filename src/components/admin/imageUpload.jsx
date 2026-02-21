import React, { useEffect, useRef } from 'react'

const ProductImageUpload = ({imageFile, setImageFile, uploadedImageUrl, setUploadedImageUrl, setImageLoadingState, imageLoadingState, isEditMode}) => {

    const inputRef = useRef(null);

    const handleImageFileChange = (event) => {
        console.log(event.target.files);
        const selectedFile = event.target.files?.[0];

        if(selectedFile) setImageFile(selectedFile);
    }

    const handleDragOver = (event) => {
        event.preventDefault()
    }

    const handleDrop = (event) => {
        event.preventDefault()
        const droppedFile = event.dataTransfer.files?.[0]
        if(droppedFile) {
            setImageFile(droppedFile)
        }
    }

    const handleRemoveImage = () => {
        setImageFile(null)

        if(inputRef.current) {
            inputRef.current.value = ''
        }
    }

    async function uploadImageToCloudinary() {
        setImageLoadingState(true)
        const data = new FormData();
        data.append('my_file', imageFile)
        const response = axios.post('http://localhost:3000/api/admin/products/upload-image', data)
        console.log(response.data.success);
        
        if(response?.data?.success) 
        {
            setUploadedImageUrl(response.data.result.url)
            setImageLoadingState(false)
        }
    }

    useEffect(() => {
      if(imageFile !== null) uploadImageToCloudinary()
    }, [imageFile])
    

  return (
    <div className='w-full max-w-md mx-auto mt-4'>
        <label htmlFor="" className='text-lg font-semibold mb-2 block'>Upload Image</label>
        <div onDragOver={handleDragOver} onDrop={handleDrop} className={`${ isEditMode ? 'opacity-60' : '' }border-2 border-dashed rounded-lg p-4`}>
            <input type="file" name="" id="image-upload" className='hidden' ref={inputRef} onChange={handleImageFileChange} disabled={isEditMode} />
            {
                !imageFile ?
                (
                    <label htmlFor='image-upload' className={`${isEditMode ? 'cursor-not-allowed' : ''}flex flex-col items-center justify-center h-32 cursor-pointer`}>
                        <span>Drag and drop or click to upload image</span>
                    </label>
                )
                : imageLoadingState ? 
                (
                    <div>Loading...</div>
                ) : (
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center'>
                            <span>fileicon</span>
                        </div>
                        <p className='text-sm font-medium'>{imageFile.name}</p>
                        <button onClick={handleRemoveImage}>
                            X
                            <span className='sr-only'>Remove file</span>
                        </button>
                    </div>
                )
            }
        </div>
    </div>
  )
}

export default ProductImageUpload