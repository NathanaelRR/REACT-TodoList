export default function Form({onSubmit, value, placeholderText, onChange, buttonText}){
    return(
        <>
        <form onSubmit={onSubmit}>
            <input 
                type="text"
                value={value}
                placeholder = {placeholderText}
                onChange={onChange}/>
            <button>{buttonText}</button>
        </form>
        </>
    )
}