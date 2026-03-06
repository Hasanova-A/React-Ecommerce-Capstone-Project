import supabase from "../../utils/supabase";
export const getProductAction = (product) => ({
    type: "GET_PRODUCT",
    product
})



export const productAddAction = async (product) => {
    const { data, error } = await supabase.from('SupgorProducrs').insert(product);
    if (error) {
        console.log(error)

    } else {
        console.log(data);
        window.location.assign('/dashboard/product')

    }
};


export const productEdit = async(id, update) => {
    const { data, error } = await supabase.from('SupgorProducrs').update(update).eq('id', id);
    if (error) {
        console.log(error)

    } else {
        console.log(data);
        window.location.assign('/dashboard/product')

    }
}


export const productDelete = async (id) => {
    const { data, error } = await supabase.from('SupgorProducrs').delete().eq('id', id);
    if (error) {
        console.log(error)

    } else {
        console.log(data);
        window.location.assign('/dashboard/product')

    }
};