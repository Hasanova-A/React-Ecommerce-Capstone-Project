import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import Bg from '../../../assets/images/fruit.jpg'
import { Eye, EyeOff } from 'lucide-react'

const Login = () => {


  const adminUser = {
    email: "efsaneadmin@gmail.com",
    password: "efsane123"
  }

  const emailRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)

  const checkUser = (e) => {
    e.preventDefault()
    const savedUser = JSON.parse(localStorage.getItem('registeredUser'));
    if (savedUser && emailRef.current.value == savedUser.email && passwordRef.current.value == savedUser.password) {
      Swal.fire({
        title: "Login successfull",
        icon: "success",
        confirmButtonText: "OK"
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/dashboard")
        }
      });
    } else {
      Swal.fire({
        title: "Email or password is wrong",
        icon: "error",
      })
    }
  }

  return (
    <>
      <div>
        <div className="container-fluid">
          <div className="login">
            <div className="images mt-5 me-5 mb-5">
              <img style={{width: "800px", borderRadius: "10px"}} src={Bg} alt="" />
            </div>
            <form className="login-box  mt-5" onSubmit={checkUser}>
              <div className="icon mb-5 mt-0">
                <i style={{ fontSize: "36px" }} className="fa-regular fa-user"></i>
              </div>

              <div className="input-group mb-3" style={{ width: "80%" }}>
                <input required ref={emailRef} type="email"  placeholder="Enter Password" name="psw" className="form-control" />
              </div>
              <div className="input-group mb-3" style={{ width: "80%" }}>
                <input required ref={passwordRef}  type={showPassword? "text" : "password"}  placeholder="Enter Password" name="psw" className="form-control" />
                <button className="btn btn-outline-secondary" type="button" id="button-addon2">
                  <span className="icon"
                    onClick={() => {
                      setShowPassword(!showPassword);
                    }}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </span>
                </button>
              </div>
              <button type="submit" className="login-btn">Submit</button>
            </form>
          </div>
        </div>
      </div>

    </>
  )
}

export default Login