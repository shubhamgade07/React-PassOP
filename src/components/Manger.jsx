import React, { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
// Top of file (Line 3)
import { ToastContainer, toast, Bounce } from 'react-toastify';



const CopyIcon = ({ onClick }) => (
    
    <div className="cursor-pointer shrink-0" onClick={onClick}>
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1024 1024"
            fill="currentColor"
            className="w-5 h-5 inline-block align-middle hover:text-green-500"
        >
            <path d="M752.64 78.3872H392.6528a193.8432 193.8432 0 0 0-186.4192 139.8272A222.8736 222.8736 0 0 0 77.3632 419.84v303.0016a222.8224 222.8224 0 0 0 222.6176 222.5664h302.9504a222.8736 222.8736 0 0 0 200.4992-125.9008 193.28 193.28 0 0 0 143.36-187.3408V272.5376A194.56 194.56 0 0 0 752.64 78.3872z m-149.504 805.7856H299.9808a161.3312 161.3312 0 0 1-161.1776-161.1264V419.84a161.3312 161.3312 0 0 1 161.1776-160.9728h302.9504A161.3312 161.3312 0 0 1 764.1088 419.84v303.0016a161.3312 161.3312 0 0 1-161.1776 161.3312z m282.2656-251.8016a132.1984 132.1984 0 0 1-59.648 110.9504V407.296a209.92 209.92 0 0 0-209.92-209.92h-332.8a132.7616 132.7616 0 0 1 109.568-57.6H752.64a133.12 133.12 0 0 1 132.7616 132.7104z" />
        </svg>
    </div>
);



const Manger = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    useEffect(() => {
        let password = localStorage.getItem("password");
        if (password) {
            setPasswordArray(JSON.parse(password))
        }
    }, [])


    const togglePassword = () => {
        setShowPassword(!showPassword)
    }


    const SavePassword = () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
        const newEntry = { ...form, id: uuidv4() };
        const updatedPasswords = [...passwordArray, newEntry];
        setPasswordArray(updatedPasswords);
        localStorage.setItem("password", JSON.stringify(updatedPasswords));
        setform({ site: "", username: "", password: "" });
        toast('Password saved!');
        toast('Passsword is saved!!!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
    });
    } else {
        toast('Error: Password not saved! (Minimum 4 characters required)');
    }
}

    const deletePassword = (id) => {
        // console.log(id)
        // setPasswordArray([...passwordArray, {...form,id : uuidv4()}])
        // localStorage.setItem("password", JSON.stringify([...passwordArray, {...form,id : uuidv4()}]))
        // console.log([...passwordArray, form])
        let c = confirm('Conform to delte the task')
        if(c){
            toast('Password is deleted!!!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
    });
        setPasswordArray(passwordArray.filter(item=>item.id!==id))
        localStorage.setItem("password", JSON.stringify(passwordArray.filter(item=>item.id!=id)))
        }
    }

    const editPassword = (id) => {
        console.log(id)
        setform(passwordArray.filter(i=>i.id===id)[0])
        setPasswordArray(passwordArray.filter(item=>item.id!==id))
        // console.log([...passwordArray, form])
    }


    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
    toast('Copied to the clipboard', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
    });
    navigator.clipboard.writeText(text);
};


    return (
        <>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Bounce}
    />
        <div>
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div>
            </div>

            <div className='p-3 md:mycontainer container mx-auto max-w-4xl bg-slate-100 min-h-[84.5vh]'>
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-700'>&lt;</span>
                    Pass
                    <span className='text-green-700'>OP&lt;</span>
                </h1>
                <p className='text-green-900 text-lg text-center'>
                    Your Own PassWord Manger
                </p>

                <div className='text-white flex flex-col p-4 w-full items-center gap-8'>
                    <input type="text" onChange={handleChange} value={form.site} placeholder='Enter website URL' className='rounded-full border border-green-500 bg-white  px-4 py-1 w-full text-black' name='site' id='site' />
                    <div className="flex flex-col md:flex-row justify-between w-full gap-8">
                        <input type="text" onChange={handleChange} value={form.username} placeholder='Enter Username' name="username" id="username" className='rounded-full border border-green-500 bg-white  px-4 py-1 w-full text-black' />
                        <div className="relative w-full md:w-1/2">
                            <input onChange={handleChange} value={form.password} type={showPassword ? "text" : "password"}
                                placeholder='Enter Password' name="password" id="password" className='rounded-full border pr-14 border-green-500 bg-white  p-4 py-1 w-full text-black' />

                            <span
                                onClick={togglePassword}
                                className="absolute right-[10px] top-[6px] cursor-pointer text-black">
                                {showPassword ? (
                                    /* Eye-Off (Slashed Eye) SVG when password is visible */
                                    <svg
                                        xmlns="http://w3.org"
                                        className="w-5 h-5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path
                                            d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <line
                                            x1="1"
                                            y1="1"
                                            x2="23"
                                            y2="23"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                ) : (
                                    /*Original Open Eye SVG when password is hidden */
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="w-5 h-5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path
                                            d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M1 12C1 12 5 20 12 20C19 20 23 12 23 12"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <circle
                                            cx="12"
                                            cy="12"
                                            r="3"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>


                                )}
                            </span>
                        </div>
                    </div>
                    <button onClick={SavePassword} className='flex justify-center items-center bg-green-400 hover:bg-green-300 px-8 gap-2 border border-green-900 cursor-pointer rounded-full py-2 w-fit'>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-6 h-6"
                            fill="none"
                            viewBox="0 0 430 430"
                        >
                            <path
                                stroke="#121331"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="12"
                                d="M308.4 229.63v145.49H81.57V54.88H215m93.4 118.16v-24.75"
                            />
                            <path
                                stroke="#121331"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="12"
                                d="M215 148.29h93.4L215 54.88z"
                            />
                            <path
                                stroke="#f2e2d9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="12"
                                d="M334.55 146.89 193 288.41l-4.72 33 33-4.72 141.56-141.51z"
                            />
                            <path
                                fill="#f2e2d9"
                                d="m358.14 170.47-18.88-18.87 14.85-14.84a5.697 5.697 0 0 1 8.05 0L373 147.58a5.7 5.7 0 0 1 0 8z"
                            />
                        </svg>
                        Add Password
                    </button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold py-4 text-2xl'>
                        Your Password
                    </h2>
                    {passwordArray.length === 0 && <div> No password to show...</div>}
                    {passwordArray.length != 0 && <table className="table-fixed w-full rounded-md overflow-hidden">
                        <thead className='bg-green-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Action</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwordArray.map((item, index) => {
                                return (
                                    <tr key={index}>
                                        <td className="py-2 border border-white text-center px-2">
                                            <div className="flex items-center justify-center gap-2">
                                                <a href={item.site} target="_blank" rel="noreferrer" className='break-all'>
                                                    {item.site}
                                                </a>
                                                <CopyIcon onClick={() => copyText(item.site)} />
                                            </div>
                                        </td>

                                        <td className="py-2 border border-white text-center px-2">
                                            <div className="flex items-center justify-center gap-2">
                                                <span className='break-all'>{item.username}</span>
                                                <CopyIcon onClick={() => copyText(item.username)} />
                                            </div>
                                        </td>

                                        <td className="py-2 border border-white text-center px-2">
                                            <div className="flex items-center justify-center gap-2">
                                                <span className='break-all'>{item.password}</span>
                                                <CopyIcon onClick={() => copyText(item.password)} />
                                            </div>
                                        </td>
                                        <td className="py-2 border border-white text-center px-2">
                                            <div className="flex items-center justify-center gap-2">
                                                {/* Edit svg */}
                                                <span onClick={()=>editPassword(item.id)}>
                                                    <svg
                                                        className="w-5 h-5 
  transition-transform duration-200 
  hover:scale-125 cursor-pointer"
                                                        viewBox="0 0 1024 1024"
                                                        fill="currentColor"
                                                    >
                                                        <path
                                                            d="M593.035 104.323c24.993-24.993 65.516-24.993 90.509 0l119.162 119.162c24.993 24.993 24.993 65.516 0 90.509L366.442 750.258a64 64 0 0 1-37.813 18.311l-129.002 15.104c-39.975 4.68-74.297-28.263-71.259-68.397l10.189-134.613a64 64 0 0 1 18.563-40.425l435.915-435.915z m-31.812 152.492l88.991 88.991 77.067-77.067-88.991-88.991-77.067 77.067z m28.652 149.331l-88.992-88.992L223.05 594.987l-7.639 100.922 95.933-11.232 278.531-278.531z m306.12 532.517l-768 0.001V853.33h768v85.333z"
                                                        />
                                                    </svg>
                                                </span>
                                                {/* delete icon */}
                                                <span onClick={()=>deletePassword(item.id)}>
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="w-5 h-5
  transition-all duration-200 ease-in-out
  hover:scale-125 hover:-translate-y-1
  active:scale-90 cursor-pointer"
                                                        viewBox="0 0 1024 1024"
                                                        fill="currentColor"
                                                    >
                                                        <path d="M885.333333 266.666667v64H138.666667v-64h746.666666zM394.666667 437.333333h64v320h-64v-320zM565.333333 437.333333h64v320h-64v-320z" />
                                                        <path d="M813.354667 266.794667a32 32 0 0 1 29.184 34.56l-42.666667 512A117.205333 117.205333 0 0 1 682.666667 928H341.333333a117.333333 117.333333 0 0 1-117.205333-114.688l-42.666667-512a32 32 0 1 1 63.744-5.290667l42.666667 512c0.085333 0.853333 0.128 1.749333 0.128 2.645334A53.333333 53.333333 0 0 0 341.333333 864h341.333334A53.333333 53.333333 0 0 0 736 810.666667l0.128-2.688 42.666667-512a32 32 0 0 1 34.56-29.184z" />
                                                        <path d="M640 96a32 32 0 0 1 32 32v170.666667a32 32 0 0 1-32 32H384A32 32 0 0 1 352 298.666667V128A32 32 0 0 1 384 96h256z m-224 170.666667h192v-106.666667h-192v106.666667z" />
                                                    </svg>
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>}
                </div>
            </div>
        </div>
        </>
    )
}

export default Manger
