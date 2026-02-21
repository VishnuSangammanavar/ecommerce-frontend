import React, { Fragment, useEffect, useState } from 'react'
import CommonForm from '../../components/common/form'
import { addProductFromElements } from '../../config'
import ProductImageUpload from '../../components/admin/imageUpload'
// import { useDispatch, useSelector } from 'react-redux'
// import { addNewProduct, fetchAllProducts, editProduct, deleteProduct } from '../../store/admin/productSlice';
import AdminProductTile from '../../components/admin/productTile';

const initialFormData = {
  image: null,
  title: '',
  description: '',
  category: '',
  brand: '',
  price: '',
  salePrice: '',
  totalStock: ''
}

const AdminProducts = () => {
  const [openCreateProductDialog, setOpenCreateProductDialog] = useState(false)
  const [formData, setFormData] = useState(initialFormData)

  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');
  const [imageLoadingState, setImageLoadingState] = useState(false)
  const [currentEditedId, setCurrentEditedId] = useState(null);

  // const {productList} = useSelector(state => state.adminProducts);
  
  // ------------------------------------
  // Delete this, just for testing
  const [productList, setProductList] = useState([
    {
      image: 'dnnmd',
      title: 'Product one',
      description: 'loream ispsemdjn bdnd',
      category: 'Men',
      brand: 'Nick',
      price: 5000,
      salePrice: 2500,
      totalStock: 10
    },
    {
      image: 'dnnmd',
      title: 'Product one',
      description: 'loream ispsemdjn bdnd',
      category: 'Men',
      brand: 'Nick',
      price: 5000,
      salePrice: 2500,
      totalStock: 10
    }
  ]);
  // ------------------------------------
  
  // const {toast} = useToast();
  // const dispath = useDispath();

  // const onSubmit = (event) => {
  //   event.preventDefault();

  //   currentEditedId !== null ? 
  //   dispath(editProduct({
  //     id: currentEditedId,
  //     ...formData
  //   })).then(() => {
  //     if(data?.payload?.success) {
  //       dispath(fetchAllProducts())
  //       setOpenCreateProductDialog(false);
  //       // setImageFile(null);
  //       setCurrentEditedId(null);
  //       setFormData(initialFormData);
  //       toast({
  //         title: 'Product added successfully'
  //       })
  //     }
  //   })
  //   :
  //   dispath(addNewProduct({
  //     ...formData,
  //     image: uploadedImageUrl
  //   })).then(() => {
  //     if(data?.payload?.success) {
  //       dispath(fetchAllProducts())
  //       setOpenCreateProductDialog(false);
  //       setImageFile(null);
  //       setFormData(initialFormData);
  //       toast({
  //         title: 'Product added successfully'
  //       })
  //     }
  //   })
  // }

  const isFormValid = () => {
    return Object.keys(formData)
      .map((key) => formData[key] !== '')
      .every((item) => item)
  }

  // useEffect(() => {
  //   dispath(fetchAllProducts())
  // }, [dispath])

  const handleDelete = (getCurrentProductId) => {
    // dispath(deleteProduct(getCurrentProductId)).then(() => {
    //   if(data?.payload?.success) {
    //     dispath(fetchAllProducts())
    // }})
  }
  

  return (
    <Fragment>
      <div className='mb-5 w-full flex justify-end'>
        <button onClick={() => setOpenCreateProductDialog(true)}>Add new Product</button>
      </div>
      <div className='grid gap-4 md:grid-cols-3 lg:grid-cols-4'>
        {productList && productList.length > 0 ? 
          productList.map((productItem, index) => {
            return (
              <AdminProductTile setCurrentEditedId={setCurrentEditedId} setFormData={setFormData} setOpenCreateProductDialog={setOpenCreateProductDialog} product={productItem} key={index} handleDelete={handleDelete} />
            )
          }) : null
        }
      </div>
      {/* <Sheet
        open={openCreateProductDialog}
        onOpenChange={() => 
        {
          setOpenCreateProductDialog(false)
          setCurrentEditedId(null);
          setFormData(initialFormData);
        }}
      >
        <SheetContent side='right' className='overflow-auto'>
          <SheetHeader>
            <SheetTitle>{currentEditedId !== null ? 'Edit Product' : Add New Product}</SheetTitle>
          </SheetHeader>
          <ProductImageUpload 
            imageFile={imageFile}
            setImageFile={setImageFile}
            uploadedImageUrl={uploadedImageUrl}
            setUploadedImageUrl={setUploadedImageUrl}
            setImageLoadingState = {setImageLoadingState} />
            imageLoadingState={imageLoadingState}
            isEditMode={currentEditedId !== null}
          <div className='py-6'>
            <CommonForm
              formControl={addProductFromElements}
              formData={formData}
              setFormData={setFormData}
              onSubmit={onSubmit}
              buttonText={currentEditedId !== null ? 'Edit' : 'Add'}
              isButtonDisabled={!isFormValid}
            />
          </div>
        </SheetContent>
      </Sheet> */}
    </Fragment>
  )
}

export default AdminProducts