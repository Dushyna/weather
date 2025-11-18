import {useDispatch} from "react-redux";
import {getWeather} from "../feature/api/weatherActions.js";

const Form = () => {
    const dispatch = useDispatch();

    return (
        <form onSubmit={(e)=>{
            e.preventDefault();
            dispatch(getWeather(e.currentTarget.city.value.trim()));
            e.currentTarget.city.value = "";
        }}>
            <input type={"text"} name={'city'}/>
            <button type={'submit'}>Get Weather</button>
        </form>

    );
};

export default Form;