import supabase from "../../utils/supabase";

export const getCategoryaction = (category) => ({
    type: "GET_CATEGORY",
    category
});


export const categoryAddAction = async (category) => {
    const {data, error} = await supabase.from('SupgorCategory').insert(category);
    if(error){
        console.log(error)
    }
    else{
        console.log(data)
        window.location.assign('/dashboard/category')
    }
    
};

export const categoryEdit = async(id,update)=> {
    const {data, error} = await supabase.from('SupgorCategory').update(update).eq('id', id);
    if(error){
        console.log(error)
    }
    else{
        console.log(data)
        window.location.assign('/dashboard/category')
    }
};

export const categoryDelete = async (id) => {
    const {data, error} = await supabase.from('SupgorCategory').delete().eq('id', id);
    if(error){
        console.log(error)
    }
    else{
        console.log(data)
        window.location.assign('/dashboard/category')
    }
};