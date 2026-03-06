import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { categoryDelete } from '../../../tools/actions/categoryAction';
import { Link } from 'react-router-dom';
import { FaDeleteLeft } from "react-icons/fa6";
import { IoMdAddCircleOutline } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import withReactContent from 'sweetalert2-react-content';
import Swal from 'sweetalert2';



const MySwal = withReactContent(Swal);
const CategoryList = () => {
  const category = useSelector(c => c.category);
  const dispatch = useDispatch();


    const handleDelete = (id) => {
    MySwal.fire({
        title: "Əminsiz?",
        text: "Kateqoriya silinəcək",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Bəli, sil!",
        cancelButtonText: "Ləğv et"
    }).then((result) => {
        if (result.isConfirmed) {
          categoryDelete(id)
            MySwal.fire("Silindi!", "Kateqoriya çıxarıldı.", "success");   
        }
       
    });
};



  return (
    <>
      <div className="container d-flex flex-column align-items-center justify-content-center">
        <h3 className='my-5'>Category List</h3>
        <Link className='add-btn mb-3' to="/dashboard/category/add"><IoMdAddCircleOutline /></Link>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">title</th>
              <th scope="col">Edit</th>
              <th scope="col">Delete</th>
            </tr>
          </thead>
          <tbody>
            {category .map((item, count) => (
              <tr>
                <th scope="row" key={count}>{count + 1}</th>
                <td>{item.title}</td>
                <td><Link className='edit-btn' to={`/dashboard/category/edit/${item.id}`}><FaEdit /></Link></td>
                <td><button className='delete-btn' onClick={() => {  handleDelete(item.id)  }}><FaDeleteLeft /></button></td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>
    </>
  )
}

export default CategoryList