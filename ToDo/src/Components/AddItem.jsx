import { useState } from "react"

    function AddItem(){
        const[inputItem, setInputItem]= useState('');
        const [listItems, setListItems]= useState([]);
    
        const handleChanges = (e) => {
            setInputItem(e.target.value);
        };

        const handleSubmit = (e) =>{
            setListItems([...listItems, inputItem]);
            setInputItem("");
            e.preventDefault();
        };

        const deleteItem = (deleteIndex) =>{
            const newList = listItems.filter((_, index) => index !== deleteIndex);
            setListItems(newList);
        };

        return (
            <>
             <form onSubmit={handleSubmit} className="inputform">
                <input 
                    className="userinput"
                    type='text'
                    value={inputItem}
                    onChange={handleChanges}
                    placeholder="Add a goal!"
                ></input>

                <button className="submitbutton" type="submit" >+</button>
                </form>

                <ul className="itemlist">
                    {listItems.map((item, index) => (
                     <li className="items" key={index}>{item} 
                     <button className="deletebutton" type="button" 
                     onClick={() => {deleteItem(index)}}>Delete</button>
                     </li>
                    ))}
                </ul>
            </>
        );
    };

export default AddItem;