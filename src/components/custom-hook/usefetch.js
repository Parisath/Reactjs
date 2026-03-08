import { useEffect,useState} from "react";
import axios from "axios"

function useFetch(url){
    let [data, setdata] = useState([]);
    let[error,seterror]=useState("")
    let[loading,setloading]=useState(true)

    useEffect(()=>{
        let fetchapi = async ()=>{
            try{
                // let response = await fetch(url)  //data fetch are store in response pending state return

                let response = await axios.get(url)

                // if(response.ok){  not available in axios 

                //     let d=await response.json()
                //     setdata(d)
                // }
                // else{
                //     throw new Error("the data not found")

                // }

                setdata (response.data);



            }
            catch(error){
                seterror(error.message)

            }
            finally{
                setloading(false)

            }

        }
        fetchapi();

    },[]);
    return {data,error,loading,setdata}
}
export default useFetch;