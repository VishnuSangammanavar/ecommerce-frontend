import React from 'react'

const CommonForm = ({formControl, formData, setFormData, onSubmit, buttonText, isButtonDisabled}) => {

    const renderInputsComponentType = (getControlItem) => {
        let element = null

        const value = formData[getControlItem.name] || ''
        switch (getControlItem.componentType) {
            case 'input':
                element = <input value={value} type={getControlItem.type} placeholder={getControlItem.placeholder} id={getControlItem.name} name={getControlItem.name} onChange={event => setFormData({
                    ...formData,
                    [getControlItem.name]: event.target.value
                })} />
                break;
            case 'select':
                element = <select value={value} placeholder={getControlItem.label} id={getControlItem.name} name={getControlItem.name} onChange={event => setFormData({
                    ...formData,
                    [getControlItem.name]: event.target.value
                })}>
                    {getControlItem.options ?
                    /* {getControlItem.options && getControlItem.length > 0 ? */
                    getControlItem.options.map(optionItem => <option key={optionItem.id} value={optionItem.id}>{optionItem.label}</option>) : null
                    }
                </select>
                break;
            case 'textarea':
                element = <textarea value={value} placeholder={getControlItem.placeholder} id={getControlItem.id} name={getControlItem.name} onChange={event => setFormData({
                    ...formData,
                    [getControlItem.name]: event.target.value
                })} />
                break;
                
            default:
                element = <input value={value} type={getControlItem.type} placeholder={getControlItem.placeholder} id={getControlItem.name} name={getControlItem.name} onChange={event => setFormData({
                    ...formData,
                    [getControlItem.name]: event.target.value
                })} />
                break;
        }

        return element;
    }

  return (
    <form onSubmit={onSubmit}>
        <div className='fex flex-col gap-3'>
            {formControl.map((controlItem) => (
                <div className='grid w-full gap-1.5' key={controlItem.name}>
                    <label htmlFor="">{controlItem.label}</label>
                    {
                        renderInputsComponentType(controlItem)
                    }
                </div>
            ))}
        </div>
        <button disabled={isButtonDisabled} type='submit' className='mt-2 w-full'>{buttonText || 'Submit'}</button>
    </form>
  )
}

export default CommonForm